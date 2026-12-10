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

function Digit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex min-w-[4.5rem] flex-col items-center sm:min-w-[5.25rem] md:min-w-[6rem]">
      <span
        className="font-display text-[clamp(2.75rem,8vw,5.5rem)] leading-none tracking-tight text-parchment tabular-nums"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {value}
      </span>
      <span className="mt-3 text-[0.62rem] uppercase tracking-[0.32em] text-amber">
        {label}
      </span>
    </div>
  );
}

function Separator() {
  return (
    <span
      aria-hidden
      className="mb-7 self-center font-display text-3xl text-brass/55 md:mb-8 md:text-4xl"
    >
      :
    </span>
  );
}

export function MixtapeCountdown({
  releaseAt,
  className,
}: {
  releaseAt: string;
  className?: string;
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
      ? { days: "Jours", hours: "Heures", minutes: "Minutes", seconds: "Secondes", live: "Disponible maintenant" }
      : { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds", live: "Out now" };

  if (!parts) {
    return (
      <div
        className={cn("h-[6.5rem] w-full max-w-xl animate-pulse bg-parchment/5", className)}
        aria-hidden
      />
    );
  }

  if (parts.done) {
    return (
      <p
        className={cn(
          "font-display text-3xl tracking-tight text-amber-bright md:text-4xl",
          className,
        )}
      >
        {labels.live}
      </p>
    );
  }

  return (
    <div
      className={cn("flex items-end gap-3 sm:gap-4 md:gap-5", className)}
      role="timer"
      aria-live="polite"
      aria-label={`${parts.days} ${labels.days}, ${parts.hours} ${labels.hours}, ${parts.minutes} ${labels.minutes}, ${parts.seconds} ${labels.seconds}`}
    >
      <Digit value={pad(parts.days)} label={labels.days} />
      <Separator />
      <Digit value={pad(parts.hours)} label={labels.hours} />
      <Separator />
      <Digit value={pad(parts.minutes)} label={labels.minutes} />
      <Separator />
      <Digit value={pad(parts.seconds)} label={labels.seconds} />
    </div>
  );
}
