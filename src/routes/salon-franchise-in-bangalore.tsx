import schemaMatrix from "@/components/schema-matrix.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import heroVideo from "@/assets/jld-hero.mp4.asset.json";
import content from "@/components/bangalore-page-content.json";
import { SALONS } from "@/lib/salons";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const title = "Luxury Hair Salon in Bangalore | Jean Louis David";
const description = "Experience French luxury hairdressing at Jean Louis David in HSR Layout, Bangalore. Discover premium haircuts, hair colour, styling and hair treatments.";
const url = "https://jeanlouisdavid.in/salon-franchise-in-bangalore";

export const Route = createFileRoute("/salon-franchise-in-bangalore")({
  head: () => ({
    scripts: [
      { type: "application/ld+json", children: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://jeanlouisdavid.in/"}, {"@type": "ListItem", "position": 2, "name": "Salon Franchise in Bangalore", "item": "https://jeanlouisdavid.in/salon-franchise-in-bangalore"}], "keywords": "best luxury salon in India, French salon in India", "@id": "https://jeanlouisdavid.in/salon-franchise-in-bangalore#breadcrumb"}) },
    ],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: BangalorePage,
});

type Section = (typeof content.sections)[number];
type Destination = "/contact" | "/services" | "/about" | "/locations/hsr-layout" | "/outlets" | "/partners" | "/lookbook" | "/franchise";

function destination(label: string): Destination {
  if (label.includes("Services")) return "/services";
  if (label.includes("Story")) return "/about";
  if (label.includes("Bangalore Salon")) return "/locations/hsr-layout";
  if (label.includes("Nearest")) return "/outlets";
  if (label.includes("Partners")) return "/partners";
  if (label.includes("Lookbook")) return "/lookbook";
  if (label.includes("Partner With")) return "/franchise";
  return "/contact";
}

function Actions({ labels, dark = false }: { labels: string[]; dark?: boolean }) {
  return <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap">{labels.map((label, i) => (
    <Link key={label} to={destination(label)} className={i === 0 ? "btn-gold" : dark ? "btn-ghost" : "btn-noir"}>{label}</Link>
  ))}</div>;
}

const subheadings = new Set([
  "Trust Highlights:", "A Legacy of French Hairdressing", "Personalised Hair Consultations", "Precision & Creativity",
  "International Salon Standards", "Premium Professional Products", "A Premium Guest Experience", "Why Visit Our Bangalore Salon?",
]);

function Copy({ lines }: { lines: string[] }) {
  return <div className="space-y-5 font-editorial text-xl md:text-2xl leading-relaxed">{lines.map((line, i) => {
    if (line.startsWith("- ")) return <p key={i} className="flex gap-4"><span className="text-champagne" aria-hidden="true">—</span><span>{line.slice(2)}</span></p>;
    if (/^\d+\. /.test(line) || subheadings.has(line)) return <h3 key={i} className="pt-5 font-display text-2xl md:text-3xl">{line.replace(/^\d+\. /, "")}</h3>;
    return <p key={i}>{line}</p>;
  })}</div>;
}

function BangaloreHero({ section }: { section: Section }) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  return <section className="relative min-h-[92vh] overflow-hidden bg-noir text-ivory">
    <video ref={video} src={heroVideo.url} poster="/brand-slides/slide-08.jpg" autoPlay muted={muted} loop playsInline className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-linear-to-r from-noir/95 via-noir/75 to-noir/40" />
    <div className="relative mx-auto max-w-[1400px] px-6 pt-40 pb-28 md:px-10 md:pt-52 md:pb-32">
      <div className="max-w-3xl">
        <p className="eyebrow !text-champagne mb-5">{section.eyebrow}</p>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.08]">{section.title}</h1>
        <div className="mt-8"><Copy lines={section.body} /></div>
        <Actions labels={section.ctas} dark />
      </div>
    </div>
    <div className="absolute bottom-6 right-6 flex gap-3">
      <button type="button" aria-label={paused ? "Play film" : "Pause film"} className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/40 bg-noir/50" onClick={() => {
        if (!video.current) return;
        if (paused) { video.current.play().then(() => setPaused(false)).catch(() => {}); }
        else { video.current.pause(); setPaused(true); }
      }}>{paused ? <Play size={20} /> : <Pause size={20} />}</button>
      <button type="button" aria-label={muted ? "Unmute film" : "Mute film"} className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/40 bg-noir/50" onClick={() => setMuted(!muted)}>{muted ? <VolumeX size={20} /> : <Volume2 size={20} />}</button>
    </div>
  </section>;
}

function LocationCards({ section }: { section: Section }) {
  return <>
    <Copy lines={section.body.slice(0, 1)} />
    <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
      {SALONS.map((salon, i) => <article key={salon.to} className="border border-champagne/30 bg-ivory p-4 md:p-5">
        <Link to={salon.to} aria-label={`Explore ${salon.title} salon`} className="block aspect-[3/4] overflow-hidden bg-beige">
          <img src={salon.src} alt={salon.alt} loading="lazy" className={`h-full w-full object-cover ${salon.imagePosition}`} />
        </Link>
        <h3 className="mt-6 font-display text-3xl">{section.body[1 + i * 2]}</h3>
        <p className="mt-4 font-editorial text-xl leading-relaxed">{section.body[2 + i * 2]}</p>
        <Link to={salon.to} className="btn-noir mt-6">{section.ctas[i]}</Link>
      </article>)}
    </div>
    <Actions labels={section.ctas.slice(3)} />
  </>;
}

function EditorialCards({ section }: { section: Section }) {
  const intro: string[] = [];
  const ending: string[] = [];
  const cards: { title: string; body: string }[] = [];
  if (section.id === 3 || section.id === 4) {
    intro.push(...section.body.slice(0, 2));
    for (let i = 2; i < section.body.length; i += 2) {
      const heading = section.body[i];
      if (heading) cards.push({ title: heading.replace(/^\d+\. /, ""), body: section.body[i + 1] ?? "" });
    }
  } else {
    for (const line of section.body) {
      if (line.startsWith("- ")) {
        const text = line.slice(2);
        const separator = text.indexOf(": ");
        cards.push({ title: separator < 0 ? text : text.slice(0, separator), body: separator < 0 ? "" : text.slice(separator + 2) });
      } else if (cards.length) ending.push(line);
      else intro.push(line);
    }
  }
  return <>
    <div className="max-w-4xl"><Copy lines={intro} /></div>
    <div data-testid={`section-${section.id}-cards`} className={`mt-10 grid gap-5 sm:grid-cols-2 ${section.id === 8 ? "lg:grid-cols-4" : section.id === 5 ? "" : "lg:grid-cols-3"}`}>
      {cards.map((card, i) => <article key={card.title} className={`flex flex-col border border-champagne/35 p-7 md:p-8 ${section.id % 2 === 0 ? "bg-beige" : "bg-ivory"}`}>
        {section.id !== 5 && <span className="eyebrow !text-champagne mb-6">{String(i + 1).padStart(2, "0")}</span>}
        <h3 className="font-display text-2xl md:text-3xl leading-tight">{card.title}</h3>
        {card.body && <ul className="mt-5 list-disc pl-5 space-y-3 font-editorial text-xl leading-relaxed text-noir/85 marker:text-champagne">{card.body.split(/(?<=\.)\s+(?=[A-Z])/).map((point) => <li key={point}>{point}</li>)}</ul>}
      </article>)}
    </div>
    {ending.length > 0 && <div className="mt-8 max-w-4xl"><Copy lines={ending} /></div>}
    <Actions labels={section.ctas} />
  </>;
}

function PageSection({ section }: { section: Section }) {
  const dark = section.id === 11;
  const split = section.id === 2 || section.id === 6;
  const image = section.id === 6 ? SALONS[0].src : "/brand-slides/slide-11.jpg";
  return <section id={`section-${section.id}`} className={`${dark ? "bg-noir text-ivory" : section.id % 2 === 0 ? "bg-ivory text-noir" : "bg-beige text-noir"} py-20 md:py-28`}>
    <div className="mx-auto max-w-[1400px] px-6 md:px-10">
      <div className="max-w-4xl mb-10 md:mb-14">
        {section.eyebrow && <p className={`eyebrow mb-5 ${dark ? "!text-champagne" : ""}`}>— {section.eyebrow}</p>}
        <h2 className="font-display text-3xl md:text-5xl leading-[1.08]">{section.title}</h2>
      </div>
      {[3, 4, 5, 8].includes(section.id) ? <EditorialCards section={section} /> : section.id === 7 ? <LocationCards section={section} /> : section.id === 10 ? (
        <Accordion type="single" collapsible className="grid gap-4 lg:grid-cols-2 items-start">
          {section.body.filter((_, i) => i % 2 === 0).map((question, i) => <AccordionItem key={question} value={`faq-${i}`} className="border border-champagne/40 bg-beige px-6">
            <AccordionTrigger className="font-editorial text-xl md:text-2xl py-6">{question.replace(/^\d+\. /, "")}</AccordionTrigger>
            <AccordionContent className="font-editorial text-xl leading-relaxed text-noir/85">{section.body[i * 2 + 1]}</AccordionContent>
          </AccordionItem>)}
        </Accordion>
      ) : <>
        <div className={split ? "grid gap-10 lg:grid-cols-2 lg:gap-16 items-start" : "max-w-5xl"}>
          {section.id === 6 ? <Copy lines={section.body.filter((line) => !line.startsWith("- ") && line !== "Why Visit Our Bangalore Salon?")} /> : <Copy lines={section.body} />}
          {split && <img src={image} alt={section.id === 6 ? SALONS[0].alt : "Jean Louis David French hairdressing heritage"} loading="lazy" className={`w-full bg-beige object-cover ${section.id === 6 ? "aspect-[3/4]" : "aspect-video"}`} />}
        </div>
        {section.id === 9 && <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[1, 3, 8, 9, 12, 13].map((n, i) => (
          <Link to="/lookbook" key={n} aria-label={`Explore hairstyle inspiration ${i + 1}`} className="block aspect-[2480/1813] bg-ivory overflow-hidden">
            <img src={`/press-slides/slide-${String(n).padStart(2, "0")}.jpg`} alt={`Jean Louis David hairstyle inspiration ${i + 1}`} loading="lazy" className="h-full w-full object-contain" />
          </Link>
        ))}</div>}
        <Actions labels={section.ctas} dark={dark} />
      </>}
    </div>
  </section>;
}

function BangalorePage() {
  return <>
    {content.sections.filter((section) => section.id !== 4 && section.id !== 5).map((section) => section.id === 1 ? <BangaloreHero key={section.id} section={section} /> : <PageSection key={section.id} section={section} />)}
    <section className="bg-beige py-12"><p className="mx-auto max-w-[1400px] px-6 md:px-10 font-editorial text-lg leading-relaxed text-noir/80">{content.footer}</p></section>
  </>;
}