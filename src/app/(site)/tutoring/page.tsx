import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { TutoringStudio } from "@/components/tutoring-studio";
import { studioMedia } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import {
  breadcrumbJsonLd,
  personJsonLd,
  serviceJsonLd,
} from "@/lib/structured-data";
import {
  getPublishedSessionsWithSlots,
  toSessionCards,
} from "@/lib/tutoring";

export const metadata = pageMetadata({
  title: "Tutoring | Jazz Drums & Private Coaching",
  description:
    "Book private tutoring with Isaac Odiana — jazz drums, vocals lab and beat arrangement online from Paris to the world.",
  path: "/tutoring",
  image: studioMedia.mentorship,
  keywords: [
    "Isaac Odiana tutoring",
    "jazz drums lessons Paris",
    "cours batterie jazz",
  ],
});

type PageProps = {
  searchParams: Promise<{ booked?: string; cancelled?: string }>;
};

export default async function TutoringPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const sessions = toSessionCards(await getPublishedSessionsWithSlots());

  return (
    <>
      <JsonLd
        data={[
          personJsonLd(),
          serviceJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Tutoring", path: "/tutoring" },
          ]),
        ]}
      />
      <PageHero page="tutoring" image={studioMedia.mentorship} />
      <TutoringStudio
        sessions={sessions}
        bookedId={params.booked}
        cancelled={params.cancelled === "1"}
      />
    </>
  );
}
