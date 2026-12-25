import schemaMatrix from "@/components/schema-matrix.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SALONS } from "@/lib/salons";

export const Route = createFileRoute("/outlets")({
  head: () => ({
    scripts: [
      { type: "application/ld+json", children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://jeanlouisdavid.in/"}, {"@type": "ListItem", "position": 2, "name": "Outlets", "item": "https://jeanlouisdavid.in/outlets"}], "keywords": "best luxury salon in India, French salon in India", "@id": "https://jeanlouisdavid.in/outlets#breadcrumb"}) },
    ],
    meta: [
      { title: "Salon Locations in India | Jean Louis David" },
      { name: "description", content: "Find Jean Louis David luxury salon locations in India. Explore our salons in Bengaluru, Thrissur and Coimbatore and book your next salon appointment." },
      { property: "og:title", content: "Salon Locations in India | Jean Louis David" },
      { property: "og:description", content: "Find Jean Louis David luxury salon locations in India. Explore our salons in Bengaluru, Thrissur and Coimbatore and book your next salon appointment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Salon Locations in India | Jean Louis David" },
      { name: "twitter:description", content: "Find Jean Louis David luxury salon locations in India. Explore our salons in Bengaluru, Thrissur and Coimbatore and book your next salon appointment." },
    ],
    links: [{ rel: "canonical", href: "https://jeanlouisdavid.in/outlets" }],
  }),
  component: OutletsPage,
});

function OutletsPage() {
  return (
    <>
      <section className="bg-noir text-ivory pt-40 pb-16 md:pt-52 md:pb-20">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="eyebrow !text-champagne mb-5">— Jean Louis David India</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.05]">Our <em className="font-editorial italic text-champagne">Outlets</em></h1>
        </div>
      </section>
      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
          {SALONS.map((salon) => (
            <article key={salon.to}>
              <Link to={salon.to} className="group block aspect-[3/4] overflow-hidden bg-beige focus-visible:outline-2 focus-visible:outline-champagne" aria-label={`Explore ${salon.title} salon`}>
                <img src={salon.src} alt={salon.alt} className={`h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.02] ${salon.imagePosition}`} />
              </Link>
              <div className="mt-5">
                <h2 className="font-display text-3xl text-noir">{salon.title}</h2>
                <p className="mt-1 font-editorial text-xl text-noir/75">{salon.region}</p>
                <Link to={salon.to} className="btn-noir mt-5">Know more</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}