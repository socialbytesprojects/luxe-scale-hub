import schemaMatrix from "@/components/schema-matrix.json";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/partners")({
  head: () => ({
    scripts: [
      { type: "application/ld+json", children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://jeanlouisdavid.in/"}, {"@type": "ListItem", "position": 2, "name": "Partners", "item": "https://jeanlouisdavid.in/partners"}], "keywords": "best luxury salon in India, French salon in India", "@id": "https://jeanlouisdavid.in/partners#breadcrumb"}) },
    ],
    meta: [
      { title: "Our Professional Haircare Partners | Jean Louis David" },
      { name: "description", content: "Discover the professional haircare brands and industry partners associated with Jean Louis David. Learn about the products and expertise behind our premium salon experience." },
      { property: "og:title", content: "Our Professional Haircare Partners | Jean Louis David" },
      { property: "og:description", content: "Discover the professional haircare brands and industry partners associated with Jean Louis David. Learn about the products and expertise behind our premium salon experience." },
      { property: "og:url", content: "https://jeanlouisdavid.in/partners" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Our Professional Haircare Partners | Jean Louis David" },
      { name: "twitter:description", content: "Discover the professional haircare brands and industry partners associated with Jean Louis David. Learn about the products and expertise behind our premium salon experience." },
    ],
    links: [
      { rel: "canonical", href: "https://jeanlouisdavid.in/partners" },
    ],
  }),
  component: PartnersPage,
});

function PartnersPage() {
  return (
    <>
      <section className="relative bg-noir text-ivory pt-40 pb-28 md:pt-52 md:pb-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="eyebrow !text-champagne mb-6">— Partners & Products</p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.02] max-w-5xl">
            The <em className="font-editorial italic text-champagne">houses</em> behind our craft.
          </h1>
          <p className="mt-8 font-editorial text-2xl md:text-3xl text-ivory max-w-3xl">
            A curated network of brands, product houses and industry partners who share our standards. This page is being updated.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-28 md:py-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid lg:grid-cols-12 gap-12 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-6">— Products We Use</p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-noir leading-[1.05]">
                The tools of the <em className="font-editorial italic text-noir/80">trade</em>.
              </h2>
            </div>
            <p className="lg:col-span-5 font-editorial text-xl md:text-2xl text-noir/80 leading-relaxed">
              Placeholder — the full list of professional product lines carried across our floors will live here.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-noir/10">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-ivory aspect-[4/3] flex items-center justify-center">
                <span className="font-display italic text-2xl text-noir/30">Brand {i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-beige py-28 md:py-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid lg:grid-cols-12 gap-12 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-6">— Our Partners</p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-noir leading-[1.05]">
                The <em className="font-editorial italic text-noir/80">people</em> we build with.
              </h2>
            </div>
            <p className="lg:col-span-5 font-editorial text-xl md:text-2xl text-noir/80 leading-relaxed">
              Placeholder — press, education, real estate, media and creative partners will be listed here.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-noir/10">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-beige aspect-[3/2] flex items-center justify-center">
                <span className="font-display italic text-xl text-noir/30">Partner {i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}