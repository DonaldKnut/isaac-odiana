"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

type Parts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function split(ms: number): Parts {
  if (ms <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const total = Math.floor(ms / 1000);
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return { days, hours, minutes, seconds, done: false };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function Digit({
  value,
  label,
  size,
}: {
  value: string;
  label: string;
  size: "hero" | "compact";
}) {
  const compact = size === "compact";
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col items-center",
        compact ? "sm:min-w-[3.25rem] sm:flex-none" : "sm:min-w-[4.5rem] sm:flex-none md:min-w-[5.5rem]",
      )}
    >
      <span
        className={cn(
          "leading-none tracking-tight text-parchment tabular-nums font-display",
          compact
            ? "text-[clamp(1.15rem,4.5vw,1.85rem)]"
            : "text-[clamp(1.65rem,7.2vw,5rem)]",
        )}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {value}
      </span>
      <span
        className={cn(
          "uppercase text-amber",
          compact
            ? "mt-1 text-[0.48rem] tracking-[0.16em]"
            : "mt-1.5 text-[0.5rem] tracking-[0.18em] min-[380px]:mt-2 min-[380px]:text-[0.55rem] min-[380px]:tracking-[0.24em] sm:mt-3 sm:text-[0.62rem] sm:tracking-[0.32em]",
        )}
      >
        {label}
      </span>
    </div>
  );
}

function Separator({ size }: { size: "hero" | "compact" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "shrink-0 self-center font-display text-brass/55",
        size === "compact"
          ? "mb-2 text-base sm:text-lg"
          : "mb-4 text-xl min-[380px]:text-2xl sm:mb-6 sm:text-3xl md:mb-8 md:text-4xl",
      )}
    >
      :
    </span>
  );
}

export function MixtapeCountdown({
  releaseAt,
  className,
  size = "hero",
}: {
  releaseAt: string;
  className?: string;
  size?: "hero" | "compact";
}) {
  const { locale } = useLocale();
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const target = new Date(releaseAt).getTime();
    const tick = () => setParts(split(target - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [releaseAt]);

  const labels =
    locale === "fr"
      ? {
          days: "Jours",
          hours: "Heures",
          minutes: "Min",
          seconds: "Sec",
          live: "Disponible maintenant",
        }
      : {
          days: "Days",
          hours: "Hours",
          minutes: "Min",
          seconds: "Sec",
          live: "Out now",
        };

  if (!parts) {
    return (
      <div
        className={cn(
          "w-full animate-pulse bg-parchment/5",
          size === "compact"
            ? "h-12 max-w-sm"
            : "h-[4.75rem] max-w-xl sm:h-[6.5rem]",
          className,
        )}
        aria-hidden
      />
    );
  }

  if (parts.done) {
    return (
      <p
        className={cn(
          "font-display tracking-tight text-amber-bright",
          size === "compact"
            ? "text-lg sm:text-xl"
            : "text-2xl sm:text-3xl md:text-4xl",
          className,
        )}
      >
        {labels.live}
      </p>
    );
  }

  return (
    <div
      className={cn(
        "flex w-full items-end justify-between",
        size === "compact"
          ? "max-w-sm gap-1 sm:gap-2"
          : "max-w-xl gap-1 min-[380px]:gap-2 sm:gap-4 md:gap-5",
        className,
      )}
      role="timer"
      aria-live="polite"
      aria-label={`${parts.days} ${labels.days}, ${parts.hours} ${labels.hours}, ${parts.minutes} ${labels.minutes}, ${parts.seconds} ${labels.seconds}`}
    >
      <Digit value={pad(parts.days)} label={labels.days} size={size} />
      <Separator size={size} />
      <Digit value={pad(parts.hours)} label={labels.hours} size={size} />
      <Separator size={size} />
      <Digit value={pad(parts.minutes)} label={labels.minutes} size={size} />
      <Separator size={size} />
      <Digit value={pad(parts.seconds)} label={labels.seconds} size={size} />
    </div>
  );
}
