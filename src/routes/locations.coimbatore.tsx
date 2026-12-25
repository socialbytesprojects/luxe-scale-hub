import { createFileRoute } from "@tanstack/react-router";
import salonCoimbatore from "@/assets/coimbatore-exterior.webp.asset.json";
import { SalonLocationPage } from "@/components/SalonLocationPage";

export const Route = createFileRoute("/locations/coimbatore")({
  head: () => ({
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