import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import heroVideo from "@/assets/jld-hero.mp4.asset.json";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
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
  if (id === 10) return <Accordion type="single" collapsible className="grid items-start gap-4 lg:grid-cols-2">{faqs.map(({ question, answer }, i) =>
    <AccordionItem key={question} value={`chennai-faq-${i}`} className="border border-noir/10 bg-ivory px-6"><AccordionTrigger className="py-6 text-left font-editorial text-xl leading-snug text-noir hover:no-underline md:text-2xl">{question}</AccordionTrigger><AccordionContent className="font-editorial text-lg leading-relaxed text-noir/80 md:text-xl">{answer}</AccordionContent></AccordionItem>
  )}</Accordion>;
  if (id === 5 || id === 7) return <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{blocks.filter((_, i) => i % 2 === 0).map((heading, i) =>
    <article key={heading} className="bg-ivory border border-champagne/40 p-7 md:p-8"><p className="eyebrow mb-6">{String(i + 1).padStart(2, "0")}</p><h3 className="font-display text-2xl md:text-3xl">{heading}</h3><p className="font-editorial text-xl leading-relaxed mt-5">{blocks[i * 2 + 1]}</p></article>
  )}</div>;
  if (id === 6) return <><div className="grid lg:grid-cols-2 gap-6">{[0, 7].map((start) =>
    <article key={start} className="border border-champagne/40 bg-beige p-7 md:p-10"><h3 className="font-display text-2xl md:text-3xl">{blocks[start]}</h3><p className="font-editorial text-xl leading-relaxed mt-6">{blocks[start + 1]}</p><ul className="list-disc pl-6 mt-6 space-y-4 font-editorial text-xl marker:text-brown">{blocks.slice(start + 2, start + 7).map((line) => <li key={line}>{line}</li>)}</ul></article>
  )}</div><div className="mt-8"><Paragraphs blocks={blocks.slice(14)} /></div></>;
  if (id === 8 || id === 9) return <><p className="font-editorial text-xl md:text-2xl mb-8">{blocks[0]}</p><ul className="grid md:grid-cols-2 gap-4">{blocks.slice(1, id === 8 ? 7 : 8).map((line) => <li key={line} className="border border-champagne/35 bg-ivory p-6 font-editorial text-xl flex gap-4"><span aria-hidden="true" className="text-brown">•</span><span>{line}</span></li>)}</ul><div className="mt-8"><Paragraphs blocks={blocks.slice(id === 8 ? 7 : 8)} /></div></>;
  if (id === 4) return <><Paragraphs blocks={blocks.slice(0, 3)} /><ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">{blocks.slice(3, 10).map((line) => <li key={line} className="border border-noir/10 bg-beige/40 p-7 font-editorial text-xl leading-relaxed">{line}</li>)}</ul><div className="mt-8"><Paragraphs blocks={blocks.slice(10, 11)} /></div></>;

  return <div className="max-w-5xl"><Paragraphs blocks={blocks} /></div>;
}

function ChennaiFranchisePage() {
  const hero = content[0]!;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  return <div className="chennai-homepage">
    <section className="relative min-h-[740px] h-[92vh] overflow-hidden bg-noir text-ivory">
      <video ref={videoRef} src={heroVideo.url} autoPlay muted={muted} loop playsInline className="absolute inset-0 h-full w-full object-cover" />
      <div className="chennai-homepage-shade absolute inset-0" />
      <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 md:px-10 pb-16 pt-28">
        <div className="max-w-3xl"><p className="eyebrow !text-champagne mb-4">Est. 1961 · Paris — Chennai</p><h1 className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.1]">{hero.heading}</h1><p className="mt-5 font-editorial text-lg md:text-xl leading-relaxed">{hero.blocks[0]}</p><Actions text={hero.blocks[4]!} /></div>
      </div>
      <button type="button" aria-label={muted ? "Unmute film" : "Mute film"} onClick={() => { const next = !muted; if (videoRef.current) videoRef.current.muted = next; setMuted(next); }} className="absolute bottom-4 right-6 h-12 w-12 rounded-full border border-ivory/40 bg-noir/40 text-ivory flex items-center justify-center"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 5 6 9H3v6h3l5 4V5Z" />{muted ? <path d="m16 9 5 6M21 9l-5 6" /> : <path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14" />}</svg></button>
    </section>
    <div className="bg-ivory py-16 md:py-24"><div className="max-w-[1400px] mx-auto px-6 md:px-10"><div className="grid md:grid-cols-3 gap-8 font-editorial text-xl leading-relaxed">{hero.blocks.slice(1, 4).map((block) => <p key={block}>{block}</p>)}</div><dl className="grid grid-cols-3 gap-4 border-t border-champagne/40 mt-12 pt-8">{[["1961", "Founded in Paris"], ["750+", "Salons worldwide"], ["20+", "Countries"]].map(([value, label]) => <div key={label}><dt className="font-display text-4xl md:text-5xl text-brown">{value}</dt><dd className="font-editorial text-lg mt-2">{label}</dd></div>)}</dl></div></div>
    <nav aria-label="On this page" className="bg-beige border-b border-champagne/30"><div className="max-w-[1400px] mx-auto px-6 md:px-10 py-6 flex flex-wrap gap-x-8 gap-y-4 text-sm">{[[4, "Chennai locations"], [5, "Partner support"], [6, "FOCO & FOFO"], [7, "Opening journey"], [9, "Investment"], [10, "FAQs"]].map(([id, label]) => <a key={id} href={`#section-${id}`} className="underline underline-offset-4">{label}</a>)}</div></nav>
    {content.slice(1).map((section) => <section key={section.id} id={`section-${section.id}`} className={`${section.id === 11 ? "bg-noir text-ivory" : section.id % 2 === 0 ? "bg-beige text-noir" : "bg-ivory text-noir"} py-20 md:py-28 scroll-mt-28`}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10"><header className="max-w-4xl mb-12"><p className={`eyebrow mb-5 ${section.id === 11 ? "!text-champagne" : ""}`}>— {section.label}</p><h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.08]">{section.heading}</h2></header>{section.id === 2 ? <div className="grid lg:grid-cols-12 gap-10 lg:gap-16"><div className="lg:col-span-7"><SectionBody id={section.id} blocks={section.blocks} /></div><aside className="lg:col-span-5 space-y-5">{[8, 11, 49].map((n) => <img key={n} src={`/brand-slides/slide-${String(n).padStart(2, "0")}.jpg`} alt={`Jean Louis David brand presentation ${n}`} width={1920} height={1080} loading="lazy" className="w-full aspect-video object-contain bg-ivory" />)}</aside></div> : <SectionBody id={section.id} blocks={section.blocks} />}</div>
    </section>)}
  </div>;
}
