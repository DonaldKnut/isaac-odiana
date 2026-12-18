"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { mixtapeArt } from "@/lib/media";
import { cn } from "@/lib/utils";

const covers = [
  { id: "front", src: mixtapeArt.front, en: "Front cover", fr: "Face A" },
  { id: "back", src: mixtapeArt.back, en: "Back cover", fr: "Face B" },
] as const;

export function MixtapeCoverSlider({
  className,
  sizes = "100vw",
  intervalMs = 5200,
  showLabel = true,
  priority = false,
}: {
  className?: string;
  sizes?: string;
  intervalMs?: number;
  showLabel?: boolean;
  priority?: boolean;
}) {
  const { locale } = useLocale();
  const [index, setIndex] = useState(0);
  const active = covers[index]!;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % covers.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs]);

  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-ink", className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={active.src}
            alt={`Forever is now — ${active.en}`}
            fill
            priority={priority && index === 0}
            className="object-cover object-center"
            sizes={sizes}
          />
        </motion.div>
      </AnimatePresence>

      {showLabel ? (
        <div className="pointer-events-none absolute bottom-4 left-4 z-10 flex items-center gap-3 md:bottom-6 md:left-6">
          <p className="text-[0.58rem] uppercase tracking-[0.28em] text-parchment/80">
            {locale === "fr" ? active.fr : active.en}
          </p>
          <div className="flex gap-1.5">
            {covers.map((cover, coverIndex) => (
              <span
                key={cover.id}
                className={cn(
                  "h-1 w-5 transition-colors duration-500",
                  coverIndex === index ? "bg-amber-bright" : "bg-parchment/30",
                )}
              />
            ))}
          </div>
        </div>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 top-auto z-10 flex justify-center gap-2 pb-3 md:hidden">
        {covers.map((cover, coverIndex) => (
          <button
            key={cover.id}
            type="button"
            aria-label={locale === "fr" ? cover.fr : cover.en}
            onClick={(event) => {
              event.stopPropagation();
              setIndex(coverIndex);
            }}
            className={cn(
              "h-1.5 w-1.5 rounded-full transition",
              coverIndex === index ? "bg-amber-bright" : "bg-parchment/40",
            )}
          />
        ))}
      </div>
    </div>
  );
}
