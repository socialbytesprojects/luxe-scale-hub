import { createFileRoute, Link } from "@tanstack/react-router";
import content from "@/components/chennai-franchise-content.json";

const title = "Salon Franchise in Chennai | Luxury French Salon – JLD";
const description = "Explore a luxury salon franchise in Chennai with Jean Louis David. Partner with a French salon brand offering FOCO and FOFO models, turnkey setup, training and marketing support.";
const url = "https://jeanlouisdavid.in/salon-franchise-in-chennai";
const faqBlocks = content.find((section) => section.id === 10)?.blocks ?? [];
const faqs = faqBlocks.reduce<{ question: string; answer: string }[]>((items, block, i) => {
  if (i % 2 === 0 && faqBlocks[i + 1]) items.push({ question: block, answer: faqBlocks[i + 1]! });
  return items;
}, []);

export const Route = createFileRoute("/salon-franchise-in-chennai")({
  head: () => ({
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title }, { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@graph": [
        { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description,
          inLanguage: "en-IN", isPartOf: { "@id": "https://jeanlouisdavid.in/#website" },
          about: { "@id": "https://jeanlouisdavid.in/#organization" },
          spatialCoverage: { "@type": "Place", name: "Chennai, Tamil Nadu, India" },
          breadcrumb: { "@id": `${url}#breadcrumb` } },
        { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://jeanlouisdavid.in/" },
          { "@type": "ListItem", position: 2, name: "Salon Franchise in Chennai", item: url },
        ] },
        { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
        })) },
      ],
    }) }],
  }),
  component: ChennaiFranchisePage,
});

function Actions({ text }: { text: string }) {
  return <div className="flex flex-wrap gap-4 mt-8">{text.replace(/^CTA: /, "").split(" | ").map((label, i) =>
    <Link key={label} to="/franchise" hash="franchise-form" className={i === 0 ? "btn-gold" : "inline-flex items-center underline underline-offset-4 py-3"}>{label}</Link>
  )}</div>;
}

function Paragraphs({ blocks }: { blocks: string[] }) {
  return <div className="space-y-6 font-editorial text-xl md:text-2xl leading-relaxed">{blocks.map((block) =>
    block.startsWith("CTA:") ? <Actions key={block} text={block} /> : <p key={block}>{block}</p>
  )}</div>;
}

function SectionBody({ id, blocks }: { id: number; blocks: string[] }) {
  if (id === 10) return <div className="grid md:grid-cols-2 gap-x-10">{faqs.map(({ question, answer }) =>
    <details key={question} className="border-t border-champagne/40 py-6"><summary className="cursor-pointer font-editorial text-xl md:text-2xl leading-relaxed">{question}</summary><p className="font-editorial text-xl leading-relaxed mt-5 text-noir/85">{answer}</p></details>
  )}</div>;
  if (id === 5 || id === 7) return <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{blocks.filter((_, i) => i % 2 === 0).map((heading, i) =>
    <article key={heading} className="bg-ivory border border-champagne/40 p-7 md:p-8"><p className="eyebrow mb-6">{String(i + 1).padStart(2, "0")}</p><h3 className="font-display text-2xl md:text-3xl">{heading}</h3><p className="font-editorial text-xl leading-relaxed mt-5">{blocks[i * 2 + 1]}</p></article>
  )}</div>;
  if (id === 6) return <><div className="grid lg:grid-cols-2 gap-6">{[0, 7].map((start) =>
    <article key={start} className="border border-champagne/40 bg-beige p-7 md:p-10"><h3 className="font-display text-2xl md:text-3xl">{blocks[start]}</h3><p className="font-editorial text-xl leading-relaxed mt-6">{blocks[start + 1]}</p><ul className="list-disc pl-6 mt-6 space-y-4 font-editorial text-xl marker:text-brown">{blocks.slice(start + 2, start + 7).map((line) => <li key={line}>{line}</li>)}</ul></article>
  )}</div><div className="mt-8"><Paragraphs blocks={blocks.slice(14)} /></div></>;
  if (id === 8 || id === 9) return <><p className="font-editorial text-xl md:text-2xl mb-8">{blocks[0]}</p><ul className="grid md:grid-cols-2 gap-4">{blocks.slice(1, id === 8 ? 7 : 8).map((line) => <li key={line} className="border border-champagne/35 bg-ivory p-6 font-editorial text-xl flex gap-4"><span aria-hidden="true" className="text-brown">•</span><span>{line}</span></li>)}</ul><div className="mt-8"><Paragraphs blocks={blocks.slice(id === 8 ? 7 : 8)} /></div></>;
  if (id === 4) return <><Paragraphs blocks={blocks.slice(0, 3)} /><ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">{blocks.slice(3, 10).map((line) => <li key={line} className="border border-champagne/35 bg-ivory p-7 font-editorial text-xl leading-relaxed">{line}</li>)}</ul><div className="mt-8"><Paragraphs blocks={blocks.slice(10, 12)} /></div><ul className="grid md:grid-cols-2 gap-5 mt-8">{blocks.slice(12).map((line) => <li key={line} className="bg-ivory p-7 border border-champagne/35 font-editorial text-xl leading-relaxed">{line}</li>)}</ul></>;
  return <div className="max-w-5xl"><Paragraphs blocks={blocks} /></div>;
}

function ChennaiFranchisePage() {
  const hero = content[0]!;
  return <div className="chennai-editorial">
    <section className="chennai-editorial-hero bg-noir text-ivory pt-36 md:pt-48 pb-16 md:pb-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-3 text-sm text-ivory/75 mb-10"><Link to="/" className="underline underline-offset-4">Home</Link><span aria-hidden="true">/</span><span>Salon Franchise in Chennai</span></nav>
        <p className="eyebrow !text-champagne mb-6">— French heritage. Chennai opportunity.</p>
        <div className="chennai-visual-hero">
          <div><h1 className="font-display text-4xl md:text-6xl leading-[1.06] max-w-5xl">{hero.heading}</h1><Paragraphs blocks={hero.blocks.slice(0, 1)} /><Actions text={hero.blocks[4]!} /></div>
          <figure className="chennai-cover"><img src="/lookbook/coupes-femme/coupes-femme-001.jpg" alt="Jean Louis David hair collection and brand campaign" width={769} height={1027} fetchPriority="high" /><figcaption>Jean Louis David · French hairdressing heritage</figcaption></figure>
        </div>
        <dl className="chennai-statistics">{[["1961", "Founded in Paris"], ["750+", "Salons worldwide"], ["20+", "Countries"]].map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl>
        <div className="chennai-hero-introduction"><Paragraphs blocks={hero.blocks.slice(1, 4)} /></div>
      </div>
    </section>
    <nav aria-label="On this page" className="bg-beige border-b border-champagne/30"><div className="max-w-[1400px] mx-auto px-6 md:px-10 py-6 flex flex-wrap gap-x-8 gap-y-4 text-sm">{[[4, "Chennai locations"], [5, "Partner support"], [6, "FOCO & FOFO"], [7, "Opening journey"], [9, "Investment"], [10, "FAQs"]].map(([id, label]) => <a key={id} href={`#section-${id}`} className="underline underline-offset-4">{label}</a>)}</div></nav>
    {content.slice(1).map((section) => <section key={section.id} id={`section-${section.id}`} className={`chennai-editorial-section ${section.id % 2 === 0 ? "bg-ivory text-noir" : "chennai-editorial-dark bg-noir text-ivory"} py-16 md:py-24 scroll-mt-28`}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10"><header className="chennai-editorial-heading"><span aria-hidden="true" className="chennai-editorial-number">{String(section.id).padStart(2, "0")}</span><div><p className="eyebrow mb-5">{section.label}</p><h2 className="font-display text-3xl md:text-5xl leading-[1.1] max-w-5xl mb-10">{section.heading}</h2></div></header>{section.id === 2 ? <div className="chennai-story-layout"><figure><img src="/lookbook/contrast-sunlight/contrast-sunlight-001.jpg" alt="Jean Louis David premium hair colour campaign" width={768} height={954} loading="lazy" /><figcaption>Jean Louis David · International collections</figcaption></figure><SectionBody id={section.id} blocks={section.blocks} /></div> : <SectionBody id={section.id} blocks={section.blocks} />}</div>
    </section>)}
  </div>;
}