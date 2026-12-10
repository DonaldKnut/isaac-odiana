import { mixtapeArt } from "@/lib/media";

/**
 * Classic premium mixtape drop — change `releaseAt` when the date is locked.
 * ISO with offset so the countdown matches Paris time.
 */
export const mixtapeDrop = {
  id: "forever-is-now",
  title: {
    en: "Forever is now",
    fr: "Forever is now",
  },
  kind: {
    en: "Mixtape",
    fr: "Mixtape",
  },
  roles: {
    en: "Artist · Drummer · Composer · Producer · Educator",
    fr: "Artiste · Batteur · Compositeur · Producteur · Éducateur",
  },
  primaryCta: {
    en: "Enter the music room",
    fr: "Entrer dans le salon",
  },
  secondaryCta: {
    en: "Studio board",
    fr: "Tableau du studio",
  },
  /** Paris midnight — 16 January 2027. Update when the official date is set. */
  releaseAt: "2027-01-16T00:00:00+01:00",
  cover: mixtapeArt,
  listenHref: "/music",
  notifyHref: "/announcements",
} as const;

export type MixtapeDrop = typeof mixtapeDrop;
