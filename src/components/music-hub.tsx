"use client";

import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import {
  AmazonMusicIcon,
  AppleMusicIcon,
  DeezerIcon,
  InstagramIcon,
  SpotifyIcon,
  TidalIcon,
  YouTubeIcon,
} from "@/components/platform-icons";
import { Reveal } from "@/components/reveal";
import { isaacMedia, isaacPortraits, socialLinks } from "@/lib/media";

const artistQuery = encodeURIComponent("Isaac Odiana");

const platforms = [
  {
    name: "Spotify",
    href: socialLinks.spotify,
    color: "#1DB954",
    ink: "#000",
    Icon: SpotifyIcon,
  },
  {
    name: "Apple Music",
    href: `https://music.apple.com/search?term=${artistQuery}`,
    color: "#FA2D48",
    ink: "#fff",
    Icon: AppleMusicIcon,
  },
  {
    name: "Deezer",
    href: `https://www.deezer.com/search/${artistQuery}`,
    color: "#A238FF",
    ink: "#fff",
    Icon: DeezerIcon,
  },
  {
    name: "YouTube",
    href: socialLinks.youtube,
    color: "#FF0033",
    ink: "#fff",
    Icon: YouTubeIcon,
  },
  {
    name: "Tidal",
    href: `https://tidal.com/search?q=${artistQuery}`,
    color: "#f2ebe1",
    ink: "#000",
    Icon: TidalIcon,
  },
  {
    name: "Amazon Music",
    href: `https://music.amazon.com/search/${artistQuery}`,
    color: "#25D1DA",
    ink: "#000",
    Icon: AmazonMusicIcon,
  },
] as const;

const tracks = [
  { id: "6YDbgYaJn9PBm2ftNMuEku", title: "Believe" },
  { id: "0TuOEPVhjHDCxTpJK1PI8D", title: "Nardis" },
  { id: "0yBsqZRGVRIKVQWhgvJWYQ", title: "Never Alone" },
] as const;

const shakaraTrackId = "4xCDoPUWqUx8m2XvVtszk1";

function SpotifyEmbed({ id, title }: { id: string; title: string }) {
  return (
    <iframe
      title={`${title} — Isaac Odiana on Spotify`}
      src={`https://open.spotify.com/embed/track/${id}?utm_source=generator&theme=0`}
      width="100%"
      height="152"
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      className="block rounded-xl border-0"
    />
  );
}

function Waveform({ className }: { className?: string }) {
  const bars = [8, 18, 12, 26, 16, 34, 22, 40, 28, 18, 32, 14, 24, 38, 20, 30, 12, 22, 34, 16, 26, 10, 20, 14];
  return (
    <svg viewBox="0 0 240 48" aria-hidden="true" className={className} preserveAspectRatio="none">
      {bars.map((height, index) => (
        <rect
          key={index}
          x={index * 10 + 2}
          y={(48 - height) / 2}
          width="5"
          height={height}
          rx="2.5"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export function MusicHub() {
  const { locale } = useLocale();
  const fr = locale === "fr";

  return (
    <div className="space-y-20 md:space-y-28">
      <section>
        <Reveal>
          <div className="relative overflow-hidden border border-line bg-ink-soft/50 px-6 py-10 md:px-10 md:py-14">
            <Waveform className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-amber/10" />
            <p className="text-[0.7rem] uppercase tracking-[0.28em] text-amber">
              {fr ? "Écouter partout" : "Listen everywhere"}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl leading-tight text-parchment md:text-5xl">
              {fr
                ? "Isaac est sur toutes les plateformes."
                : "Isaac is on every platform."}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-smoke md:text-base">
              {fr
                ? "Choisissez votre app — Spotify, Apple Music, Deezer, YouTube, Tidal ou Amazon Music."
                : "Pick your app — Spotify, Apple Music, Deezer, YouTube, Tidal or Amazon Music."}
            </p>

            <div className="relative mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {platforms.map(({ name, href, color, ink, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-start gap-4 border border-line bg-ink/70 p-4 transition hover:-translate-y-1 hover:border-[var(--brand)]"
                  style={{ "--brand": color } as React.CSSProperties}
                >
                  <span
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition group-hover:scale-105"
                    style={{ backgroundColor: color, color: ink }}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="flex w-full items-center justify-between gap-2">
                    <span className="font-display text-base text-parchment">{name}</span>
                    <ArrowUpRight className="h-4 w-4 text-smoke transition group-hover:text-parchment" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section>
        <Reveal>
          <p className="text-[0.7rem] uppercase tracking-[0.28em] text-amber">
            {fr ? "Nouveau single" : "New single"}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-5 grid overflow-hidden border border-amber/30 bg-ink md:grid-cols-[1.1fr_0.9fr]">
            <div className="relative min-h-[300px] md:min-h-[420px]">
              <video
                src={isaacMedia.videos.shakaraEp}
                poster={isaacPortraits.session}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent md:bg-gradient-to-r" />
            </div>
            <div className="flex flex-col justify-center gap-6 p-6 md:p-10">
              <div>
                <h2 className="font-display text-4xl leading-none text-parchment md:text-6xl">
                  Shakara Don End
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-sand/90 md:text-base">
                  {fr
                    ? "Le nouveau son d’Isaac Odiana. Un seul lien pour l’écouter sur toutes les plateformes."
                    : "The new sound from Isaac Odiana. One link to stream it on every platform."}
                </p>
              </div>
              <SpotifyEmbed id={shakaraTrackId} title="Shakara Don End" />
              <a
                href={socialLinks.shakaraDonEnd}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-bright px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink transition hover:bg-parchment"
              >
                <Play className="h-4 w-4 fill-current" />
                {fr ? "Écouter partout" : "Listen on all platforms"}
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section>
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.28em] text-amber">
                {fr ? "À écouter" : "Featured tracks"}
              </p>
              <h2 className="mt-3 font-display text-3xl text-parchment md:text-5xl">
                {fr ? "Les morceaux d’Isaac." : "Songs by Isaac."}
              </h2>
            </div>
            <a
              href={socialLinks.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.18em] text-[#1DB954] transition hover:text-parchment"
            >
              <SpotifyIcon className="h-4 w-4" />
              {fr ? "Tout écouter sur Spotify" : "All songs on Spotify"}
            </a>
          </div>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {tracks.map((track, index) => (
            <Reveal key={track.id} delay={index * 0.06}>
              <div className="border border-line bg-ink-soft/40 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-xl text-parchment">{track.title}</h3>
                  <Waveform className="h-6 w-20 text-amber/50" />
                </div>
                <SpotifyEmbed id={track.id} title={track.title} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section>
        <Reveal>
          <a
            href={socialLinks.classicReel}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid overflow-hidden border border-line bg-ink transition hover:border-amber/40 md:grid-cols-[0.9fr_1.1fr]"
          >
            <div className="relative min-h-[280px]">
              <Image
                src={isaacPortraits.stage}
                alt={fr ? "Isaac Odiana en live" : "Isaac Odiana live"}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
              <span className="absolute left-1/2 top-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-parchment/90 text-ink transition group-hover:scale-110">
                <Play className="h-6 w-6 translate-x-0.5 fill-current" />
              </span>
            </div>
            <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
              <p className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.28em] text-amber">
                <InstagramIcon className="h-4 w-4" />
                {fr ? "Un classique sur Instagram" : "A classic on Instagram"}
              </p>
              <h2 className="font-display text-3xl leading-tight text-parchment md:text-4xl">
                {fr ? "Revivez l’une de ses grandes performances." : "Relive one of his signature performances."}
              </h2>
              <span className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.18em] text-amber-bright">
                {fr ? "Regarder sur Instagram" : "Watch on Instagram"}
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </a>
        </Reveal>
      </section>
    </div>
  );
}
