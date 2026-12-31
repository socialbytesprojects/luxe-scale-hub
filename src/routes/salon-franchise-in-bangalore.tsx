import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import faqSchema from "@/components/bangalore-franchise-faq-schema.json";

const title = "Salon Franchise in Bangalore | Jean Louis David (JLD)";
const description = "Own a French salon franchise in Bangalore with Jean Louis David. Founded in Paris in 1961. FOCO and FOFO models. Request the franchise deck.";
const url = "https://jeanlouisdavid.in/salon-franchise-in-bangalore";
const intro = "Bring a Paris salon name to your neighbourhood. Jean Louis David (JLD), founded in 1961, has more than 750 salons in over 20 countries. We are now inviting a select group of entrepreneurs and investors to grow the brand across Bangalore.";
const benefits = [
  ["French heritage since 1961.", "You open with a story and a cutting tradition that a new local salon cannot copy."],
  ["Already in Bangalore.", "Visit our HSR Layout salon and experience the service before you invest."],
  ["Premium product partners.", "Our salons work with L’Oréal Professionnel and Kérastase."],
  ["Training.", "Recruitment support, structured onboarding and ongoing upskilling through the JLD academy."],
  ["Marketing handled with you.", "Launch campaigns, social media and local advertising on Google, Meta and Instagram."],
  ["Back office support.", "Central bookkeeping, GST and compliance support, plus booking and POS technology."],
] as const;
const territories = [
  ["East", "Indiranagar, Whitefield, Marathahalli, Sarjapur Road"],
  ["South", "Koramangala, Jayanagar, JP Nagar, Bannerghatta Road, Electronic City"],
  ["North", "Hebbal, Yelahanka, Sahakar Nagar"],
  ["West and Central", "Rajajinagar, Malleshwaram, MG Road"],
] as const;
const steps = [
  ["Enquiry.", "Tell us your goals, budget and preferred area."],
  ["Site and design.", "We help with site selection, lease negotiation and salon design."],
  ["Build and recruit.", "Turnkey fit-out, hiring and training."],
  ["Launch.", "Pre-opening marketing and first-month operations support."],
  ["Growth.", "Monthly marketing plans, accounting, training and performance reviews."],
] as const;
const faqs = [
  ["How much does a Jean Louis David franchise cost in Bangalore?", "The investment depends on your location, salon size and model. Request the franchise deck for current figures, including fees and royalty."],
  ["Can I own a salon without running it every day?", "Yes. Under the FOCO model, you own the franchise and JLD’s operations team runs the salon."],
  ["Do I need salon experience?", "You can enquire without it. Training and operating support are part of the system, and FOCO is designed with investor-partners in mind."],
  ["Does JLD help find a location?", "Yes. Support covers site selection, lease negotiation, design and setup."],
  ["How soon will I hear back?", "Our partnerships team responds within 48 hours."],
] as const;
const comparison = [
  ["Full form", "Franchise Owned, Company Operated", "Franchise Owned, Franchise Operated"],
  ["Who runs the salon daily", "JLD’s operations team", "You"],
  ["Best for", "Investors with limited time", "Hands-on owner-operators"],
  ["What you get", "Staffing and service quality managed for you", "JLD playbook, training, systems and central support"],
] as const;

export const Route = createFileRoute("/salon-franchise-in-bangalore")({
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
          spatialCoverage: { "@type": "Place", name: "Bangalore, Karnataka, India" },
          breadcrumb: { "@id": `${url}#breadcrumb` } },
        { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://jeanlouisdavid.in/" },
          { "@type": "ListItem", position: 2, name: "Salon Franchise in Bangalore", item: url },
        ] },
      ],
    }) }, { type: "application/ld+json", children: JSON.stringify(faqSchema) }],
  }),
  component: BangaloreFranchisePage,
});

function DeckLink() {
  return <Link to="/franchise" hash="franchise-form" className="btn-gold">Request the franchise deck</Link>;
}
function Section({ id, eyebrow, heading, children, beige = false }: { id: string; eyebrow: string; heading: string; children: ReactNode; beige?: boolean }) {
  return <section id={id} className={`${beige ? "bg-beige" : "bg-ivory"} text-noir py-16 md:py-24 scroll-mt-28`}>
    <div className="mx-auto max-w-[1400px] px-6 md:px-10">
      <p className="eyebrow mb-5">— {eyebrow}</p>
      <h2 className="font-display text-3xl md:text-5xl leading-[1.1] max-w-4xl mb-10">{heading}</h2>
      {children}
    </div>
  </section>;
}
function BangaloreFranchisePage() {
  return <>
    <section className="bg-noir text-ivory pt-36 md:pt-48 pb-16 md:pb-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-3 text-sm text-ivory/75 mb-12">
          <Link to="/" className="underline underline-offset-4">Home</Link><span aria-hidden="true">/</span><span>Salon Franchise in Bangalore</span>
        </nav>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_280px] gap-12 lg:gap-20 items-end">
          <div>
            <p className="eyebrow !text-champagne mb-6">— French heritage. Bangalore ambition.</p>
            <h1 className="font-display text-4xl md:text-6xl leading-[1.06] max-w-4xl">Salon Franchise in Bangalore by Jean Louis David</h1>
            <p className="font-editorial text-xl md:text-2xl text-ivory/85 leading-relaxed max-w-3xl mt-8">{intro}</p>
            <div className="mt-10"><DeckLink /></div>
          </div>
          <dl className="grid grid-cols-3 lg:grid-cols-1 gap-6 border-t lg:border-t-0 lg:border-l border-champagne/40 pt-8 lg:pt-0 lg:pl-10">
            {[["1961", "Founded in Paris"], ["750+", "Salons worldwide"], ["20+", "Countries"]].map(([value, label]) => <div key={label}><dt className="font-display text-3xl md:text-5xl text-champagne">{value}</dt><dd className="font-editorial text-lg mt-2 text-ivory/80">{label}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
    <nav aria-label="On this page" className="bg-beige border-b border-champagne/30">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-6 flex flex-wrap gap-x-8 gap-y-4 text-sm text-noir">
        {[["why-jld", "Why JLD"], ["models", "FOCO & FOFO"], ["territories", "Bangalore locations"], ["opening", "Opening journey"], ["faq", "FAQs"]].map(([id, label]) => <a key={id} href={`#${id}`} className="underline underline-offset-4">{label}</a>)}
      </div>
    </nav>
    <Section id="bangalore" eyebrow="The opportunity" heading="Why open a salon franchise in Bangalore?">
      <p className="font-editorial text-xl md:text-2xl leading-relaxed max-w-4xl">Bangalore has a large professional workforce, many dual-income households and customers who travel, follow global trends and care about how they are looked after. For them, a salon is a regular habit. A franchise lets you serve that demand with a tested brand and system instead of building one alone.</p>
    </Section>
    <Section id="why-jld" eyebrow="A brand. A system. A partnership." heading="Why Jean Louis David" beige>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {benefits.map(([heading, text], i) => <article key={heading} className="border border-champagne/35 bg-ivory p-7 md:p-8">
          <p className="eyebrow mb-6">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="font-display text-2xl md:text-3xl">{heading}</h3>
          <ul className="list-disc marker:text-champagne pl-5 mt-5 font-editorial text-xl leading-relaxed"><li>{text}</li></ul>
          {i === 1 && <Link to="/locations/hsr-layout" className="inline-block mt-6 text-sm underline underline-offset-4">Explore our HSR Layout salon</Link>}
        </article>)}
      </div>
    </Section>
    <Section id="models" eyebrow="Two ways to partner" heading="Choose your franchise model">
      <div className="hidden md:block border border-champagne/40">
        <table className="w-full table-fixed text-left">
          <caption className="sr-only">FOCO and FOFO salon franchise models compared</caption>
          <thead className="bg-noir text-ivory font-display text-2xl"><tr><th scope="col" className="p-6">Your partnership</th><th scope="col" className="p-6">FOCO</th><th scope="col" className="p-6">FOFO</th></tr></thead>
          <tbody className="font-editorial text-xl leading-relaxed">{comparison.map(([label, foco, fofo]) => <tr key={label} className="border-t border-champagne/35"><th scope="row" className="p-6 bg-beige font-normal">{label}</th><td className="p-6 align-top">{foco}</td><td className="p-6 align-top">{fofo}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="md:hidden grid gap-5">{["FOCO", "FOFO"].map((model, i) => <article key={model} className="border border-champagne/40 bg-beige p-6"><h3 className="font-display text-3xl mb-6">{model}</h3><dl className="space-y-6 font-editorial text-xl">{comparison.map((row) => <div key={row[0]}><dt className="text-sm font-sans mb-2">{row[0]}</dt><dd>{row[i + 1]}</dd></div>)}</dl></article>)}</div>
      <div className="mt-10"><DeckLink /></div>
    </Section>
    <Section id="territories" eyebrow="Your neighbourhood. Our next chapter." heading="Where can you open in Bangalore?" beige>
      <p className="font-editorial text-xl md:text-2xl mb-8">We welcome enquiries for locations across the city, including:</p>
      <div className="grid sm:grid-cols-2 gap-5">{territories.map(([area, places]) => <article key={area} className="bg-ivory border border-champagne/35 p-7"><h3 className="font-display text-3xl">{area}</h3><ul className="list-disc pl-5 mt-5 font-editorial text-xl leading-relaxed marker:text-champagne"><li>{places}</li></ul></article>)}</div>
      <p className="font-editorial text-xl mt-8">Territory availability is confirmed during your enquiry.</p>
    </Section>
    <Section id="opening" eyebrow="Supported at every stage" heading="From enquiry to opening">
      <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{steps.map(([heading, text], i) => <li key={heading} className="border border-champagne/35 p-7"><span className="font-display text-4xl text-brown">{String(i + 1).padStart(2, "0")}</span><h3 className="font-display text-2xl mt-6">{heading}</h3><p className="font-editorial text-xl leading-relaxed mt-4">{text}</p></li>)}</ol>
    </Section>
    <Section id="right-fit" eyebrow="Built for the long term" heading="Is this franchise right for you?" beige>
      <p className="font-editorial text-xl md:text-2xl leading-relaxed max-w-4xl">JLD suits you if you want to build a premium business for the long term, can invest in a good location and will hold high service standards. Previous salon experience is worth discussing but need not stop you from enquiring, especially under FOCO.</p>
    </Section>
    <Section id="faq" eyebrow="Clear answers for future partners" heading="Frequently asked questions">
      <div className="max-w-5xl divide-y divide-champagne/40 border-y border-champagne/40">{faqs.map(([question, answer]) => <details key={question} className="group py-6"><summary className="cursor-pointer font-editorial text-xl md:text-2xl leading-relaxed">{question}</summary><p className="font-editorial text-xl leading-relaxed mt-5 max-w-4xl text-noir/85">{answer}</p></details>)}</div>
    </Section>
    <section className="bg-noir text-ivory py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid lg:grid-cols-2 gap-12">
        <div><p className="eyebrow !text-champagne mb-5">— Let’s begin a conversation</p><h2 className="font-display text-3xl md:text-5xl leading-tight">Own your Jean Louis David salon in Bangalore</h2><p className="font-editorial text-xl md:text-2xl leading-relaxed mt-6 text-ivory/85">Tell us the neighbourhood you have in mind, and we will take you through the brand, the models and the numbers.</p><div className="mt-8"><DeckLink /></div></div>
        <div className="border-t lg:border-t-0 lg:border-l border-champagne/40 pt-8 lg:pt-0 lg:pl-10 font-editorial text-xl leading-relaxed space-y-5">
          <p>Phone: <a href="tel:+918951720423" className="underline underline-offset-4">+91 89517 20423</a></p>
          <p>WhatsApp: <a href="https://wa.me/919509502222" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">+91 95095 02222</a></p>
          <p className="break-words">Email: <a href="mailto:info@jeanlouisdavid.in" className="underline underline-offset-4">info@jeanlouisdavid.in</a></p>
          <address className="not-italic">Visit: Site No 2026, 1st Sector, 5th Cross, 27th Main Road, HSR Layout, Bengaluru 560102</address>
          <Link to="/locations/hsr-layout" className="inline-block underline underline-offset-4">Visit our Bangalore salon</Link>
        </div>
      </div>
      <p className="mx-auto max-w-[1400px] px-6 md:px-10 mt-12 text-sm leading-relaxed text-ivory/75">Business results vary with location, costs and management. Returns are not guaranteed.</p>
    </section>
  </>;
}
