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
    "Isaac Odiana is a touring drummer, composer, arranger, producer and educator based in Paris — from Lagos training to stages across more than 10 countries.",
  path: "/about",
  image: studioMedia.portrait,
  type: "profile",
  keywords: [
    "Isaac Odiana biography",
    "biographie Isaac Odiana",
    "Nigerian drummer Paris",
    "batteur jazz nigérian",
    "who is Isaac Odiana",
    "Forever Is Now",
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
            A touring musician based in Paris — drums, writing, production and
            teaching under one name.
          </p>
          <p
            lang="fr"
            className="mt-3 max-w-2xl text-base leading-relaxed text-smoke/90 md:text-lg"
          >
            Un musicien en tournée basé à Paris — batterie, écriture, production
            et enseignement sous un seul nom.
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
              Isaac Odiana is a{" "}
              <strong className="font-medium text-parchment">
                touring drummer, composer, arranger, producer and educator
              </strong>
              . He lives and works in Paris.
            </p>
            <p>
              His work has been recognized with residencies and fellowships —
              including a recent{" "}
              <strong className="font-medium text-parchment">
                Debut TFS Jazz radio session with Blackmany Trio
              </strong>
              .
            </p>
            <p>
              He grew up playing percussion with friends in his hometown. As a
              teenager he chose the drums, found a natural feel for rhythm, and
              decided to make music his life.
            </p>
            <p>
              After school he trained at{" "}
              <strong className="font-medium text-parchment">
                Peter King Music College
              </strong>{" "}
              in Lagos, Nigeria — founded in 1982 and named after the Nigerian
              jazz saxophonist Peter King. He graduated top of his class, then
              moved to Paris to study at the{" "}
              <strong className="font-medium text-parchment">
                American School of Modern Music (ASMM)
              </strong>
              , where he earned his diploma.
            </p>
            <p>
              In every setting, Isaac expands the rhythm while supporting the
              musicians around him. He has performed and recorded with{" "}
              <strong className="font-medium text-parchment">
                Blackmany, Senia Jazz Quintet, Alino Yes Papa, Kali Kamga, Joe
                Legacy, Zosu Brothers and OYE-IWU
              </strong>
              .
            </p>
            <p>
              With five years as a professional and performances in more than 10
              countries, he is just getting started. Next up: his debut project{" "}
              <strong className="font-medium text-parchment">
                Forever Is Now
              </strong>
              , the drum solo{" "}
              <strong className="font-medium text-parchment">“Peace”</strong>,
              and new percussion work for audiences worldwide.
            </p>
            <p lang="fr">
              Isaac Odiana est batteur en tournée, compositeur, arrangeur,
              producteur et éducateur, basé à Paris. Formé au Peter King Music
              College (Lagos) puis diplômé de l’American School of Modern Music,
              il a joué et enregistré avec Blackmany, Senia Jazz Quintet et
              d’autres formations — et prépare Forever Is Now.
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
              <p className="mt-3 font-sans text-lg font-medium leading-snug text-parchment">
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
