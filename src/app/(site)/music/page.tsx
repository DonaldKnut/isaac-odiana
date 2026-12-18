import { MusicHub } from "@/components/music-hub";
import { MusicListeningRoom } from "@/components/music-listening-room";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ensureCmsDefaults, getMusicPageContent } from "@/lib/cms/content";
import { studioMedia } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, personJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Music | Jazz, Afro-Jazz & Drum Releases",
  description:
    "Isaac Odiana music — Shakara Don End, Believe, Nardis and Never Alone. Stream on Spotify, Apple Music, Deezer, YouTube, Tidal and Amazon Music.",
  path: "/music",
  image: studioMedia.jazzStage,
  keywords: [
    "Isaac Odiana music",
    "Isaac Odiana songs",
    "Shakara Don End",
    "Isaac Odiana Nardis",
    "Isaac Odiana Believe",
    "Isaac Odiana Never Alone",
    "Afro jazz drums",
    "jazz release Paris",
  ],
});

export default async function MusicPage() {
  await ensureCmsDefaults();
  const musicPage = await getMusicPageContent();

  return (
    <>
      <JsonLd
        data={[
          personJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Music", path: "/music" },
          ]),
        ]}
      />
      <PageHero page="music" image={studioMedia.jazzStage} />

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <MusicHub />
      </section>

      <MusicListeningRoom content={musicPage.listening} />
    </>
  );
}
