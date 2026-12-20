import { SITE, PRODUCTS } from "@/lib/data";

// JSON-LD so search engines understand this is a local print business (name, address, phone, products).
// Review/rating markup is intentionally left out: Google ignores self-published reviews for local businesses.
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE.url}/#business` },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE.url}/#business`,
        name: SITE.name,
        url: `${SITE.url}/`,
        description: SITE.description,
        image: `${SITE.url}/og-image.jpg`,
        logo: `${SITE.url}/logo.png`,
        telephone: `+91${SITE.phone}`,
        email: SITE.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.addressParts.street,
          addressLocality: SITE.addressParts.city,
          addressRegion: SITE.addressParts.region,
          postalCode: SITE.addressParts.postalCode,
          addressCountry: SITE.addressParts.country,
        },
        areaServed: { "@type": "Country", name: "India" },
        sameAs: [SITE.instagram],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Custom printed merchandise",
          itemListElement: PRODUCTS.map((p) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Product", name: `Custom ${p.title}`, description: p.desc, image: `${SITE.url}${p.img}` },
          })),
        },
      },
    ],
  };
  // "<" is escaped so the JSON can never close the script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
