import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import {
  concerts,
  pastConcerts,
  upcomingConcerts,
} from "@/lib/concerts";
import { studioMedia } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import {
  breadcrumbJsonLd,
  eventJsonLd,
  personJsonLd,
} from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Concerts | Isaac Odiana Live Jazz Dates in Paris & France",
  description:
    "Upcoming and recent Isaac Odiana concerts — Paris jazz clubs, La Seine Musicale, Blackmany Trio, Senia Quintet and more. Live drums in France.",
  path: "/concerts",
  image: studioMedia.jazzStage,
  keywords: [
    "Isaac Odiana concert",
    "Isaac Odiana live",
    "concert jazz Paris batterie",
    "Blackmany Trio concert",
    "jazz drummer gigs France",
  ],
});

function ConcertCard({
  concert,
}: {
  concert: (typeof concerts)[number];
}) {
  return (
    <article
      id={concert.id}
      className="border border-line bg-ink/40 p-6 transition hover:border-amber/35 md:p-8"
    >
      <p className="text-[0.65rem] uppercase tracking-[0.28em] text-brass">
        {concert.project}
      </p>
      <h3 className="mt-3 font-display text-2xl text-parchment md:text-3xl">
        {concert.name}
      </h3>
      <p lang="fr" className="mt-1 text-sm text-smoke">
        {concert.nameFr}
      </p>
      <dl className="mt-6 grid gap-3 text-sm text-smoke sm:grid-cols-2">
        <div>
          <dt className="text-[0.6rem] uppercase tracking-[0.22em] text-sand/70">
            Date
          </dt>
          <dd className="mt-1 text-parchment">
            {concert.startDate}
            {concert.time ? ` · ${concert.time}` : ""}
          </dd>
        </div>
        <div>
          <dt className="text-[0.6rem] uppercase tracking-[0.22em] text-sand/70">
            Venue
          </dt>
          <dd className="mt-1 text-parchment">
            {concert.venue}, {concert.city}
          </dd>
        </div>
      </dl>
      <p className="mt-5 text-sm leading-relaxed text-smoke">
        {concert.description}
      </p>
      <p lang="fr" className="mt-2 text-sm leading-relaxed text-smoke/80">
        {concert.descriptionFr}
      </p>
      {concert.ticketUrl ? (
        <a
          href={concert.ticketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex text-[0.65rem] uppercase tracking-[0.22em] text-amber-bright underline decoration-amber/30 underline-offset-4"
        >
          Tickets / Info →
        </a>
      ) : null}
    </article>
  );
}

export default function ConcertsPage() {
  const upcoming = upcomingConcerts();
  const past = pastConcerts();

  const eventSchemas = concerts.map((concert) =>
    eventJsonLd({
      name: concert.name,
      startDate: concert.time
        ? `${concert.startDate}T${concert.time}:00+01:00`
        : concert.startDate,
      locationName: concert.venue,
      locality: concert.city,
      country: concert.country,
      description: concert.description,
      url: concert.ticketUrl,
      image: studioMedia.jazzStage,
    }),
  );

  return (
    <>
      <JsonLd
        data={[
          personJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Concerts", path: "/concerts" },
          ]),
          ...eventSchemas,
        ]}
      />

      <section className="border-b border-line px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-[0.7rem] uppercase tracking-[0.3em] text-amber">
            Live · Sur scène
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl text-parchment md:text-7xl">
            Concerts
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-smoke">
            Live jazz dates featuring Isaac Odiana on drums — Paris clubs,
            festivals and residencies across France.
          </p>
          <p lang="fr" className="mt-3 max-w-2xl text-base text-smoke/90">
            Dates live avec Isaac Odiana à la batterie — clubs parisiens,
            festivals et résidences en France.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex text-[0.65rem] uppercase tracking-[0.22em] text-amber-bright"
          >
            About the artist →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <Reveal>
          <h2 className="font-display text-3xl text-parchment">Upcoming</h2>
        </Reveal>
        <div className="mt-8 grid gap-5">
          {upcoming.length ? (
            upcoming.map((concert) => (
              <ConcertCard key={concert.id} concert={concert} />
            ))
          ) : (
            <p className="text-smoke">New dates will appear here soon.</p>
          )}
        </div>
      </section>

      <section className="border-t border-line bg-ink/50">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <Reveal>
            <h2 className="font-display text-3xl text-parchment">
              Recent appearances
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {past.map((concert) => (
              <ConcertCard key={concert.id} concert={concert} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
