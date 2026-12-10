"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { UiButton } from "@/components/ui-button";

type DownloadLink = {
  title: string;
  productId: string;
  href: string;
};

const EMAIL_KEY = "isaac_checkout_email";

export function rememberCheckoutEmail(email: string) {
  try {
    sessionStorage.setItem(EMAIL_KEY, email);
  } catch {
    /* ignore */
  }
}

export function DownloadClaim({ orderId }: { orderId?: string }) {
  const { t } = useLocale();
  const [order, setOrder] = useState(orderId ?? "");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloads, setDownloads] = useState<DownloadLink[]>([]);

  useEffect(() => {
    if (orderId) setOrder(orderId);
    try {
      const saved = sessionStorage.getItem(EMAIL_KEY);
      if (saved) setEmail(saved);
    } catch {
      /* ignore */
    }
  }, [orderId]);

  async function claim() {
    setLoading(true);
    setError(null);
    setDownloads([]);
    try {
      const response = await fetch("/api/downloads/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: order.trim(),
          email: email.trim(),
        }),
      });
      const data = (await response.json()) as {
        downloads?: DownloadLink[];
        error?: string;
      };
      if (!response.ok || !data.downloads?.length) {
        setError(data.error ?? t.cart.downloadClaimFailed);
        return;
      }
      setDownloads(data.downloads);
    } catch {
      setError(t.cart.couldNotReach);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mb-8 border border-amber/40 bg-amber/10 px-4 py-5 sm:px-6">
      <p className="text-sm text-amber-bright">{t.cart.success}</p>
      <p className="mt-3 text-sm text-parchment">{t.cart.downloadClaimTitle}</p>
      <p className="mt-1 text-xs text-smoke">{t.cart.downloadClaimBody}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[0.65rem] uppercase tracking-[0.2em] text-smoke">
            {t.cart.orderId}
          </span>
          <input
            type="text"
            value={order}
            onChange={(event) => setOrder(event.target.value)}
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
            autoComplete="email"
            className="mt-2 w-full border-b border-line bg-transparent py-2 text-parchment outline-none focus:border-amber"
          />
        </label>
      </div>

      <div className="mt-5">
        <UiButton
          tone="amber"
          loading={loading}
          icon={Download}
          onClick={claim}
          disabled={!order.trim() || !email.trim()}
        >
          {t.cart.getDownloads}
        </UiButton>
      </div>

      {error ? <p className="mt-4 text-sm text-sand">{error}</p> : null}

      {downloads.length > 0 ? (
        <ul className="mt-5 space-y-3">
          {downloads.map((item) => (
            <li key={item.productId}>
              <a
                href={item.href}
                className="inline-flex items-center gap-2 text-sm text-amber-bright underline-offset-4 hover:underline"
              >
                <Download className="h-4 w-4" strokeWidth={1.6} />
                {t.cart.downloadFile}: {item.title}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
