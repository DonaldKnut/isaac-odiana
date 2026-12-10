import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.95 },
  { path: "/music", changeFrequency: "weekly", priority: 0.95 },
  { path: "/concerts", changeFrequency: "weekly", priority: 0.9 },
  { path: "/podcast", changeFrequency: "weekly", priority: 0.8 },
  { path: "/books", changeFrequency: "weekly", priority: 0.75 },
  { path: "/shop", changeFrequency: "weekly", priority: 0.7 },
  { path: "/tutoring", changeFrequency: "monthly", priority: 0.75 },
  { path: "/announcements", changeFrequency: "daily", priority: 0.65 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    alternates: {
      languages: {
        en: absoluteUrl(route.path),
        fr: absoluteUrl(route.path),
      },
    },
  }));

  try {
    const { prisma } = await import("@/lib/prisma");
    const [products, episodes, events] = await Promise.all([
      prisma.product.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true, type: true },
      }),
      prisma.podcastEpisode.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.event.findMany({
        select: { id: true, updatedAt: true },
      }),
    ]);

    const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
      url: absoluteUrl(
        product.type === "MERCH"
          ? `/shop?product=${product.slug}`
          : `/books?product=${product.slug}`,
      ),
      lastModified: product.updatedAt,
      changeFrequency: "weekly",
      priority: 0.6,
    }));

    const episodeEntries: MetadataRoute.Sitemap = episodes.map((episode) => ({
      url: absoluteUrl(`/podcast#${episode.slug}`),
      lastModified: episode.updatedAt,
      changeFrequency: "monthly",
      priority: 0.55,
    }));

    const eventEntries: MetadataRoute.Sitemap = events.map((event) => ({
      url: absoluteUrl(`/concerts#${event.id}`),
      lastModified: event.updatedAt,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    return [
      ...staticEntries,
      ...productEntries,
      ...episodeEntries,
      ...eventEntries,
    ];
  } catch {
    return staticEntries;
  }
}
