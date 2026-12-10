import {
  MusicPageChrome,
} from "@/components/music-page-chrome";
import { MusicListeningRoom } from "@/components/music-listening-room";
import { MusicPortfolio } from "@/components/music-portfolio";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import {
  ensureCmsDefaults,
  getMusicPageContent,
  getMusicWorksContent,
} from "@/lib/cms/content";
import { studioMedia } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import {
  breadcrumbJsonLd,
  musicAlbumJsonLd,
  personJsonLd,
} from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Music | Jazz, Afro-Jazz & Drum Releases",
  description:
    "Isaac Odiana music — jazz drums, Afro-jazz, gospel groove, releases and gallery. Sample in Now Playing, then continue on Spotify, Apple Music or YouTube.",
  path: "/music",
  image: studioMedia.jazzStage,
  keywords: [
    "Isaac Odiana music",
    "Isaac Odiana songs",
    "Afro jazz drums",
    "jazz release Paris",
  ],
});

export default async function MusicPage() {
  await ensureCmsDefaults();
  const [works, musicPage] = await Promise.all([
    getMusicWorksContent(),
    getMusicPageContent(),
  ]);

  return (
    <>
      <JsonLd
        data={[
          personJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Music", path: "/music" },
          ]),
          ...works.map((work) =>
            musicAlbumJsonLd({
              id: work.id,
              title: work.title,
              description: work.description.en,
              image: work.image,
              year: work.year,
              kind: work.kind.en,
            }),
          ),
        ]}
      />
      <PageHero page="music" image={studioMedia.jazzStage} />

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <MusicPageChrome />
        <MusicPortfolio works={works} />
      </section>

      <MusicListeningRoom content={musicPage.listening} />
    </>
  );
}
