import faqSchema from "@/components/hsr-layout-faq-schema.json";
import schemaMatrix from "@/components/schema-matrix.json";
import { createFileRoute } from "@tanstack/react-router";
import hsrExterior from "@/assets/jld-hsr-exterior.png.asset.json";
import { SalonLocationPage } from "@/components/SalonLocationPage";

export const Route = createFileRoute("/locations/hsr-layout")({
  head: () => ({
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      { type: "application/ld+json", children: JSON.stringify(schemaMatrix.pages["/locations/hsr-layout"]) },
      { type: "application/ld+json", children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://jeanlouisdavid.in/"}, {"@type": "ListItem", "position": 2, "name": "HSR Layout, Bengaluru", "item": "https://jeanlouisdavid.in/locations/hsr-layout"}], "keywords": "best luxury salon in India, French salon in India", "@id": "https://jeanlouisdavid.in/locations/hsr-layout#breadcrumb"}) },
    ],
    meta: [
      { title: "Luxury Hair Salon in HSR Layout, Bengaluru | Jean Louis David" },
      { name: "description", content: "Visit Jean Louis David in HSR Layout, Bengaluru, for premium haircuts, hair colour, styling and professional hair treatments. Book your salon appointment today." },
      { property: "og:title", content: "Luxury Hair Salon in HSR Layout, Bengaluru | Jean Louis David" },
      { property: "og:description", content: "Visit Jean Louis David in HSR Layout, Bengaluru, for premium haircuts, hair colour, styling and professional hair treatments. Book your salon appointment today." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Luxury Hair Salon in HSR Layout, Bengaluru | Jean Louis David" },
      { name: "twitter:description", content: "Visit Jean Louis David in HSR Layout, Bengaluru, for premium haircuts, hair colour, styling and professional hair treatments. Book your salon appointment today." },
    ],
  }),
  component: HsrLayoutSalon,
});

function HsrLayoutSalon() {
  return (
    <SalonLocationPage
      title="HSR Layout"
      region="Bengaluru, Karnataka"
      image={hsrExterior.url}
      imageAlt="Jean Louis David salon exterior at HSR Layout, Bengaluru"
      address={<>Site No 2026, 1st Sector, 5th Cross,<br />27th Main Road, HSR Layout,<br />Bengaluru, Karnataka 560102</>}
      mapUrl="https://maps.google.com/maps?q=Jean+Louis+David+Hair+Salon+HSR+Layout&ll=12.9140875,77.6517165&hl=en&z=18"
      mapEmbedUrl="https://maps.google.com/maps?q=Jean+Louis+David+Hair+Salon+HSR+Layout&ll=12.9140875,77.6517165&hl=en&z=18&output=embed"
    />
  );
}