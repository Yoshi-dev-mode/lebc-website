import type { Metadata } from "next";
import { Figtree, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ChristmasBanner } from "@/components/ChristmasBanner";
import { SnowTextFilterDefs } from "@/components/ChristmasDecorations";
import { EmeraldCursor } from "@/components/EmeraldCursor";
import { MotionProvider } from "@/components/MotionProvider";
import { CHURCH } from "@/data/church";
import { getSiteUrl } from "@/lib/site-url";
import { getSiteTheme } from "@/lib/theme";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${CHURCH.name} | Sundays 9:30 AM · Lemery, Batangas`,
    template: `%s | ${CHURCH.name}`,
  },
  icons: {
    icon: [{ url: "/images/lebc-logo.jpg?v=2", type: "image/jpeg" }],
    shortcut: "/images/lebc-logo.jpg?v=2",
    apple: "/images/lebc-logo.jpg?v=2",
  },
  description:
    "Welcome to Lemery Evangelical Bible Church (LEBC), led by Pastor Emmanuel C. Aranas. Join us every Sunday at 9:30 AM at Filipinismo St., Corner Mariño, Lemery, Batangas — or watch live with #pamilyanglebc.",
  openGraph: {
    title: `${CHURCH.name} — A Place to Belong`,
    description:
      "51 years of proclaiming Christ as Lord in Lemery, Batangas. Sunday Worship Service at 9:30 AM. Saved by Grace Through Faith in Christ Alone.",
    type: "website",
    locale: "en_PH",
    siteName: CHURCH.name,
    images: [
      {
        url: "/images/hero-congregation.jpg",
        width: 3507,
        height: 1195,
        alt: "Congregation gathered inside Lemery Evangelical Bible Church sanctuary",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CHURCH.name} | Sundays 9:30 AM`,
    description:
      "Join Pastor Emmanuel C. Aranas and #pamilyanglebc every Sunday at 9:30 AM in Lemery, Batangas.",
    images: ["/images/hero-congregation.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const theme = await getSiteTheme();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: CHURCH.name,
    alternateName: CHURCH.shortName,
    description: `${CHURCH.theme} ${CHURCH.graceStatement}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Filipinismo St., Corner Mariño",
      addressLocality: "Lemery",
      addressRegion: "Batangas",
      postalCode: "4208",
      addressCountry: "PH",
    },
    sameAs: [CHURCH.facebookUrl],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "09:30",
        closes: "12:00",
      },
    ],
  };

  return (
    <html
      lang="en"
      data-theme={theme !== "default" ? theme : undefined}
      className={`${figtree.variable} ${sourceSerif.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-silk text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          {theme === "christmas" && <SnowTextFilterDefs />}
          <ChristmasBanner theme={theme} />
          <SiteHeader theme={theme} />
          <main className="flex-1">{children}</main>
          <SiteFooter theme={theme} />
          <EmeraldCursor />
        </MotionProvider>
      </body>
    </html>
  );
}
