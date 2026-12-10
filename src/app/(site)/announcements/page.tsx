import { AnnouncementsArchive } from "@/components/announcements-archive";
import { PageHero } from "@/components/page-hero";
import {
  ensureCmsDefaults,
  getPublishedAnnouncements,
} from "@/lib/cms/content";

import { studioMedia } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Announcements | Drops, Mixtapes & Studio News",
  description:
    "Latest Isaac Odiana announcements — song drops, mixtapes, episodes and studio news from the official Paris jazz studio.",
  path: "/announcements",
  image: studioMedia.nightCity,
  keywords: ["Isaac Odiana news", "Isaac Odiana drop"],
});

export default async function AnnouncementsPage() {
  await ensureCmsDefaults();
  const content = await getPublishedAnnouncements();

  return (
    <>
      <PageHero page="announcements" />
      <AnnouncementsArchive content={content} />
    </>
  );
}
