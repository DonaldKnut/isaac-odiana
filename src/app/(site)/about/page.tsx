import Image from "next/image";
import Link from "next/link";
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
  title: "About Isaac Odiana | Nigerian Jazz Drummer in Paris",
  description:
    "Biography of Isaac Odiana — Nigerian jazz drummer based in Paris, France. Afro-jazz, gospel groove, Blackmany Trio, Paris jazz clubs, music, books and tutoring.",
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

const highlights = [
  {
    label: "Identity",
    en: "Nigerian artist building a global jazz presence from Paris.",
    fr: "Artiste nigérian qui bâtit une présence jazz mondiale depuis Paris.",
  },
  {
    label: "Craft",
    en: "Drums at the centre — pocket, phrasing, gospel fire and quiet space.",
    fr: "La batterie au centre — pocket, phrasé, feu gospel et silence utile.",
  },
  {
    label: "Stage",
    en: "Blackmany Trio, Senia Jazz Quintet, Alex Terrier Quintet and Paris venues.",
    fr: "Blackmany Trio, Senia Jazz Quintet, Alex Terrier Quintet et scènes parisiennes.",
  },
  {
    label: "Studio",
    en: "Official home for music, books, podcast, merch and private tutoring.",
    fr: "Maison officielle pour musique, livres, podcast, merch et tutorat privé.",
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
          alt="Isaac Odiana — jazz drummer in France"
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
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-smoke md:text-xl">
            Nigerian jazz drummer based in Paris — official biography, artistic
            identity, and the work behind{" "}
            <span className="text-parchment">www.isaacodiana.com</span>.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-smoke/90 md:text-lg">
            Batteur de jazz nigérian basé à Paris — biographie officielle,
            identité artistique et œuvre autour d’Isaac Odiana.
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
              Isaac Odiana is a Nigerian jazz drummer living and performing in
              France. His playing bridges Afro-jazz vocabulary, gospel intensity
              and contemporary Paris-stage improvisation — the kind of pocket
              that holds a band while leaving air for the melody to speak.
            </p>
            <p>
              From club nights to festival residencies, Odiana appears with
              projects including{" "}
              <strong className="font-medium text-parchment">
                Blackmany Trio
              </strong>{" "}
              (with Daniel Andele and Félix Boucaud), Senia Jazz Quintet and
              Alex Terrier Quintet, with dates across Paris venues such as
              Sunside, Jass Club, Le Baiser Salé and La Seine Musicale.
            </p>
            <p>
              This website —{" "}
              <strong className="font-medium text-parchment">
                isaacodiana.com
              </strong>{" "}
              — is the canonical home for his music, announcements, books,
              podcast archive, merchandise and private tutoring. When people
              search for Isaac Odiana, Odiana drums, Nigerian jazz in Paris or
              related projects, this is the primary source.
            </p>
            <p lang="fr">
              Isaac Odiana est un batteur de jazz nigérian basé en France. Son
              jeu relie afro-jazz, ferveur gospel et improvisation contemporaine
              sur la scène parisienne. Ce site est la source officielle pour sa
              musique, ses concerts, ses livres, son podcast et son tutorat.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative min-h-[420px] overflow-hidden border border-line">
            <Image
              src={studioMedia.gallery[2] ?? studioMedia.drums}
              alt="Isaac Odiana — artist portrait"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 font-display text-2xl text-parchment">
              Jazz · Afro · Gospel · Paris
            </p>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-line bg-ink">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-16 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
          {highlights.map((item, index) => (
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
            Explore the official studio
          </h2>
          <p className="mt-4 max-w-2xl text-smoke">
            Jump into the rooms that define Isaac Odiana online — music first,
            then live dates, writing, and mentorship.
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
