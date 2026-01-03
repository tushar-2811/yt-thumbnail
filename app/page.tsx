import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import HomeContent from "./components/HomeContent";
import Schema from "./components/Schema";
import { defaultLocale } from "@/i18n";
import { buildLocalizedAlternates, getSiteUrl } from "@/lib/seo";
import "./globals.css";

const SITE_URL = getSiteUrl();
const SITE_NAME = "YouTube Thumbnail Downloader";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: defaultLocale, namespace: "metadata" });
  const { canonical, languages } = buildLocalizedAlternates(defaultLocale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      template: `%s | ${SITE_NAME}`,
    },
    description: t("description"),
    keywords: t("keywords").split(",").map((k) => k.trim()),
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: SITE_NAME,
      title: t("ogTitle"),
      description: t("ogDescription"),
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: t("ogImageAlt"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("twitterTitle"),
      description: t("twitterDescription"),
      images: ["/og-image.png"],
      creator: "@youtubethumb",
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    category: "technology",
  };
}

export default async function RootPage() {
  const messages = (await import(`@/messages/${defaultLocale}.json`)).default;
  const isRtl = defaultLocale === "ar";

  return (
    <html lang={defaultLocale} dir={isRtl ? "rtl" : "ltr"}>
      <head>
        <Schema />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="antialiased">
        <NextIntlClientProvider locale={defaultLocale} messages={messages}>
          <HomeContent />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}