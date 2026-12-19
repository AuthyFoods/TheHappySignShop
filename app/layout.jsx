import { headers } from "next/headers";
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

// Build absolute URLs from the host the visitor actually used, so the share image works the same
// on both `www.` and the bare domain (no hard-coded domain to keep in sync). The host is
// validated before use so a forged Host header can't inject anything into the page.
async function siteOrigin() {
  const h = await headers();
  const host = (h.get("x-forwarded-host") || h.get("host") || "").split(",")[0].trim().toLowerCase();
  const valid = /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?(:\d{1,5})?$/.test(host);
  if (!valid) return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const local = /^(localhost|127\.0\.0\.1)(:|$)/.test(host);
  const proto = local ? "http" : "https";
  return `${proto}://${host}`;
}

export async function generateMetadata() {
  const origin = await siteOrigin();
  const title = `${SITE.name} | Custom Button Badges, Mouse Pads & Magnetic Badges`;
  return {
    metadataBase: new URL(origin),
    title,
    description: SITE.description,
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
  };
}

export const viewport = { themeColor: "#140833" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans antialiased"><Providers>{children}</Providers></body>
    </html>
  );
}
