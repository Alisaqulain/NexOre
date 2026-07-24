import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";
import { SITE_CONFIG } from "@/lib/constants";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | Strategic Mineral Solutions`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "mineral trading",
    "rare earth minerals",
    "global trading",
    "NexOre",
    "London",
    "industrial materials",
    "strategic procurement",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  icons: {
    icon: SITE_CONFIG.logo,
    apple: SITE_CONFIG.logo,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    images: [
      {
        url: SITE_CONFIG.logo,
        width: SITE_CONFIG.logoWidth,
        height: SITE_CONFIG.logoHeight,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.logo],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: SITE_CONFIG.name,
              description: SITE_CONFIG.description,
              url: SITE_CONFIG.url,
              email: SITE_CONFIG.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: SITE_CONFIG.address.line1,
                addressLocality: SITE_CONFIG.address.line2,
                postalCode: "WC2B 6EX",
                addressCountry: "GB",
              },
              identifier: [
                { "@type": "PropertyValue", name: "Registration Number", value: SITE_CONFIG.registrationNo },
                { "@type": "PropertyValue", name: "CIN", value: SITE_CONFIG.cin },
              ],
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
