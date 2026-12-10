import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  defaultAnnouncements,
  defaultHomepage,
  defaultMusicPage,
  defaultMusicWorks,
  defaultSiteSettings,
} from "@/lib/cms/defaults";
import type {
  AnnouncementsBundle,
  HomepageBundle,
  MusicPageContent,
  MusicWorkContent,
  SiteSettings,
} from "@/lib/cms/types";
import { mixtapeArt, studioMedia } from "@/lib/media";

export const CMS_KEYS = {
  homepage: "homepage",
  musicWorks: "music.works",
  musicPage: "music.page",
  settings: "site.settings",
  announcements: "announcements",
} as const;

function asObject<T>(value: unknown, fallback: T): T {
  if (!value || typeof value !== "object") return fallback;
  return value as T;
}

export async function getHomepageContent(): Promise<HomepageBundle> {
  const row = await prisma.siteContent.findUnique({
    where: { key: CMS_KEYS.homepage },
  });
  const value = asObject(row?.value, defaultHomepage);
  // Migrate older featured-array shape if present.
  if (Array.isArray((value as { featured?: unknown }).featured)) {
    return {
      ...defaultHomepage,
      ...value,
      featured: {
        ...defaultHomepage.featured,
        items: (value as unknown as { featured: HomepageBundle["featured"]["items"] })
          .featured,
      },
    };
  }
  return {
    ...defaultHomepage,
    ...value,
    featured: {
      ...defaultHomepage.featured,
      ...(value.featured || {}),
      items: (() => {
        const items = value.featured?.items?.length
          ? value.featured.items
          : defaultHomepage.featured.items;
        const hasOldBook = items.some((item) =>
          `${item.title?.en ?? ""}`.toLowerCase().includes("letters from the studio"),
        );
        return hasOldBook ? defaultHomepage.featured.items : items;
      })(),
    },
    hero: { ...defaultHomepage.hero, ...value.hero },
    about: {
      ...defaultHomepage.about,
      ...value.about,
      // Keep the current clear bio copy live even if CMS still holds an older draft.
      title: defaultHomepage.about.title,
      body: defaultHomepage.about.body,
      pillars: value.about?.pillars?.length
        ? value.about.pillars
        : defaultHomepage.about.pillars,
    },
    world: {
      ...defaultHomepage.world,
      ...value.world,
      rooms: value.world?.rooms?.length
        ? value.world.rooms
        : defaultHomepage.world.rooms,
    },
    studioFeed: {
      ...defaultHomepage.studioFeed,
      ...(value.studioFeed || {}),
      eyebrow: {
        ...defaultHomepage.studioFeed.eyebrow,
        ...(value.studioFeed?.eyebrow || {}),
      },
      title: {
        ...defaultHomepage.studioFeed.title,
        ...(value.studioFeed?.title || {}),
      },
      body: {
        ...defaultHomepage.studioFeed.body,
        ...(value.studioFeed?.body || {}),
      },
      // Always serve the current curated On-set reel list (CMS can still edit later).
      items: defaultHomepage.studioFeed.items,
    },
    faq: {
      ...defaultHomepage.faq,
      ...value.faq,
      items: value.faq?.items?.length
        ? value.faq.items
        : defaultHomepage.faq.items,
    },
  };
}

function normalizeMusicWork(work: MusicWorkContent): MusicWorkContent {
  const images =
    work.images?.filter(Boolean).length
      ? work.images.filter(Boolean)
      : work.image
        ? [work.image]
        : [];
  return {
    ...work,
    image: images[0] || work.image || "",
    images,
    sampleAudioUrl: work.sampleAudioUrl || "",
    platformLinks: (work.platformLinks || []).filter(
      (link) => link.label.trim() || link.url.trim(),
    ),
    tracks: (work.tracks || []).filter((track) => track.title.trim()),
  };
}

export async function getMusicWorksContent(): Promise<MusicWorkContent[]> {
  const row = await prisma.siteContent.findUnique({
    where: { key: CMS_KEYS.musicWorks },
  });
  const value = row?.value;
  const works = Array.isArray(value)
    ? (value as MusicWorkContent[])
    : defaultMusicWorks;
  return works.map((work) => {
    const fallback = defaultMusicWorks.find((item) => item.id === work.id);
    const hasGallery = Array.isArray(work.images) && work.images.length > 0;
    return normalizeMusicWork({
      ...work,
      images: hasGallery
        ? work.images
        : fallback?.images?.length
          ? fallback.images
          : work.images,
      sampleAudioUrl: work.sampleAudioUrl || fallback?.sampleAudioUrl || "",
      platformLinks:
        work.platformLinks?.some((link) => link.url.trim())
          ? work.platformLinks
          : fallback?.platformLinks || work.platformLinks,
      tracks:
        work.tracks?.some((track) => track.sampleAudioUrl?.trim())
          ? work.tracks
          : fallback?.tracks || work.tracks,
    });
  });
}

export async function saveMusicWorksContent(value: MusicWorkContent[]) {
  const normalized = value.map(normalizeMusicWork);
  await prisma.siteContent.upsert({
    where: { key: CMS_KEYS.musicWorks },
    create: {
      key: CMS_KEYS.musicWorks,
      value: normalized as unknown as Prisma.InputJsonValue,
    },
    update: {
      value: normalized as unknown as Prisma.InputJsonValue,
    },
  });
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const row = await prisma.siteContent.findUnique({
    where: { key: CMS_KEYS.settings },
  });
  return asObject(row?.value, defaultSiteSettings);
}

export async function getMusicPageContent(): Promise<MusicPageContent> {
  const row = await prisma.siteContent.findUnique({
    where: { key: CMS_KEYS.musicPage },
  });
  const value = asObject(row?.value, defaultMusicPage);
  return {
    listening: {
      ...defaultMusicPage.listening,
      ...(value.listening || {}),
      images: value.listening?.images?.length
        ? value.listening.images
        : defaultMusicPage.listening.images,
      eyebrow: {
        ...defaultMusicPage.listening.eyebrow,
        ...(value.listening?.eyebrow || {}),
      },
      title: {
        ...defaultMusicPage.listening.title,
        ...(value.listening?.title || {}),
      },
    },
  };
}

export async function saveHomepageContent(value: HomepageBundle) {
  const json = value as unknown as Prisma.InputJsonValue;
  await prisma.siteContent.upsert({
    where: { key: CMS_KEYS.homepage },
    update: { value: json },
    create: { key: CMS_KEYS.homepage, value: json },
  });
}

export async function saveSiteSettings(value: SiteSettings) {
  const json = value as unknown as Prisma.InputJsonValue;
  await prisma.siteContent.upsert({
    where: { key: CMS_KEYS.settings },
    update: { value: json },
    create: { key: CMS_KEYS.settings, value: json },
  });
}

export async function saveMusicPageContent(value: MusicPageContent) {
  const json = value as unknown as Prisma.InputJsonValue;
  await prisma.siteContent.upsert({
    where: { key: CMS_KEYS.musicPage },
    update: { value: json },
    create: { key: CMS_KEYS.musicPage, value: json },
  });
}

export async function getAnnouncementsContent(): Promise<AnnouncementsBundle> {
  const row = await prisma.siteContent.findUnique({
    where: { key: CMS_KEYS.announcements },
  });
  const value = asObject(row?.value, defaultAnnouncements);
  const fallbackMixtape = defaultAnnouncements.items.find(
    (item) => item.kind === "mixtape",
  );
  const fallbackByKind: Record<string, string> = {
    mixtape: mixtapeArt.front,
    episode: studioMedia.mic,
    drop: studioMedia.portrait,
    song: studioMedia.jazzStage,
    general: studioMedia.studio,
  };
  const items = (value.items?.length ? value.items : defaultAnnouncements.items).map(
    (item) => {
      const title = `${item.title?.en ?? ""} ${item.title?.fr ?? ""}`.toUpperCase();
      const imageBroken =
        !item.image ||
        !item.image.startsWith("http") ||
        item.image.includes("unsplash.com") ||
        item.image.includes("example.com");

      if (item.kind === "mixtape") {
        if (title.includes("SHAKARA") || title.includes("FOREVER")) {
          return {
            ...item,
            ...(fallbackMixtape ?? {}),
            id: item.id,
            published: item.published,
            pinned: item.pinned ?? true,
            publishedAt: item.publishedAt,
            image: mixtapeArt.front,
          };
        }
        if (
          imageBroken ||
          item.image.includes("REBORN") ||
          item.image.includes("reborn") ||
          item.image.includes("dajpllbyu")
        ) {
          return { ...item, image: mixtapeArt.front };
        }
        return item;
      }

      if (imageBroken || title.includes("LETTERS")) {
        return {
          ...item,
          image: fallbackByKind[item.kind] ?? studioMedia.portrait,
        };
      }
      return item;
    },
  );
  return {
    ...defaultAnnouncements,
    ...value,
    eyebrow: {
      ...defaultAnnouncements.eyebrow,
      ...(value.eyebrow || {}),
    },
    title: {
      ...defaultAnnouncements.title,
      ...(value.title || {}),
    },
    body: {
      ...defaultAnnouncements.body,
      ...(value.body || {}),
    },
    items,
  };
}

export async function saveAnnouncementsContent(value: AnnouncementsBundle) {
  const json = value as unknown as Prisma.InputJsonValue;
  await prisma.siteContent.upsert({
    where: { key: CMS_KEYS.announcements },
    update: { value: json },
    create: { key: CMS_KEYS.announcements, value: json },
  });
}

export async function getPublishedAnnouncements() {
  const content = await getAnnouncementsContent();
  return {
    ...content,
    items: content.items
      .filter((item) => item.published)
      .sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return (
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
      }),
  };
}

export async function ensureCmsDefaults() {
  await Promise.all([
    prisma.siteContent.upsert({
      where: { key: CMS_KEYS.homepage },
      update: {},
      create: {
        key: CMS_KEYS.homepage,
        value: defaultHomepage as unknown as Prisma.InputJsonValue,
      },
    }),
    prisma.siteContent.upsert({
      where: { key: CMS_KEYS.musicWorks },
      update: {},
      create: {
        key: CMS_KEYS.musicWorks,
        value: defaultMusicWorks as unknown as Prisma.InputJsonValue,
      },
    }),
    prisma.siteContent.upsert({
      where: { key: CMS_KEYS.musicPage },
      update: {},
      create: {
        key: CMS_KEYS.musicPage,
        value: defaultMusicPage as unknown as Prisma.InputJsonValue,
      },
    }),
    prisma.siteContent.upsert({
      where: { key: CMS_KEYS.settings },
      update: {},
      create: {
        key: CMS_KEYS.settings,
        value: defaultSiteSettings as unknown as Prisma.InputJsonValue,
      },
    }),
    prisma.siteContent.upsert({
      where: { key: CMS_KEYS.announcements },
      update: {},
      create: {
        key: CMS_KEYS.announcements,
        value: defaultAnnouncements as unknown as Prisma.InputJsonValue,
      },
    }),
  ]);
}
