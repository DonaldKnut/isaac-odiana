"use client";

import Link from "next/link";
import { MixtapeCountdown } from "@/components/mixtape-countdown";
import { MixtapeCoverSlider } from "@/components/mixtape-cover-slider";
import { useLocale } from "@/components/locale-provider";
import { useLocalized } from "@/components/localized";
import type { HomeHeroContent } from "@/lib/cms/types";
import { mixtapeDrop } from "@/lib/mixtape";

export function HomeHero({ content }: { content: HomeHeroContent }) {
  const t = useLocalized();
  const { locale } = useLocale();

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <MixtapeCoverSlider
        priority
        className="hero-media"
        sizes="100vw"
        intervalMs={5600}
      />

      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(11,10,9,0.88)_0%,rgba(11,10,9,0.52)_48%,rgba(11,10,9,0.74)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_40%,rgba(198,161,91,0.16),transparent_52%)]" />
      <div className="grain" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-20 pt-32 md:px-10 md:pb-28">
        <p className="animate-rise text-[0.68rem] uppercase tracking-[0.38em] text-amber">
          {mixtapeDrop.kind[locale]} · {t(content.eyebrow)}
        </p>

        <h1 className="animate-rise-delay-1 mt-5 max-w-5xl font-display text-[clamp(3.4rem,12vw,8.5rem)] leading-[0.9] tracking-tight text-parchment">
          <span className="hero-title-line inline-block">
            {t(content.titleLine1)}
          </span>{" "}
          <span className="hero-title-line inline-block [animation-delay:0.1s]">
            {t(content.titleLine2)}
          </span>
        </h1>

        <p className="animate-rise-delay-2 mt-5 max-w-2xl text-[0.72rem] uppercase tracking-[0.28em] text-sand md:text-[0.78rem]">
          {mixtapeDrop.roles[locale]}
        </p>

        <div className="animate-rise-delay-2 mt-10 max-w-xl border-t border-parchment/15 pt-8">
          <p className="font-display text-3xl tracking-tight text-parchment md:text-4xl">
            {mixtapeDrop.title[locale]}
          </p>
        </div>

        <div className="animate-rise-delay-3 mt-10">
          <MixtapeCountdown releaseAt={mixtapeDrop.releaseAt} />
        </div>

        <div className="animate-rise-delay-3 mt-10 flex flex-wrap items-center gap-4">
          <Link
            href={mixtapeDrop.listenHref}
            className="bg-parchment px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink transition duration-500 hover:bg-amber-bright"
          >
            {mixtapeDrop.primaryCta[locale]}
          </Link>
          <Link
            href={mixtapeDrop.notifyHref}
            className="border border-parchment/35 px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-parchment transition duration-500 hover:border-amber hover:text-amber-bright"
          >
            {mixtapeDrop.secondaryCta[locale]}
          </Link>
        </div>
      </div>
    </section>
  );
}
