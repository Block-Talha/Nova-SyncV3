import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { JsonLd } from "@/components/JsonLd";
import { IntroBootstrap } from "@/components/NovaSyncIntro";
import { organizationId, siteName, siteUrl } from "@/lib/seo";
import { businessEmail, businessPhone } from "@/lib/site-content";
import "./globals.css";

const googleAnalyticsId = "G-91GYL6RMV0";

// Google Search Console setup:
// 1) Add your token in .env as GOOGLE_SITE_VERIFICATION=your_token
// 2) Keep this fallback only until env is configured.
const googleSiteVerification =
  process.env.GOOGLE_SITE_VERIFICATION ?? "";

const siteGraph = [
  {
    "@type": "Organization",
    "@id": organizationId,
    name: siteName,
    url: siteUrl,
    logo: `${siteUrl}/android-chrome-512x512.png`,
    email: businessEmail,
    telephone: businessPhone,
  },
  {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteName,
    url: siteUrl,
    inLanguage: "en",
    publisher: { "@id": organizationId },
  },
];

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: "variable",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: "variable",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s | Nova Sync Services",
  },
  applicationName: siteName,
  category: "business",
  creator: siteName,
  publisher: siteName,
  referrer: "origin-when-cross-origin",
  authors: [{ name: siteName, url: siteUrl }],
  manifest: "/site.webmanifest",
  icons: {
    icon: { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  verification: {
    google: googleSiteVerification,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${plusJakartaSans.variable} ${manrope.variable}`}
    >
      <head>
        <IntroBootstrap />
      </head>
      <body className="min-h-screen bg-background font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${googleAnalyticsId}');`}
        </Script>
        <JsonLd data={{ "@graph": siteGraph }} />
        <div
          className="pointer-events-none fixed inset-0 z-0"
          aria-hidden="true"
        >
          <div className="absolute left-1/4 top-0 h-[800px] w-[800px] -translate-y-1/2 rounded-full bg-primary-fixed/5 blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-0 right-1/4 h-[600px] w-[600px] translate-y-1/2 rounded-full bg-primary-fixed/5 blur-[100px] mix-blend-screen" />
        </div>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
