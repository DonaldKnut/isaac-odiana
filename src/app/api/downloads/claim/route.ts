import { NextResponse } from "next/server";
import { z } from "zod";
import {
  downloadTokenTtlMs,
  isPrivateDigitalKey,
  resolvePrivateDigitalPath,
  signDownloadToken,
} from "@/lib/digital-books";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const bodySchema = z.object({
  orderId: z.string().min(8).max(64),
  email: z.string().email().max(320),
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter the order ID and the email used at checkout." },
      { status: 400 },
    );
  }

  const email = parsed.data.email.toLowerCase().trim();
  const order = await prisma.order.findUnique({
    where: { id: parsed.data.orderId },
    include: {
      items: {
        include: { product: true },
      },
    },
  });

  if (!order || order.email.toLowerCase() !== email) {
    return NextResponse.json(
      { error: "No paid order found for that email." },
      { status: 404 },
    );
  }

  if (order.status !== "PAID" && order.status !== "FULFILLED") {
    return NextResponse.json(
      {
        error:
          "Payment is not confirmed yet. If you just paid, wait a moment and try again.",
      },
      { status: 402 },
    );
  }

  const downloads = order.items
    .filter((item) => {
      const digital = item.product.digitalUrl;
      return (
        (item.product.type === "BOOK_DIGITAL" || Boolean(digital)) &&
        digital &&
        (isPrivateDigitalKey(digital) || digital.startsWith("http"))
      );
    })
    .map((item) => {
      const digital = item.product.digitalUrl!;
      const privatePath = isPrivateDigitalKey(digital)
        ? resolvePrivateDigitalPath(digital)
        : null;
      if (isPrivateDigitalKey(digital) && !privatePath) return null;

      const token = signDownloadToken({
        orderId: order.id,
        productId: item.productId,
        email,
        exp: Date.now() + downloadTokenTtlMs(),
      });

      return {
        title: item.title,
        productId: item.productId,
        href: `/api/downloads/file?token=${encodeURIComponent(token)}`,
      };
    })
    .filter(Boolean);

  if (downloads.length === 0) {
    return NextResponse.json(
      { error: "This order has no digital downloads." },
      { status: 404 },
    );
  }

  return NextResponse.json({
    orderId: order.id,
    downloads,
  });
}
