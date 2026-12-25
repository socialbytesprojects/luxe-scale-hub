import schemaMatrix from "@/components/schema-matrix.json";
import { createFileRoute } from "@tanstack/react-router";
import salonThrissur from "@/assets/salon-thrissur.png.asset.json";
import { SalonLocationPage } from "@/components/SalonLocationPage";

export const Route = createFileRoute("/locations/thrissur")({
  head: () => ({
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(schemaMatrix.pages["/locations/thrissur"]) },
      { type: "application/ld+json", children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://jeanlouisdavid.in/"}, {"@type": "ListItem", "position": 2, "name": "Thrissur", "item": "https://jeanlouisdavid.in/locations/thrissur"}], "keywords": "best luxury salon in India, French salon in India", "@id": "https://jeanlouisdavid.in/locations/thrissur#breadcrumb"}) },
    ],
    meta: [
      { title: "Luxury Hair Salon in Thrissur, Kerala | Jean Louis David" },
      { name: "description", content: "Experience premium hair salon services at Jean Louis David, Thrissur. Discover professional haircuts, styling, hair colour and haircare treatments. Book an appointment today." },
      { property: "og:title", content: "Luxury Hair Salon in Thrissur, Kerala | Jean Louis David" },
      { property: "og:description", content: "Experience premium hair salon services at Jean Louis David, Thrissur. Discover professional haircuts, styling, hair colour and haircare treatments. Book an appointment today." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Luxury Hair Salon in Thrissur, Kerala | Jean Louis David" },
      { name: "twitter:description", content: "Experience premium hair salon services at Jean Louis David, Thrissur. Discover professional haircuts, styling, hair colour and haircare treatments. Book an appointment today." },
    ],
  }),
  component: ThrissurSalon,
});

function ThrissurSalon() {
  return (
    <SalonLocationPage
      title="Thrissur"
      region="Kerala"
      image={salonThrissur.url}
      imageAlt="Jean Louis David salon interior in Thrissur, Kerala"
      address={<>Jean Louis David Hair Salon,<br />Thrissur, Kerala</>}
      mapUrl="https://share.google/yDJ1NFEvE7AK9kA5P"
      mapEmbedUrl="https://maps.google.com/maps?q=Jean+Louis+David+Salon+Thrissur+Kerala&hl=en&z=16&output=embed"
    />
  );
}