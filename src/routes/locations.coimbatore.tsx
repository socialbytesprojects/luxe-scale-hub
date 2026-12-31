import schemaMatrix from "@/components/schema-matrix.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SalonLocationPage } from "@/components/SalonLocationPage";
import content from "@/components/coimbatore-page-content.json";
import { SALONS } from "@/lib/salons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowUpRight, Scissors, Sparkles, MapPin, Layers } from "lucide-react";

const salon = SALONS.find((entry) => entry.to === "/locations/coimbatore")!;
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://jeanlouisdavid.in/locations/coimbatore#faq",
  mainEntity: content.faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};
const photos = [
  "/lookbook/coupes-femme/coupes-femme-001.jpg",
  "/lookbook/contrast-sunlight/contrast-sunlight-001.jpg",
  "/lookbook/curly/curly-001.jpg",
  "/lookbook/gloss/gloss-002.jpg",
];
const factIcons = [Layers, Scissors, Sparkles, MapPin];

function BookingLink({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/contact"
      className={`coimbatore-button ${light ? "coimbatore-button-light" : "coimbatore-button-dark"}`}
    >
      Book an Appointment <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
    </Link>
  );
}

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
    <SalonLocationPage
      title="Coimbatore"
      region="Tamil Nadu"
      image={salon.src}
      imageAlt={salon.alt}
    >
      <div className="coimbatore-page">
        <section
          className="coimbatore-hero relative isolate bg-noir text-ivory overflow-hidden"
          aria-labelledby="coimbatore-title"
          data-testid="coimbatore-section-1"
        >
          <img
            src={salon.src}
            alt={salon.alt}
            width={1600}
            height={1067}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div className="coimbatore-hero-shade absolute inset-0 -z-10" />
          <div className="coimbatore-container relative pt-44 pb-20 md:pt-56 md:pb-28">
            <p className="coimbatore-kicker text-ivory/90 mb-8">{content.eyebrow}</p>
            <h1
              id="coimbatore-title"
              className="max-w-[900px] font-display text-4xl md:text-7xl leading-[1.04]"
            >
              Jean Louis David Coimbatore{" "}
              <span className="block mt-3 font-editorial italic text-3xl md:text-6xl">
                — French Salon in Coimbatore
              </span>
            </h1>
            <p className="max-w-[670px] mt-8 text-base md:text-lg leading-relaxed text-ivory/95">
              {content.intro}
            </p>
            <div className="flex flex-wrap gap-4 mt-10">
              <BookingLink light />
              <Link to="/lookbook" className="coimbatore-button coimbatore-button-outline">
                Explore Lookbook <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </div>
            <div className="mt-16 flex items-center gap-5 text-xs uppercase tracking-[0.24em] text-ivory/85">
              <span className="h-px w-12 bg-ivory/65" />
              French craft. Local care.
            </div>
          </div>
        </section>

        <section
          className="bg-ivory border-b border-noir/15"
          aria-label="Coimbatore salon at a glance"
          data-testid="coimbatore-section-2"
        >
          <div className="coimbatore-container grid sm:grid-cols-2 xl:grid-cols-4 py-10 gap-8 xl:gap-0">
            {content.facts.map((fact, index) => {
              const Icon = factIcons[index] ?? Layers;
              return (
                <div
                  key={fact.title}
                  className="xl:px-6 xl:border-r xl:border-noir/15 xl:last:border-0 xl:first:pl-0"
                >
                  <Icon aria-hidden="true" strokeWidth={1.2} className="size-7 text-brown mb-4" />
                  <h2 className="font-sans text-xs font-medium uppercase tracking-[0.16em] mb-3">
                    {fact.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-brown">{fact.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section
          className="coimbatore-section bg-ivory"
          data-testid="coimbatore-section-3"
          aria-labelledby="signature-title"
        >
          <div className="coimbatore-container">
            <div className="md:flex justify-between items-end gap-8 mb-10">
              <div>
                <p className="coimbatore-kicker text-brown mb-4">01 / The craft</p>
                <h2 id="signature-title" className="coimbatore-heading">
                  Signature Services
                  <br />
                  <em>& Starting Tiers</em>
                </h2>
              </div>
              <Link to="/services" className="coimbatore-text-link mt-6">
                Explore the service menu <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 items-start">
              {content.services.map((service, index) => (
                <article
                  key={service.title}
                  className={`group border border-noir/15 bg-background ${index % 2 ? "xl:mt-12" : ""}`}
                >
                  <div className="overflow-hidden aspect-[3/4]">
                    <img
                      src={photos[index]}
                      alt={`Jean Louis David editorial look — ${service.title}`}
                      width={600}
                      height={800}
                      loading="lazy"
                      className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="coimbatore-kicker text-brown mb-3">0{index + 1}</p>
                    <h3 className="text-2xl mb-4">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-brown">{service.description}</p>
                    <p className="mt-5 pt-4 border-t border-noir/15 text-xs leading-relaxed text-brown">
                      <span className="block font-medium text-noir mb-2">Tier notes</span>
                      {service.pricing}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="bg-beige"
          data-testid="coimbatore-section-4"
          aria-labelledby="philosophy-title"
        >
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[440px] lg:min-h-[740px]">
              <img
                src="/lookbook/coupes-femme/coupes-femme-003.jpg"
                alt="French editorial haircut with natural movement"
                width={900}
                height={1100}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="p-7 md:p-14 lg:py-20 flex flex-col justify-center">
              <p className="coimbatore-kicker text-brown mb-5">02 / La philosophie française</p>
              <h2 id="philosophy-title" className="coimbatore-heading">
                Why Choose a<br />
                <em>French Salon in Coimbatore</em>
              </h2>
              <p className="mt-8 text-base leading-[1.9] text-brown">{content.philosophy}</p>
              <div className="mt-10 border-t border-noir/20 pt-5 font-editorial italic text-2xl">
                Structure. Restraint. Longevity.
              </div>
            </div>
          </div>
        </section>

        <section
          className="coimbatore-section bg-ivory"
          data-testid="coimbatore-section-5"
          aria-labelledby="benefits-title"
        >
          <div className="coimbatore-container grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20">
            <div>
              <p className="coimbatore-kicker text-brown mb-5">03 / Beyond the chair</p>
              <h2 id="benefits-title" className="coimbatore-heading">
                Benefits of Choosing
                <br />
                <em>a French Salon</em>
              </h2>
              <p className="mt-7 text-base text-brown leading-relaxed">{content.benefitsIntro}</p>
            </div>
            <ol className="space-y-0">
              {content.benefits.map((benefit, index) => (
                <li
                  key={benefit.title}
                  className="grid grid-cols-[50px_1fr] md:grid-cols-[65px_1fr] gap-4 py-7 border-t border-noir/20"
                >
                  <span aria-hidden="true" className="font-editorial italic text-4xl text-brown/70">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl mb-3">{benefit.title}</h3>
                    <p className="text-sm leading-relaxed text-brown">{benefit.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="coimbatore-section bg-noir text-ivory"
          data-testid="coimbatore-section-6"
          aria-labelledby="stylists-title"
        >
          <div className="coimbatore-container">
            <p className="coimbatore-kicker text-ivory/85 mb-5">04 / A considered consultation</p>
            <h2 id="stylists-title" className="coimbatore-heading max-w-[850px]">
              {content.stylistsTitle}
            </h2>
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 mt-12 items-center">
              <figure>
                <img
                  src="/lookbook/hommes/hommes-002.jpg"
                  alt="Jean Louis David men's editorial grooming inspiration"
                  width={700}
                  height={850}
                  loading="lazy"
                  className="aspect-[4/5] object-cover w-full"
                />
                <figcaption className="text-xs text-ivory/75 tracking-wide mt-3">
                  Jean Louis David lookbook / Grooming inspiration
                </figcaption>
              </figure>
              <div>
                <p className="text-xl font-editorial leading-relaxed mb-8">
                  {content.stylistsIntro}
                </p>
                {content.consultation.map((item) => (
                  <div key={item.title} className="border-t border-ivory/25 py-6">
                    <h3 className="text-2xl mb-3">{item.title}</h3>
                    <p className="text-sm text-ivory/85 leading-relaxed">{item.body}</p>
                  </div>
                ))}
                <div className="mt-6">
                  <BookingLink light />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="coimbatore-section bg-ivory"
          data-testid="coimbatore-section-7"
          aria-labelledby="clients-title"
        >
          <div className="coimbatore-container">
            <div className="flex justify-between border-b border-noir/20 pb-4 mb-10 coimbatore-kicker text-brown">
              <span>05 / The Coimbatore edit</span>
              <span>Jean Louis David</span>
            </div>
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
              <div>
                <h2 id="clients-title" className="coimbatore-heading">
                  Why Clients
                  <br />
                  <em>Choose Us</em>
                </h2>
                <p className="font-editorial text-3xl md:text-4xl leading-tight my-8 text-brown">
                  Parisian silhouette discipline.
                  <br />
                  Everyday wearability.
                </p>
                <p className="text-base leading-relaxed text-brown">{content.story}</p>
              </div>
              <div className="relative pb-8 pr-6 md:pr-10">
                <img
                  src="/lookbook/contrast-sunlight/contrast-sunlight-003.jpg"
                  alt="Jean Louis David dimensional colour editorial look"
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute bottom-0 right-0 bg-beige px-6 py-5 font-editorial text-2xl italic">
                  French craft, tailored to you.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="coimbatore-section bg-beige"
          data-testid="coimbatore-section-8"
          aria-labelledby="pricing-title"
        >
          <div className="coimbatore-container">
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              <div>
                <p className="coimbatore-kicker text-brown mb-5">06 / Understanding luxury</p>
                <h2 id="pricing-title" className="coimbatore-heading">
                  Pricing & “Most Expensive
                  <br />
                  <em>Salon in Coimbatore” Context</em>
                </h2>
              </div>
              <p className="text-base text-brown leading-relaxed lg:pt-10">
                {content.pricingIntro}
              </p>
            </div>
            <ol className="border-t border-noir/20">
              {content.tiers.map((tier, index) => (
                <li
                  key={tier.title}
                  className={`grid md:grid-cols-[55px_1fr_1.15fr] gap-4 md:gap-7 py-7 px-5 md:px-7 border-b border-noir/20 ${index === 2 ? "bg-noir text-ivory" : ""}`}
                >
                  <span className="font-editorial text-3xl italic">0{index + 1}</span>
                  <h3 className="text-2xl">{tier.title}</h3>
                  <p
                    className={`text-sm leading-relaxed ${index === 2 ? "text-ivory/90" : "text-brown"}`}
                  >
                    {tier.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="coimbatore-section bg-ivory"
          data-testid="coimbatore-section-9"
          aria-labelledby="directions-title"
        >
          <div className="coimbatore-container">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
              <div>
                <p className="coimbatore-kicker text-brown mb-5">07 / Find your way</p>
                <h2 id="directions-title" className="coimbatore-heading">
                  Neighborhood
                  <br />
                  <em>& Directions</em>
                </h2>
                <address className="not-italic text-xl font-editorial mt-6">
                  Saibaba Colony, Coimbatore, Tamil Nadu
                </address>
                <p className="text-base text-brown leading-relaxed mt-6">{content.directions}</p>
                <div className="flex flex-wrap gap-2 mt-7">
                  {[
                    "Saibaba Colony",
                    "R.S. Puram",
                    "Race Course",
                    "Gandhipuram",
                    "Peelamedu",
                    "Saravanampatti",
                  ].map((area) => (
                    <span key={area} className="text-xs border border-noir/20 px-3 py-2">
                      {area}
                    </span>
                  ))}
                </div>
                <div className="mt-8">
                  <BookingLink />
                </div>
              </div>
              <div>
                <iframe
                  title="Saibaba Colony area in Coimbatore"
                  src="https://maps.google.com/maps?q=Saibaba+Colony+Coimbatore+Tamil+Nadu&hl=en&z=13&output=embed"
                  className="w-full h-[420px] lg:h-[520px] border-0 bg-beige"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <p className="text-xs text-brown mt-3 leading-relaxed">
                  Neighborhood overview — this map shows the Saibaba Colony area, not an exact salon
                  pin.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="coimbatore-section bg-beige"
          data-testid="coimbatore-section-10"
          aria-labelledby="faq-title"
        >
          <div className="coimbatore-container grid lg:grid-cols-[0.7fr_1.3fr] gap-10 lg:gap-16">
            <div>
              <p className="coimbatore-kicker text-brown mb-5">08 / Before your visit</p>
              <h2 id="faq-title" className="coimbatore-heading">
                Your Questions,
                <br />
                <em>Answered</em>
              </h2>
              <p className="text-sm text-brown mt-6 leading-relaxed">
                French salon care in Coimbatore, from your first consultation to your next
                appointment.
              </p>
            </div>
            <Accordion type="single" collapsible>
              {content.faqs.map((faq, index) => (
                <AccordionItem value={`faq-${index}`} key={faq.question} className="border-noir/20">
                  <AccordionTrigger className="text-base md:text-lg font-editorial py-6 gap-5 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-brown pr-7">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </div>
    </SalonLocationPage>
  );
}
