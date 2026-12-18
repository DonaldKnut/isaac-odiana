"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { SpotifyIcon } from "@/components/platform-icons";
import { isaacMedia, isaacPortraits, socialLinks } from "@/lib/media";
import { claimSitePromo, releaseSitePromo } from "@/lib/site-promo";

const FIRST_DELAY_MS = 8_000;
const BETWEEN_STEPS_MS = 2_500;
const REOPEN_DELAY_MS = 3 * 60_000;
const READ_TIME_MS = 14_000;
const MAX_CYCLES_PER_SESSION = 3;
const SESSION_KEY = "home-promo-cycles";

type Step = "spotify" | "shakara";

export function SpotifyFloat() {
  const { locale } = useLocale();
  const label =
    locale === "fr" ? "Écouter Isaac sur Spotify" : "Listen to Isaac on Spotify";

  return (
    <a
      href={socialLinks.spotify}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed bottom-[9.5rem] right-3 z-[85] inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1DB954] text-black shadow-[0_16px_40px_rgba(0,0,0,0.35)] transition hover:scale-105 min-[360px]:right-4 md:bottom-[6.5rem] md:right-8 md:h-14 md:w-14"
    >
      <SpotifyIcon className="h-6 w-6 md:h-7 md:w-7" />
      <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap border border-line bg-ink-soft px-3 py-2 text-[0.65rem] uppercase tracking-[0.18em] text-parchment opacity-0 transition group-hover:opacity-100 md:block">
        {label}
      </span>
    </a>
  );
}

function PromoDialog({
  onClose,
  media,
  accent,
  eyebrow,
  title,
  body,
  cta,
  href,
  later,
  badge,
}: {
  onClose: () => void;
  media: React.ReactNode;
  accent: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  later: string;
  badge: React.ReactNode;
}) {
  const { t } = useLocale();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(onClose, READ_TIME_MS);
    return () => window.clearTimeout(timer);
  }, [paused, onClose]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      <button
        type="button"
        aria-label={t.close}
        className="absolute inset-0 bg-ink/75 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="home-promo-title"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        className="relative z-10 w-full overflow-hidden border border-line bg-ink-soft shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:max-w-md"
        initial={{ opacity: 0, y: 48, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 28, scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          {media}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-soft via-ink/20 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 text-parchment backdrop-blur-sm transition hover:bg-ink/80"
          >
            <X className="h-4 w-4" />
          </button>
          <span className="absolute bottom-4 left-5">{badge}</span>
        </div>

        <div className="px-5 pb-5 pt-3 md:px-6">
          <p className="text-[0.6rem] uppercase tracking-[0.22em]" style={{ color: accent }}>
            {eyebrow}
          </p>
          <h2
            id="home-promo-title"
            className="mt-2 font-display text-2xl leading-tight text-parchment md:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-sand/90">{body}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-black transition hover:brightness-110"
              style={{ backgroundColor: accent }}
            >
              {cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2.5 text-[0.65rem] uppercase tracking-[0.16em] text-smoke transition hover:text-parchment"
            >
              {later}
            </button>
          </div>
        </div>

        {!paused ? (
          <motion.div
            className="absolute inset-x-0 bottom-0 h-0.5 origin-left"
            style={{ backgroundColor: accent }}
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: READ_TIME_MS / 1000, ease: "linear" }}
          />
        ) : null}
      </motion.div>
    </motion.div>
  );
}

export function HomePromos() {
  const { locale } = useLocale();
  const [step, setStep] = useState<Step | null>(null);
  const timer = useRef<number | null>(null);

  const schedule = useCallback((next: Step, delay: number) => {
    if (timer.current) window.clearTimeout(timer.current);
    if (next === "spotify") {
      const cycles = Number(window.sessionStorage.getItem(SESSION_KEY) ?? 0);
      if (cycles >= MAX_CYCLES_PER_SESSION) return;
    }
    const tryShow = () => {
      if (!claimSitePromo("home-promo")) {
        timer.current = window.setTimeout(tryShow, 4_000);
        return;
      }
      if (next === "spotify") {
        const cycles = Number(window.sessionStorage.getItem(SESSION_KEY) ?? 0);
        window.sessionStorage.setItem(SESSION_KEY, String(cycles + 1));
      }
      setStep(next);
    };
    timer.current = window.setTimeout(tryShow, delay);
  }, []);

  const stepRef = useRef<Step | null>(null);
  stepRef.current = step;

  const close = useCallback(() => {
    if (stepRef.current === "spotify") {
      schedule("shakara", BETWEEN_STEPS_MS);
    } else {
      releaseSitePromo("home-promo");
      schedule("spotify", REOPEN_DELAY_MS);
    }
    setStep(null);
  }, [schedule]);

  useEffect(() => {
    schedule("spotify", FIRST_DELAY_MS);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
      releaseSitePromo("home-promo");
    };
  }, [schedule]);

  const fr = locale === "fr";

  return (
    <AnimatePresence>
      {step === "spotify" ? (
        <PromoDialog
          key="spotify"
          onClose={close}
          accent="#1DB954"
          eyebrow={fr ? "Écouter sur Spotify" : "Listen on Spotify"}
          title={fr ? "Isaac Odiana sur Spotify" : "Isaac Odiana on Spotify"}
          body={
            fr
              ? "Batterie, groove et sessions live — suivez Isaac pour ne rien manquer de Forever Is Now et des prochaines sorties."
              : "Drums, groove and live sessions — follow Isaac so you never miss Forever Is Now and the releases ahead."
          }
          cta={fr ? "Ouvrir Spotify" : "Open Spotify"}
          later={fr ? "Plus tard" : "Maybe later"}
          href={socialLinks.spotify}
          badge={
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1DB954] text-black">
              <SpotifyIcon className="h-6 w-6" />
            </span>
          }
          media={
            <Image
              src={isaacPortraits.about}
              alt="Isaac Odiana"
              fill
              className="object-cover object-top"
              sizes="(max-width: 640px) 100vw, 448px"
            />
          }
        />
      ) : null}
      {step === "shakara" ? (
        <PromoDialog
          key="shakara"
          onClose={close}
          accent="#d4b06a"
          eyebrow={fr ? "Disponible partout" : "Out on all platforms"}
          title="Shakara Don End"
          body={
            fr
              ? "Le nouveau son d’Isaac — Spotify, Apple Music, Deezer, YouTube et plus. Un seul lien, toutes les plateformes."
              : "Isaac’s new sound — Spotify, Apple Music, Deezer, YouTube and more. One link, every platform."
          }
          cta={fr ? "Écouter maintenant" : "Listen now"}
          later={fr ? "Plus tard" : "Maybe later"}
          href={socialLinks.shakaraDonEnd}
          badge={
            <span className="inline-flex items-center border border-amber/50 bg-ink/70 px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.2em] text-amber-bright backdrop-blur-sm">
              {fr ? "Nouveau single" : "New single"}
            </span>
          }
          media={
            <video
              src={isaacMedia.videos.shakaraEp}
              poster={isaacPortraits.session}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
          }
        />
      ) : null}
    </AnimatePresence>
  );
}
