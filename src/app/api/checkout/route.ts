import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { notifyAdmin } from "@/lib/notifications";
import { prisma } from "@/lib/prisma";
import {
  appBaseUrl,
  requireStripe,
  stripeConfigError,
  stripeConfigured,
} from "@/lib/stripe";

export const runtime = "nodejs";

const bodySchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1).max(64),
        quantity: z.number().int().positive().max(20),
      }),
    )
    .min(1)
    .max(30),
  email: z.string().email().max(320),
  name: z.string().trim().min(2).max(80).optional(),
  idempotencyKey: z.string().min(8).max(200).optional(),
});

function stableIdempotencyKey(input: {
  email: string;
  items: Array<{ productId: string; quantity: number }>;
  totalCents: number;
  clientKey?: string;
}) {
  if (input.clientKey) {
    return `cko_${createHash("sha256").update(input.clientKey).digest("hex").slice(0, 40)}`;
  }
  const fingerprint = createHash("sha256")
    .update(
      JSON.stringify({
        email: input.email,
        items: input.items,
        totalCents: input.totalCents,
      }),
    )
    .digest("hex")
    .slice(0, 40);
  return `cko_${fingerprint}`;
}

export async function POST(request: Request) {
  const configError = stripeConfigError();
  if (!stripeConfigured() || configError) {
    return NextResponse.json(
      {
        error:
          configError ??
          "Stripe is not configured yet. Add STRIPE_SECRET_KEY to .env to buy books and merch.",
      },
      { status: 503 },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ error: "Expected JSON body." }, { status: 415 });
  }

  const json = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter a valid email and cart items." },
      { status: 400 },
    );
  }

  const email = parsed.data.email.toLowerCase().trim();
  const productIds = [...new Set(parsed.data.items.map((item) => item.productId))];

  const products = await prisma.product.findMany({
    where: {
      id: { in: productIds },
      published: true,
    },
  });

  if (products.length !== productIds.length) {
    return NextResponse.json(
      { error: "One or more products are unavailable." },
      { status: 400 },
    );
  }

  // Collapse duplicate line items
  const qtyByProduct = new Map<string, number>();
  for (const item of parsed.data.items) {
    qtyByProduct.set(
      item.productId,
      (qtyByProduct.get(item.productId) ?? 0) + item.quantity,
    );
  }
  const lineInputs = [...qtyByProduct.entries()].map(([productId, quantity]) => ({
    productId,
    quantity,
  }));

  for (const item of lineInputs) {
    const product = products.find((entry) => entry.id === item.productId)!;
    if (product.stock != null && product.stock < item.quantity) {
      return NextResponse.json(
        { error: `${product.title} does not have enough stock.` },
        { status: 409 },
      );
    }
  }

  const currencies = new Set(products.map((p) => p.currency.toUpperCase()));
  if (currencies.size > 1) {
    return NextResponse.json(
      { error: "Cart items must share the same currency." },
      { status: 400 },
    );
  }

  const totalCents = lineInputs.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.productId)!;
    return sum + product.priceCents * item.quantity;
  }, 0);

  if (totalCents < 50) {
    return NextResponse.json(
      { error: "Order total is below the minimum charge." },
      { status: 400 },
    );
  }

  const currency = products[0]?.currency ?? "EUR";
  const idempotencyKey = stableIdempotencyKey({
    email,
    items: lineInputs,
    totalCents,
    clientKey: parsed.data.idempotencyKey,
  });

  const existing = await prisma.order.findUnique({
    where: { idempotencyKey },
    include: { items: true },
  });

  const stripe = requireStripe();
  const appUrl = appBaseUrl();

  if (existing?.status === "PENDING" && existing.stripeSessionId) {
    try {
      const session = await stripe.checkout.sessions.retrieve(
        existing.stripeSessionId,
      );
      if (session.status === "open" && session.url) {
        return NextResponse.json({
          url: session.url,
          orderId: existing.id,
          reused: true,
        });
      }
    } catch {
      // Fall through and create a fresh session.
    }
  }

  if (existing && (existing.status === "PAID" || existing.status === "FULFILLED")) {
    return NextResponse.json(
      { error: "This checkout was already paid.", orderId: existing.id },
      { status: 409 },
    );
  }

  let order = existing;
  if (!order || order.status === "CANCELLED" || order.status === "REFUNDED") {
    if (order) {
      await prisma.orderItem.deleteMany({ where: { orderId: order.id } });
      order = await prisma.order.update({
        where: { id: order.id },
        data: {
          email,
          shippingName: parsed.data.name?.trim() || null,
          status: "PENDING",
          totalCents,
          currency,
          stripeSessionId: null,
          stripePaymentIntentId: null,
          items: {
            create: lineInputs.map((item) => {
              const product = products.find(
                (entry) => entry.id === item.productId,
              )!;
              return {
                productId: product.id,
                quantity: item.quantity,
                unitCents: product.priceCents,
                title: product.title,
              };
            }),
          },
        },
        include: { items: true },
      });
    } else {
      order = await prisma.order.create({
        data: {
          email,
          shippingName: parsed.data.name?.trim() || null,
          status: "PENDING",
          totalCents,
          currency,
          idempotencyKey,
          items: {
            create: lineInputs.map((item) => {
              const product = products.find(
                (entry) => entry.id === item.productId,
              )!;
              return {
                productId: product.id,
                quantity: item.quantity,
                unitCents: product.priceCents,
                title: product.title,
              };
            }),
          },
        },
        include: { items: true },
      });
    }
  }

  const lineItems = lineInputs.map((item) => {
    const product = products.find((entry) => entry.id === item.productId)!;
    return {
      quantity: item.quantity,
      price_data: {
        currency: product.currency.toLowerCase(),
        unit_amount: product.priceCents,
        product_data: {
          name: product.title,
          description: product.description.slice(0, 200),
          images: product.coverUrl ? [product.coverUrl] : undefined,
        },
      },
    };
  });

  try {
    const session = await stripe.checkout.sessions.create(
      {
        mode: "payment",
        customer_email: email,
        line_items: lineItems,
        success_url: `${appUrl}/cart?success=1&order=${order.id}`,
        cancel_url: `${appUrl}/cart?cancelled=1&order=${order.id}`,
        client_reference_id: order.id,
        metadata: {
          orderId: order.id,
          kind: "order",
        },
        payment_intent_data: {
          metadata: {
            orderId: order.id,
            kind: "order",
          },
        },
        // Books / merch: collect shipping name when physical goods present
        billing_address_collection: "auto",
        allow_promotion_codes: false,
      },
      { idempotencyKey: `${idempotencyKey}:session` },
    );

    await prisma.order.update({
      where: { id: order.id },
      data: {
        stripeSessionId: session.id,
        shippingName: parsed.data.name?.trim() || order.shippingName,
      },
    });

    await notifyAdmin({
      kind: "ORDER",
      title: "Checkout started",
      body: `${email} started checkout for ${formatItems(lineInputs, products)} (${(totalCents / 100).toFixed(2)} ${currency}).`,
      href: "/admin/orders",
      emailSubject: `Checkout started · ${order.id}`,
      meta: { orderId: order.id },
    });

    return NextResponse.json({ url: session.url, orderId: order.id });
  } catch (error) {
    await prisma.order.update({
      where: { id: order.id },
      data: { status: "CANCELLED" },
    });
    console.error(error);
    const message =
      error instanceof Error && /Invalid API Key|No such api|api_key/i.test(error.message)
        ? "Stripe rejected the API key. Replace STRIPE_SECRET_KEY with a real test/live key from the Stripe Dashboard."
        : error instanceof Error && error.message
          ? `Could not create Stripe checkout session: ${error.message}`
          : "Could not create Stripe checkout session.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function formatItems(
  items: Array<{ productId: string; quantity: number }>,
  products: Array<{ id: string; title: string }>,
) {
  return items
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      return `${product?.title ?? "Item"} ×${item.quantity}`;
    })
    .join(", ");
}
