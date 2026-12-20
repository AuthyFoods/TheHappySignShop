import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/data";
import Providers from "@/components/Providers";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  style: ["normal", "italic"],
});

const OG_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: `${SITE.name} - ${SITE.tagline}` };

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.seoTitle,
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "custom button badges",
    "custom mouse pads",
    "magnetic badges",
    "logo magnets",
    "bulk badge printing",
    "custom badges Bengaluru",
    "personalised mouse pad",
    "corporate gifting Bengaluru",
    "The Happy Signshop",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    siteName: SITE.name,
    type: "website",
    locale: "en_IN",
    url: "/",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    images: [OG_IMAGE.url],
  },
  // Optional: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION (public token from Search Console) to verify ownership.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport = { themeColor: "#140833" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={jakarta.variable}>
      <body className="font-sans antialiased"><Providers>{children}</Providers></body>
    </html>
  );
}
