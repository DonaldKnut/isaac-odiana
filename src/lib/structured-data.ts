import { brandMonogram, socialProfiles, studioMedia } from "@/lib/media";
import {
  absoluteUrl,
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_NAME_LONG,
  SITE_URL,
} from "@/lib/seo";

type JsonLd = Record<string, unknown>;

export function personJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": ["Person", "MusicGroup", "PerformingGroup"],
    "@id": `${SITE_URL}/#person`,
    name: "Isaac Odiana",
    alternateName: [
      "Isaac Odiana Drums",
      "Isaac Odiana Batterie",
      "Odiana",
    ],
    url: SITE_URL,
    image: studioMedia.portrait,
    logo: brandMonogram,
    description: DEFAULT_DESCRIPTION,
    jobTitle: "Jazz Drummer",
    nationality: {
      "@type": "Country",
      name: "Nigeria",
    },
    homeLocation: {
      "@type": "Place",
      name: "Paris, France",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Paris",
        addressCountry: "FR",
      },
    },
    knowsAbout: [
      "Jazz drums",
      "Afro-jazz",
      "Gospel jazz",
      "Contemporary jazz",
      "Beat architecture",
      "Music tutoring",
      "Nigerian music",
      "Paris jazz scene",
    ],
    genre: ["Jazz", "Afro-Jazz", "Gospel", "Neo-Soul", "Contemporary Jazz"],
    memberOf: [
      {
        "@type": "MusicGroup",
        name: "Blackmany Trio",
        description:
          "Paris jazz trio with Daniel Andele (piano) and Félix Boucaud (bass).",
      },
    ],
    sameAs: [...socialProfiles],
    brand: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME_LONG,
    legalName: "Isaac Odiana Studio",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: brandMonogram,
    },
    image: studioMedia.portrait,
    description: DEFAULT_DESCRIPTION,
    founder: { "@id": `${SITE_URL}/#person` },
    foundingLocation: {
      "@type": "Place",
      name: "Paris, France",
    },
    areaServed: ["FR", "NG", "EU", "Worldwide"],
    sameAs: [...socialProfiles],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        availableLanguage: ["English", "French"],
        url: absoluteUrl("/tutoring"),
      },
    ],
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: [
      "Isaac Odiana Official",
      "Isaac Odiana Studio",
      "isaacodiana.com",
    ],
    description: DEFAULT_DESCRIPTION,
    inLanguage: ["en", "fr"],
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@id": `${SITE_URL}/#person` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/music?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(
  items: Array<{ question: string; answer: string }>,
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function musicAlbumJsonLd(work: {
  id: string;
  title: string;
  description: string;
  image: string;
  year: string;
  kind: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    "@id": absoluteUrl(`/music#${work.id}`),
    name: work.title,
    description: work.description,
    image: work.image,
    datePublished: work.year,
    albumReleaseType: work.kind,
    byArtist: { "@id": `${SITE_URL}/#person` },
    url: absoluteUrl(`/music#${work.id}`),
    inLanguage: ["en", "fr"],
  };
}

export function eventJsonLd(event: {
  name: string;
  startDate: string;
  endDate?: string;
  locationName: string;
  locality: string;
  country?: string;
  description?: string;
  url?: string;
  image?: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: event.name,
    startDate: event.startDate,
    ...(event.endDate ? { endDate: event.endDate } : {}),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: event.locationName,
      address: {
        "@type": "PostalAddress",
        addressLocality: event.locality,
        addressCountry: event.country ?? "FR",
      },
    },
    performer: { "@id": `${SITE_URL}/#person` },
    organizer: { "@id": `${SITE_URL}/#organization` },
    description: event.description,
    url: event.url ?? absoluteUrl("/concerts"),
    image: event.image ?? studioMedia.jazzStage,
    inLanguage: ["fr", "en"],
  };
}

export function aboutPageJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": absoluteUrl("/about"),
    url: absoluteUrl("/about"),
    name: "About Isaac Odiana",
    description: DEFAULT_DESCRIPTION,
    mainEntity: { "@id": `${SITE_URL}/#person` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    inLanguage: ["en", "fr"],
  };
}

export function serviceJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Jazz & drums tutoring with Isaac Odiana",
    serviceType: "Music education",
    provider: { "@id": `${SITE_URL}/#person` },
    areaServed: "Worldwide",
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: absoluteUrl("/tutoring"),
    },
    description:
      "Private online tutoring in jazz drums, vocals lab and beat arrangement with Isaac Odiana.",
  };
}
