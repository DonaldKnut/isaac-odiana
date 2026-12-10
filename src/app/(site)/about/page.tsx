import Image from "next/image";
import Link from "next/link";
import { AboutPortraitSlider } from "@/components/about-portrait-slider";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { socialLinks, studioMedia } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import {
  aboutPageJsonLd,
  breadcrumbJsonLd,
  personJsonLd,
} from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "About Isaac Odiana | Artist · Drummer · Composer · Producer · Educator",
  description:
    "Isaac Odiana — Nigerian artist, drummer, composer, producer and educator based in Paris. Music, stage craft and studio mentorship under one name.",
  path: "/about",
  image: studioMedia.portrait,
  type: "profile",
  keywords: [
    "Isaac Odiana biography",
    "biographie Isaac Odiana",
    "Nigerian drummer Paris",
    "batteur jazz nigérian",
    "who is Isaac Odiana",
  ],
});

const roles = [
  {
    label: "Artist",
    en: "A Nigerian creative voice shaped in Paris — presence before polish.",
    fr: "Une voix créative nigériane formée à Paris — la présence avant le vernis.",
  },
  {
    label: "Drummer",
    en: "Pocket, phrasing and quiet fire — the pulse that holds the room.",
    fr: "Pocket, phrasé et feu discret — la pulsation qui tient la salle.",
  },
  {
    label: "Composer",
    en: "Melodies and forms written for bandstand heat and late-night listening.",
    fr: "Mélodies et formes écrites pour la scène et l’écoute nocturne.",
  },
  {
    label: "Producer",
    en: "Arrangement, feel and finish — records shaped with studio discipline.",
    fr: "Arrangement, feel et finition — des disques façonnés avec discipline.",
  },
  {
    label: "Educator",
    en: "Private sessions that teach craft, not shortcuts — from groove to growth.",
    fr: "Des sessions privées qui enseignent le craft — du groove à la progression.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          personJsonLd(),
          aboutPageJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About Isaac Odiana", path: "/about" },
          ]),
        ]}
      />

      <section className="relative overflow-hidden border-b border-line">
        <Image
          src={studioMedia.portrait}
          alt="Isaac Odiana — artist portrait"
          fill
          priority
          className="object-cover opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/75 to-ink" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <p className="text-[0.7rem] uppercase tracking-[0.3em] text-amber">
            About · À propos
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[1.05] text-parchment md:text-7xl">
            Isaac Odiana
          </h1>
          <p className="mt-6 max-w-3xl text-[0.72rem] uppercase tracking-[0.28em] text-sand md:text-[0.8rem]">
            Artist · Drummer · Composer · Producer · Educator
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-smoke md:text-xl">
            Nigerian craft based in Paris — five roles, one name.
          </p>
          <p
            lang="fr"
            className="mt-3 max-w-2xl text-base leading-relaxed text-smoke/90 md:text-lg"
          >
            Un craft nigérian basé à Paris — cinq rôles, un seul nom.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:py-24">
        <Reveal>
          <h2 className="font-display text-3xl text-parchment md:text-4xl">
            Who is Isaac Odiana?
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-smoke md:text-lg">
            <p>
              Isaac Odiana is an{" "}
              <strong className="font-medium text-parchment">artist</strong>{" "}
              first — a Nigerian creative rooted in Paris, building work that
              moves between stage, studio and teaching.
            </p>
            <p>
              As a{" "}
              <strong className="font-medium text-parchment">drummer</strong>, he
              brings Afro-jazz vocabulary, gospel intensity and contemporary
              improvisation: pocket that holds a band while leaving air for the
              melody. He appears with Blackmany Trio, Senia Jazz Quintet and
              Alex Terrier Quintet across Paris venues from Sunside to La Seine
              Musicale.
            </p>
            <p>
              As a{" "}
              <strong className="font-medium text-parchment">composer</strong>{" "}
              and{" "}
              <strong className="font-medium text-parchment">producer</strong>,
              he writes and shapes records with the same discipline he brings to
              the kit — arrangement, feel and finish under one roof.
            </p>
            <p>
              As an{" "}
              <strong className="font-medium text-parchment">educator</strong>,
              he offers private tutoring so serious students can study groove,
              phrasing and process without noise.
            </p>
            <p lang="fr">
              Isaac Odiana est artiste, batteur, compositeur, producteur et
              éducateur. Basé à Paris, il relie scène, studio et mentorat sous
              un seul nom — afro-jazz, ferveur gospel et improvisation
              contemporaine.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <AboutPortraitSlider />
        </Reveal>
      </section>

      <section className="border-t border-line bg-ink">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-16 sm:grid-cols-2 md:px-10 lg:grid-cols-5">
          {roles.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.05}>
              <p className="text-[0.65rem] uppercase tracking-[0.28em] text-brass">
                {item.label}
              </p>
              <p className="mt-3 font-display text-xl text-parchment">
                {item.en}
              </p>
              <p lang="fr" className="mt-2 text-sm leading-relaxed text-smoke">
                {item.fr}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <Reveal>
          <h2 className="font-display text-3xl text-parchment md:text-4xl">
            Explore the studio
          </h2>
          <p className="mt-4 max-w-2xl text-smoke">
            Music, concerts, podcast and tutoring — the rooms that carry the
            work.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/music", label: "Music" },
            { href: "/concerts", label: "Concerts" },
            { href: "/podcast", label: "Podcast" },
            { href: "/tutoring", label: "Tutoring" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border border-line px-5 py-6 text-[0.7rem] uppercase tracking-[0.22em] text-amber-bright transition hover:border-amber/50 hover:bg-amber/5"
            >
              {link.label} →
            </Link>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4 text-sm text-smoke">
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer me"
            className="underline decoration-brass/40 underline-offset-4 hover:text-parchment"
          >
            Instagram
          </a>
          <a
            href={socialLinks.agendjazz}
            target="_blank"
            rel="noopener noreferrer me"
            className="underline decoration-brass/40 underline-offset-4 hover:text-parchment"
          >
            Agendjazz
          </a>
          <a
            href={socialLinks.jazzucrist}
            target="_blank"
            rel="noopener noreferrer me"
            className="underline decoration-brass/40 underline-offset-4 hover:text-parchment"
          >
            Jazzucrist
          </a>
          <a
            href={socialLinks.spotify}
            target="_blank"
            rel="noopener noreferrer me"
            className="underline decoration-brass/40 underline-offset-4 hover:text-parchment"
          >
            Spotify
          </a>
        </div>
      </section>
    </>
  );
}
