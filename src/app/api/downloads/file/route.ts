import { readFile } from "fs/promises";
import { NextResponse } from "next/server";
import {
  isPrivateDigitalKey,
  privateDigitalFilename,
  resolvePrivateDigitalPath,
  verifyDownloadToken,
} from "@/lib/digital-books";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  if (!token) {
    return NextResponse.json({ error: "Missing download token." }, { status: 400 });
  }

  const payload = verifyDownloadToken(token);
  if (!payload) {
    return NextResponse.json(
      { error: "Download link expired or invalid. Claim a new one from your order." },
      { status: 401 },
    );
  }

  const order = await prisma.order.findUnique({
    where: { id: payload.orderId },
    include: {
      items: { include: { product: true } },
    },
  });

  if (
    !order ||
    order.email.toLowerCase() !== payload.email ||
    (order.status !== "PAID" && order.status !== "FULFILLED")
  ) {
    return NextResponse.json({ error: "Order not eligible." }, { status: 403 });
  }

  const item = order.items.find((entry) => entry.productId === payload.productId);
  const digital = item?.product.digitalUrl;
  if (!item || !digital) {
    return NextResponse.json({ error: "File not found on this order." }, { status: 404 });
  }

  if (isPrivateDigitalKey(digital)) {
    const filePath = resolvePrivateDigitalPath(digital);
    if (!filePath) {
      return NextResponse.json({ error: "File missing on server." }, { status: 404 });
    }

    const bytes = await readFile(filePath);
    const filename = privateDigitalFilename(digital);

    return new NextResponse(bytes, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Length": String(bytes.byteLength),
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  // External hosted file (Cloudinary etc.) — only after payment verified.
  return NextResponse.redirect(digital, 302);
}
