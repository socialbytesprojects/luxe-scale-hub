import schemaMatrix from "@/components/schema-matrix.json";
import { createFileRoute } from "@tanstack/react-router";
import content from "@/components/coimbatore-page-content.json";
import faqSchema from "@/components/coimbatore-faq-schema.json";
import { SALONS } from "@/lib/salons";
import { EditorialSalonPage } from "@/components/EditorialSalonPage";
const salon = SALONS.find((entry) => entry.to === "/locations/coimbatore")!;
export const Route = createFileRoute("/locations/coimbatore")({
  head: () => ({
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(schemaMatrix.pages["/locations/coimbatore"]),
      },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://jeanlouisdavid.in/" },
            {
              "@type": "ListItem",
              position: 2,
              name: "Coimbatore",
              item: "https://jeanlouisdavid.in/locations/coimbatore",
            },
          ],
          keywords: "best luxury salon in India, French salon in India",
          "@id": "https://jeanlouisdavid.in/locations/coimbatore#breadcrumb",
        }),
      },
    ],
    links: [{ rel: "canonical", href: "https://jeanlouisdavid.in/locations/coimbatore" }],
    meta: [
      { title: "Luxury Hair Salon in Coimbatore | Jean Louis David" },
      {
        name: "description",
        content:
          "Discover Jean Louis David in Coimbatore, Tamil Nadu. Experience premium salon services, professional haircuts, hair styling and hair treatments. Book your appointment today.",
      },
      { property: "og:title", content: "Luxury Hair Salon in Coimbatore | Jean Louis David" },
      {
        property: "og:description",
        content:
          "Discover Jean Louis David in Coimbatore, Tamil Nadu. Experience premium salon services, professional haircuts, hair styling and hair treatments. Book your appointment today.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Luxury Hair Salon in Coimbatore | Jean Louis David" },
      {
        name: "twitter:description",
        content:
          "Discover Jean Louis David in Coimbatore, Tamil Nadu. Experience premium salon services, professional haircuts, hair styling and hair treatments. Book your appointment today.",
      },
    ],
  }),
  component: CoimbatoreSalon,
});

function CoimbatoreSalon() {
  return (
    <EditorialSalonPage
      content={content}
      salon={salon}
      city="Coimbatore"
      region="Tamil Nadu"
      slug="coimbatore"
      address="Saibaba Colony, Coimbatore, Tamil Nadu"
      neighborhoods={[
        "Saibaba Colony",
        "R.S. Puram",
        "Race Course",
        "Gandhipuram",
        "Peelamedu",
        "Saravanampatti",
      ]}
      mapEmbedUrl="https://maps.google.com/maps?q=Saibaba+Colony+Coimbatore+Tamil+Nadu&hl=en&z=13&output=embed"
      mapNote="Neighborhood overview — this map shows the Saibaba Colony area, not an exact salon pin."
    />
  );
}
