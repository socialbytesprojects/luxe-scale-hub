import schemaMatrix from "@/components/schema-matrix.json";
import { createFileRoute } from "@tanstack/react-router";
import salonCoimbatore from "@/assets/coimbatore-exterior.webp.asset.json";
import { SalonLocationPage } from "@/components/SalonLocationPage";

export const Route = createFileRoute("/locations/coimbatore")({
  head: () => ({
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(schemaMatrix.pages["/locations/coimbatore"]) },
      { type: "application/ld+json", children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://jeanlouisdavid.in/"}, {"@type": "ListItem", "position": 2, "name": "Coimbatore", "item": "https://jeanlouisdavid.in/locations/coimbatore"}], "keywords": "best luxury salon in India, French salon in India", "@id": "https://jeanlouisdavid.in/locations/coimbatore#breadcrumb"}) },
    ],
    meta: [
      { title: "Luxury Hair Salon in Coimbatore | Jean Louis David" },
      { name: "description", content: "Discover Jean Louis David in Coimbatore, Tamil Nadu. Experience premium salon services, professional haircuts, hair styling and hair treatments. Book your appointment today." },
      { property: "og:title", content: "Luxury Hair Salon in Coimbatore | Jean Louis David" },
      { property: "og:description", content: "Discover Jean Louis David in Coimbatore, Tamil Nadu. Experience premium salon services, professional haircuts, hair styling and hair treatments. Book your appointment today." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Luxury Hair Salon in Coimbatore | Jean Louis David" },
      { name: "twitter:description", content: "Discover Jean Louis David in Coimbatore, Tamil Nadu. Experience premium salon services, professional haircuts, hair styling and hair treatments. Book your appointment today." },
    ],
  }),
  component: CoimbatoreSalon,
});

function CoimbatoreSalon() {
  return (
    <SalonLocationPage
      title="Coimbatore"
      region="Tamil Nadu"
      image={salonCoimbatore.url}
      imageAlt="Jean Louis David salon exterior in Coimbatore"
    />
  );
}