import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import { SITE_CONFIG } from "@/content/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const siteUrl = SITE_CONFIG.primarySiteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.positioning}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.heroSupportingText,
  applicationName: SITE_CONFIG.brandName,
  authors: [{ name: SITE_CONFIG.founder.name }],
  creator: SITE_CONFIG.founder.name,
  publisher: SITE_CONFIG.brandName,
  icons: {
    icon: [{ url: SITE_CONFIG.iconPath, type: "image/png" }],
    apple: [{ url: SITE_CONFIG.iconPath }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.primaryHeadline}`,
    description: SITE_CONFIG.heroSupportingText,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.descriptor}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.primaryHeadline}`,
    description: SITE_CONFIG.heroSupportingText,
    images: [SITE_CONFIG.ogImage],
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#050f22",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    url: siteUrl,
    logo: `${siteUrl}${SITE_CONFIG.iconPath}`,
    description: SITE_CONFIG.heroSupportingText,
    slogan: SITE_CONFIG.slogan,
    areaServed: SITE_CONFIG.areaServed,
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.founder.name,
      url: SITE_CONFIG.portfolioSiteUrl,
    },
  };

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#0f1b2d]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[#1d5fff] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />

        {plausibleDomain ? (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.tagged-events.js"
            strategy="afterInteractive"
          />
        ) : null}

        {gaMeasurementId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaMeasurementId}', { anonymize_ip: true });`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
