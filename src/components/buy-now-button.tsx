"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import { z } from "zod";
import { rememberCheckoutEmail } from "@/components/download-claim";
import { useLocale } from "@/components/locale-provider";
import { useToast } from "@/components/toast-provider";
import { UiButton } from "@/components/ui-button";
import { emailSchema, firstZodError, nameSchema } from "@/lib/validation";

export function BuyNowButton({
  productId,
  disabled,
  defaultOpen = false,
}: {
  productId: string;
  disabled?: boolean;
  defaultOpen?: boolean;
}) {
  const toast = useToast();
  const { t, locale } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(defaultOpen);

  async function pay() {
    const parsed = z
      .object({
        name: nameSchema(locale),
        email: emailSchema(locale),
      })
      .safeParse({ name: name.trim(), email: email.trim() });
    if (!parsed.success) {
      toast.error(t.cart.invalidEmail, firstZodError(parsed.error, locale));
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          items: [{ productId, quantity: 1 }],
          idempotencyKey:
            typeof crypto !== "undefined" && "randomUUID" in crypto
              ? `buy_${productId}_${crypto.randomUUID()}`
              : `buy_${productId}_${Date.now()}`,
        }),
      });

      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        toast.error(t.cart.checkoutFailed, data.error ?? t.cart.tryAgain);
        return;
      }

      rememberCheckoutEmail(parsed.data.email);
      toast.success(t.cart.redirectingStripe, t.cart.securePayment);
      window.location.href = data.url;
    } catch {
      toast.error(t.cart.networkError, t.cart.couldNotReach);
    } finally {
      setLoading(false);
    }
  }

  if (!open) {
    return (
      <UiButton
        tone="amber"
        disabled={disabled}
        icon={CreditCard}
        onClick={() => setOpen(true)}
      >
        {t.cart.buy}
      </UiButton>
    );
  }

  return (
    <div className="w-full space-y-3 rounded-none border border-line bg-ink-soft/40 p-4">
      <label className="block">
        <span className="text-[0.65rem] uppercase tracking-[0.2em] text-smoke">
          {t.cart.customerName}
        </span>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t.cart.customerNamePlaceholder}
          autoComplete="name"
          className="mt-2 w-full border-b border-line bg-transparent py-2 text-parchment outline-none focus:border-amber"
        />
      </label>
      <label className="block">
        <span className="text-[0.65rem] uppercase tracking-[0.2em] text-smoke">
          {t.cart.emailReceipt}
        </span>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@email.com"
          autoComplete="email"
          className="mt-2 w-full border-b border-line bg-transparent py-2 text-parchment outline-none focus:border-amber"
        />
      </label>
      <div className="flex flex-wrap gap-3 pt-1">
        <UiButton
          tone="amber"
          loading={loading}
          disabled={disabled}
          icon={CreditCard}
          onClick={pay}
        >
          {loading ? t.cart.redirecting : t.cart.buy}
        </UiButton>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-[0.65rem] uppercase tracking-[0.18em] text-smoke transition hover:text-parchment"
        >
          {t.close}
        </button>
      </div>
      <p className="text-xs text-smoke">{t.cart.checkoutNote}</p>
    </div>
  );
}
