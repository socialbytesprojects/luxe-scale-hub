import schemaMatrix from "@/components/schema-matrix.json";
import { createFileRoute } from "@tanstack/react-router";
import interiorCafe from "@/assets/interior-cafe.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    scripts: [
      { type: "application/ld+json", children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://jeanlouisdavid.in/"}, {"@type": "ListItem", "position": 2, "name": "Contact", "item": "https://jeanlouisdavid.in/contact"}], "keywords": "best luxury salon in India, French salon in India", "@id": "https://jeanlouisdavid.in/contact#breadcrumb"}) },
    ],
    meta: [
      { title: "Book a Salon Appointment | Jean Louis David India" },
      { name: "description", content: "Book your salon appointment with Jean Louis David India. Contact our team to experience premium haircuts, styling, hair colour and professional salon treatments." },
      { property: "og:title", content: "Book a Salon Appointment | Jean Louis David India" },
      { property: "og:description", content: "Book your salon appointment with Jean Louis David India. Contact our team to experience premium haircuts, styling, hair colour and professional salon treatments." },
      { property: "og:url", content: "https://jeanlouisdavid.in/contact" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Book a Salon Appointment | Jean Louis David India" },
      { name: "twitter:description", content: "Book your salon appointment with Jean Louis David India. Contact our team to experience premium haircuts, styling, hair colour and professional salon treatments." },
    ],
    links: [
      { rel: "canonical", href: "https://jeanlouisdavid.in/contact" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <section className="relative bg-noir text-ivory pt-40 pb-24 md:pt-52 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src={interiorCafe} alt="" width={1200} height={1500} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-noir/70" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="eyebrow !text-champagne mb-6">— Reserve</p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl max-w-4xl leading-[1.02]">
            A chair, <em className="font-editorial italic text-champagne">held for you</em>.
          </h1>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div>
            <h2 className="font-display text-3xl md:text-4xl text-noir mb-10">Book an appointment</h2>
            <iframe
              title="Book an appointment with Jean Louis David"
              src="https://www.welns.io/product/booking/WFRCHN180477?bk_src=WI104"
              width="100%"
              height="900"
              frameBorder="0"
              className="h-[85vh] min-h-[720px] max-h-[1000px] w-full border border-champagne/40 bg-ivory shadow-sm"
              loading="lazy"
              allow="payment"
            />
          </div>
        </div>
      </section>
    </>
  );
}