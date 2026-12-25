import { createFileRoute } from "@tanstack/react-router";
import salonCoimbatore from "@/assets/coimbatore-exterior.webp.asset.json";
import { SalonLocationPage } from "@/components/SalonLocationPage";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "url": "https://jeanlouisdavid.in/locations/coimbatore",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How can I check services or franchise availability for JLD Coimbatore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visit https://jeanlouisdavid.in/services for salon services, https://jeanlouisdavid.in/franchise for partnership models, or contact JLD at +91 89517 20423 or info@jeanlouisdavid.in."
      }
    }
  ]
};

export const Route = createFileRoute("/locations/coimbatore")({
  head: () => ({
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema) }],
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