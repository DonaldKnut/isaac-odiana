import type { Metadata, Viewport } from "next";
import { Figtree, Sora } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { LocaleProvider } from "@/components/locale-provider";
import { PwaRegister } from "@/components/pwa-register";
import { ToastProvider } from "@/components/toast-provider";
import { getRequestLocale } from "@/lib/i18n/server";
import { brandMonogram, socialProfiles } from "@/lib/media";
import {
  DEFAULT_DESCRIPTION,
  homeMetadata,
  SITE_NAME_LONG,
  SITE_URL,
} from "@/lib/seo";
import {
  organizationJsonLd,
  personJsonLd,
  websiteJsonLd,
} from "@/lib/structured-data";
import "./globals.css";

const display = Sora({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
});

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  ...homeMetadata,
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Isaac Odiana | Jazz Drummer Paris · Official Site",
    template: "%s · Isaac Odiana",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME_LONG,
  manifest: "/manifest.webmanifest",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    ...homeMetadata.openGraph,
    type: "website",
    siteName: SITE_NAME_LONG,
    title: "Isaac Odiana | Jazz Drummer Paris · Official Site",
    description: DEFAULT_DESCRIPTION,
    images: [{ url: brandMonogram, alt: "Isaac Odiana" }],
  },
  twitter: {
    ...homeMetadata.twitter,
    card: "summary_large_image",
    title: "Isaac Odiana | Jazz Drummer Paris · Official Site",
    description: DEFAULT_DESCRIPTION,
    images: [brandMonogram],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Isaac Odiana",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: brandMonogram, type: "image/png" },
    ],
    apple: [{ url: brandMonogram }],
  },
  verification: {
    // Add Search Console / Bing codes when available:
    // google: "REPLACE_WITH_GOOGLE_SITE_VERIFICATION",
    // other: { "msvalidate.01": "REPLACE_WITH_BING_VERIFICATION" },
  },
  other: {
    "geo.region": "FR-IDF",
    "geo.placename": "Paris",
    "ai-content": "official-artist-site",
    "og:see_also": socialProfiles.join(","),
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getRequestLocale();

  return (
    <html
      lang={locale}
      className={`${display.variable} ${body.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-ink text-parchment">
        <link rel="me" href={socialProfiles[0]} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
        <JsonLd
          data={[personJsonLd(), organizationJsonLd(), websiteJsonLd()]}
        />
        <LocaleProvider initialLocale={locale}>
          <ToastProvider>
            {children}
            <PwaRegister />
          </ToastProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
