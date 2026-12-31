import schemaMatrix from "@/components/schema-matrix.json";
import { createFileRoute } from "@tanstack/react-router";
import content from "@/components/thrissur-page-content.json";
import { SALONS } from "@/lib/salons";
import { EditorialSalonPage } from "@/components/EditorialSalonPage";

const salon = SALONS.find((entry) => entry.to === "/locations/thrissur")!;
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://jeanlouisdavid.in/locations/thrissur#faq",
  mainEntity: content.faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export const Route = createFileRoute("/locations/thrissur")({
  head: () => ({
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      {
        type: "application/ld+json",
        children: JSON.stringify(schemaMatrix.pages["/locations/thrissur"]),
      },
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
              name: "Thrissur",
              item: "https://jeanlouisdavid.in/locations/thrissur",
            },
          ],
          keywords: "best luxury salon in India, French salon in India",
          "@id": "https://jeanlouisdavid.in/locations/thrissur#breadcrumb",
        }),
      },
    ],
    links: [{ rel: "canonical", href: "https://jeanlouisdavid.in/locations/thrissur" }],
    meta: [
      { title: "Luxury Hair Salon in Thrissur, Kerala | Jean Louis David" },
      {
        name: "description",
        content:
          "Experience premium hair salon services at Jean Louis David, Thrissur. Discover professional haircuts, styling, hair colour and haircare treatments. Book an appointment today.",
      },
      { property: "og:title", content: "Luxury Hair Salon in Thrissur, Kerala | Jean Louis David" },
      {
        property: "og:description",
        content:
          "Experience premium hair salon services at Jean Louis David, Thrissur. Discover professional haircuts, styling, hair colour and haircare treatments. Book an appointment today.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Luxury Hair Salon in Thrissur, Kerala | Jean Louis David",
      },
      {
        name: "twitter:description",
        content:
          "Experience premium hair salon services at Jean Louis David, Thrissur. Discover professional haircuts, styling, hair colour and haircare treatments. Book an appointment today.",
      },
    ],
  }),
  component: ThrissurSalon,
});

function ThrissurSalon() {
  return (
    <EditorialSalonPage
      content={content}
      salon={salon}
      city="Thrissur"
      region="Kerala"
      slug="thrissur"
      address="Near Aswini Junction / Patturaikkal Road, Thrissur, Kerala 680022"
      neighborhoods={[
        "Aswini Junction",
        "Patturaikkal",
        "Vasanth Nagar",
        "Swaraj Round",
        "Chembukkav",
        "West Fort",
        "Puzhakkal",
      ]}
      mapEmbedUrl="https://maps.google.com/maps?q=Jean+Louis+David+Salon+Thrissur+Kerala&hl=en&z=16&output=embed"
      mapNote="Map searches for Jean Louis David in Thrissur. Confirm the exact salon pin before travelling."
      mapUrl="https://share.google/yDJ1NFEvE7AK9kA5P"
    />
  );
}
