import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { sendOrderPaidEmail } from "@/lib/mail";
import { notifyAdmin } from "@/lib/notifications";
import { prisma } from "@/lib/prisma";
import { requireStripe } from "@/lib/stripe";
import { formatMoney } from "@/lib/utils";

export const runtime = "nodejs";

async function markOrderPaid(session: Stripe.Checkout.Session) {
  const orderId = session.metadata?.orderId;
  if (!orderId) return;

  const existing = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });

  if (!existing || existing.status === "PAID" || existing.status === "FULFILLED") {
    return;
  }

  const paymentIntentId =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id ?? null;

  const order = await prisma.$transaction(async (tx) => {
    for (const item of existing.items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId },
      });
      if (!product) continue;

      if (product.stock != null) {
        const updated = await tx.product.updateMany({
          where: {
            id: product.id,
            stock: { gte: item.quantity },
          },
          data: {
            stock: { decrement: item.quantity },
          },
        });
        if (updated.count === 0) {
          // Still mark paid — payment already succeeded; admin can reconcile stock.
          console.warn(
            `Stock race for product ${product.id} on order ${orderId}`,
          );
        }
      }
    }

    return tx.order.update({
      where: { id: orderId },
      data: {
        status: "PAID",
        stripeSessionId: session.id,
        stripePaymentIntentId: paymentIntentId,
      },
    });
  });

  await sendOrderPaidEmail({
    email: order.email,
    orderId: order.id,
    totalLabel: formatMoney(order.totalCents, order.currency),
    customerName: order.shippingName,
    items: existing.items.map((item) => ({
      title: item.title,
      quantity: item.quantity,
      lineLabel: formatMoney(item.unitCents * item.quantity, order.currency),
    })),
  });

  await notifyAdmin({
    kind: "ORDER",
    title: "Payment received",
    body: `Order ${order.id} paid by ${order.email} · ${formatMoney(order.totalCents, order.currency)}.`,
    href: "/admin/orders",
    emailSubject: `Paid order · ${order.id}`,
    meta: { orderId: order.id },
  });
}

async function markBookingPaid(session: Stripe.Checkout.Session) {
  const bookingId = session.metadata?.bookingId;
  if (!bookingId) return;

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { session: true },
  });

  if (!booking || booking.status === "CONFIRMED" || booking.status === "COMPLETED") {
    return;
  }

  const updated = await prisma.booking.update({
    where: { id: bookingId },
    data: {
      status: "CONFIRMED",
      stripeSessionId: session.id,
      meetingUrl:
        booking.meetingUrl ??
        "Meeting link pending — add Zoom/Meet URL in admin",
    },
  });

  await notifyAdmin({
    kind: "BOOKING",
    title: "Booking paid",
    body: `${updated.guestName} paid for ${booking.session.title}.`,
    href: "/admin/bookings",
    emailSubject: `Paid booking · ${updated.id}`,
    meta: { bookingId: updated.id },
  });
}

async function expireCheckout(session: Stripe.Checkout.Session) {
  const orderId = session.metadata?.orderId;
  const bookingId = session.metadata?.bookingId;

  if (orderId) {
    await prisma.order.updateMany({
      where: { id: orderId, status: "PENDING" },
      data: { status: "CANCELLED" },
    });
  }

  if (bookingId) {
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
    });
    if (booking && booking.status === "PENDING") {
      await prisma.$transaction([
        prisma.booking.update({
          where: { id: bookingId },
          data: { status: "CANCELLED" },
        }),
        prisma.availabilitySlot.update({
          where: { id: booking.slotId },
          data: { isBooked: false },
        }),
      ]);
    }
  }
}

async function refundOrderFromPaymentIntent(paymentIntentId: string) {
  const order = await prisma.order.findFirst({
    where: { stripePaymentIntentId: paymentIntentId },
  });
  if (!order) return;
  if (order.status === "REFUNDED") return;

  await prisma.order.update({
    where: { id: order.id },
    data: { status: "REFUNDED" },
  });

  await notifyAdmin({
    kind: "ORDER",
    title: "Order refunded",
    body: `Order ${order.id} marked REFUNDED via Stripe.`,
    href: "/admin/orders",
    emailSubject: `Refund · ${order.id}`,
    meta: { orderId: order.id },
  });
}

export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Stripe secret missing." },
      { status: 503 },
    );
  }

  const stripe = requireStripe();
  const signature = request.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !secret) {
    return NextResponse.json(
      { error: "Webhook secret missing." },
      { status: 400 },
    );
  }

  const payload = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, secret);
  } catch {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  const already = await prisma.stripeEvent.findUnique({
    where: { id: event.id },
  });
  if (already) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.payment_status === "paid" || session.status === "complete") {
          await markOrderPaid(session);
          await markBookingPaid(session);
        }
        break;
      }
      case "checkout.session.async_payment_succeeded": {
        const session = event.data.object as Stripe.Checkout.Session;
        await markOrderPaid(session);
        await markBookingPaid(session);
        break;
      }
      case "checkout.session.expired": {
        const session = event.data.object as Stripe.Checkout.Session;
        await expireCheckout(session);
        break;
      }
      case "checkout.session.async_payment_failed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await expireCheckout(session);
        break;
      }
      case "charge.refunded": {
        const charge = event.data.object as Stripe.Charge;
        const pi =
          typeof charge.payment_intent === "string"
            ? charge.payment_intent
            : charge.payment_intent?.id;
        if (pi) await refundOrderFromPaymentIntent(pi);
        break;
      }
      default:
        break;
    }

    await prisma.stripeEvent.create({
      data: {
        id: event.id,
        type: event.type,
      },
    });
  } catch (error) {
    console.error("stripe webhook failed", error);
    return NextResponse.json({ error: "Processing failed" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
