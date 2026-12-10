import type { Metadata } from "next";
import { brandMonogram, socialProfiles } from "@/lib/media";

/** Canonical production origin (apex + www normalized in next.config). */
export const SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ||
  "https://www.isaacodiana.com";

export const SITE_NAME = "Isaac Odiana";
export const SITE_NAME_LONG = "Isaac Odiana — Official Studio";

export const DEFAULT_DESCRIPTION =
  "Official website of Isaac Odiana — Nigerian jazz drummer based in Paris, France. Music, live jazz, Afro-jazz, gospel groove, books, podcasts, merch and private tutoring.";

export const DEFAULT_DESCRIPTION_FR =
  "Site officiel d’Isaac Odiana — batteur de jazz nigérian basé à Paris. Musique, jazz live, afro-jazz, groove gospel, livres, podcasts, merch et tutorat privé.";

/** Primary + supporting entities for Knowledge Graph / topical authority. */
export const PRIMARY_KEYWORDS = [
  "Isaac Odiana",
  "Isaac Odiana drums",
  "Isaac Odiana batterie",
  "Isaac Odiana jazz",
  "Nigerian jazz drummer Paris",
  "batteur jazz Paris",
  "Afro jazz drummer France",
  "Blackmany Trio drums",
  "jazz musician Nigeria France",
  "gospel jazz drums",
] as const;

export function absoluteUrl(path = "/") {
  try {
    return new URL(path, SITE_URL).toString();
  } catch {
    return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  }
}

export function languageAlternates(path: string) {
  const url = absoluteUrl(path);
  return {
    canonical: url,
    languages: {
      "x-default": url,
      en: url,
      fr: url,
    },
  } satisfies NonNullable<Metadata["alternates"]>;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  type?: "website" | "article" | "profile" | "music.song" | "music.album";
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  image = brandMonogram,
  keywords = [],
  type = "website",
  noIndex = false,
  publishedTime,
  modifiedTime,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image.startsWith("http") ? image : absoluteUrl(image);
  const fullTitle = title.includes("Isaac Odiana")
    ? title
    : `${title} · Isaac Odiana`;
  const keywordList = Array.from(
    new Set([...PRIMARY_KEYWORDS, ...keywords, title, "Isaac Odiana"]),
  );

  return {
    title,
    description,
    keywords: keywordList,
    authors: [{ name: "Isaac Odiana", url: SITE_URL }],
    creator: "Isaac Odiana",
    publisher: SITE_NAME_LONG,
    category: "Music",
    alternates: languageAlternates(path),
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: type === "profile" ? "profile" : type === "article" ? "article" : "website",
      locale: "en_US",
      alternateLocale: ["fr_FR"],
      url,
      title: fullTitle,
      description,
      siteName: SITE_NAME_LONG,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
      creator: "@isaac_odiana",
    },
    other: {
      "geo.region": "FR-IDF",
      "geo.placename": "Paris",
      "og:see_also": socialProfiles.join(","),
    },
  };
}

export const homeMetadata: Metadata = pageMetadata({
  title: "Isaac Odiana | Jazz Drummer Paris · Official Site",
  description: DEFAULT_DESCRIPTION,
  path: "/",
  keywords: [
    "official website",
    "site officiel Isaac Odiana",
    "jazz drummer Paris",
    "batteur nigérian France",
  ],
});
