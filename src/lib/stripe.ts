import Stripe from "stripe";

/**
 * Plug-and-play Stripe client.
 * Swap sk_test_… → sk_live_… (and matching webhook secret + publishable key) when ready.
 */
function isUsableStripeSecret(value: string | undefined) {
  if (!value) return false;
  const key = value.trim();
  if (!key.startsWith("sk_test_") && !key.startsWith("sk_live_")) return false;
  // Local scaffold used "sk_test_placeholder" — that is not a real Stripe key.
  if (key.includes("placeholder") || key.length < 20) return false;
  return true;
}

export const stripe = isUsableStripeSecret(process.env.STRIPE_SECRET_KEY)
  ? new Stripe(process.env.STRIPE_SECRET_KEY!, {
      typescript: true,
      appInfo: {
        name: "Isaac Odiana Studio",
        url: process.env.NEXT_PUBLIC_APP_URL,
      },
    })
  : null;

export function requireStripe() {
  if (!stripe) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  return stripe;
}

export function stripeConfigured() {
  return isUsableStripeSecret(process.env.STRIPE_SECRET_KEY);
}

export function stripeConfigError() {
  if (stripeConfigured()) return null;
  return "Stripe is not configured. Add a real STRIPE_SECRET_KEY (sk_test_… or sk_live_…) in .env / Vercel — placeholders cannot create checkout sessions.";
}

export function appBaseUrl() {
  return (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  );
}
