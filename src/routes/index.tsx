import homeFaqSchema from "@/components/home-faq-schema.json";
import schemaMatrix from "@/components/schema-matrix.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import partnershipVideo from "@/assets/partnership.mp4.asset.json";
import heroVideo from "@/assets/jld-hero.mp4.asset.json";
import { SALONS } from "@/lib/salons";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(homeFaqSchema) },
      { type: "application/ld+json", children: JSON.stringify(schemaMatrix.pages["/"]) },
    ],
    meta: [
      { title: "Luxury Hair Salon in India | Jean Louis David" },
      { name: "description", content: "Discover Jean Louis David, a French luxury salon brand in India. Experience premium haircuts, styling, hair colour and professional hair treatments." },
      { property: "og:title", content: "Luxury Hair Salon in India | Jean Louis David" },
      { property: "og:description", content: "Discover Jean Louis David, a French luxury salon brand in India. Experience premium haircuts, styling, hair colour and professional hair treatments." },
      { property: "og:url", content: "https://jeanlouisdavid.in/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Luxury Hair Salon in India | Jean Louis David" },
      { name: "twitter:description", content: "Discover Jean Louis David, a French luxury salon brand in India. Experience premium haircuts, styling, hair colour and professional hair treatments." },
    ],
    links: [{ rel: "canonical", href: "https://jeanlouisdavid.in/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Lightbox />
      <Hero />
      <StorySection />
      <MeetFounders />
      <SummerCollection />
      <SalonGallery />
      <BrandIntroduction />
      <ServicesIntroduction />
      <HomeFAQ />
      <InvestorCTA />
    </>
  );
}

/* ─────────────────────  LIGHTBOX (shared)  ───────────────────── */
let openLightboxFn: ((src: string) => void) | null = null;
export function openImage(src: string) { openLightboxFn?.(src); }
function Lightbox() {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    openLightboxFn = setSrc;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSrc(null); };
    window.addEventListener("keydown", onKey);
    return () => { openLightboxFn = null; window.removeEventListener("keydown", onKey); };
  }, []);
  if (!src) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={() => setSrc(null)}
      className="fixed inset-0 z-[9999] bg-noir/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 cursor-zoom-out animate-fade-up"
    >
      <img src={src} alt="" className="max-h-full max-w-full object-contain shadow-2xl" />
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); setSrc(null); }}
        className="absolute top-4 right-4 md:top-6 md:right-6 h-11 w-11 rounded-full border border-ivory/40 bg-noir/40 text-ivory flex items-center justify-center hover:bg-champagne hover:border-champagne transition-colors"
        aria-label="Close"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
    </div>
  );
}

/* ─────────────────────  HERO  ───────────────────── */
function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); },
      { threshold: 0.15 },
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) v.play().catch(() => {});
  };

  return (
    <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden bg-noir text-ivory">
      <video
        ref={videoRef}
        src={heroVideo.url}
        autoPlay
        muted={muted}
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-noir/70 via-noir/10 to-transparent pointer-events-none" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 md:px-10 pb-14 md:pb-16">
        <div className="max-w-xl animate-fade-up">
          <p className="eyebrow !text-champagne mb-4">Est. 1961 · Paris — India</p>
          <h1
            className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.1] text-ivory"
            style={{ textShadow: "0 4px 18px rgba(0,0,0,0.7)" }}
          >
            India's next <em className="font-editorial italic text-champagne">luxury salon</em> destination.
          </h1>
          <p className="mt-5 font-editorial text-lg md:text-xl text-ivory italic">
            Experience beauty. Own the brand.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Link to="/contact" className="btn-gold">Book Appointment</Link>
            <Link to="/franchise" className="btn-ghost">Franchise With Us</Link>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleMute}
        className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-20 h-12 w-12 rounded-full border border-ivory/40 bg-noir/40 backdrop-blur text-ivory flex items-center justify-center hover:bg-champagne hover:border-champagne transition-colors"
        aria-label={muted ? "Unmute film" : "Mute film"}
      >
        {muted ? (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.5"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.5"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/></svg>
        )}
      </button>
    </section>
  );
}

/* ─────────────────────  STORY (Timeline from slide 9)  ───────────────────── */
const TIMELINE = [
  { year: "1961", title: "The Beginning", text: "First Jean Louis David salon opens in Wagram, Paris." },
  { year: "1960s", title: "Fashion Meets Hair", text: "Collaborates with Helmut Newton, Herb Ritts, and other fashion icons." },
  { year: "1970", title: "An Industry Innovation", text: "Invents the revolutionary layered haircut with clippers." },
  { year: "1975", title: "Global Expansion Begins", text: "Launch of the Jean Louis David franchise network." },
  { year: "Late 1970s", title: "Education First", text: "Launch of the brand's professional training videos." },
  { year: "1980s–2000s", title: "Worldwide Growth", text: "International expansion, 6 training institutes, and 750+ salons across 20+ countries." },
  { year: "2009", title: "Professional Collection", text: "Launch of the Jean Louis David Professional product range." },
  { year: "2018", title: "A New Salon Concept", text: "Introduction of the brand's new salon concept." },
  { year: "2024", title: "Brand Excellence", text: "Awarded Best Brand Strategy of the Year." },
  { year: "2025", title: "Franchise Excellence", text: "Awarded Best Franchise in France." },
  { year: "2026", title: "Recognised Once Again", text: "Named Best Franchise in France 2026." },
  { year: "2026", title: "A New Chapter", text: "Master franchise agreements signed for India & China." },
];
const STORY_IMAGES = [
  "/brand-slides/slide-08.jpg",
  "/brand-slides/slide-11.jpg",
  "/brand-slides/slide-12.jpg",
  "/brand-slides/slide-49.jpg",
  "/brand-slides/slide-54.jpg",
  "/brand-slides/slide-06.jpg",
];

function StorySection() {
  return (
    <section className="bg-ivory py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4">— The Story</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-noir leading-[1.05]">
              The Jean Louis David Journey, <em className="font-editorial italic text-champagne">reimagined for India</em>.
            </h2>
          </div>
          <p className="lg:col-span-5 font-editorial text-xl md:text-2xl text-noir/80 leading-relaxed">
            A French salon brand that continues to evolve with every generation — combining heritage, innovation and creativity while remaining true to the standards that have defined Jean Louis David for over six decades.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Timeline */}
          <ol className="lg:col-span-7 relative border-l border-champagne/50 pl-8 md:pl-10 space-y-10">
            {TIMELINE.map((t) => (
              <li key={`${t.year}-${t.title}`} className="relative">
                <span className="absolute -left-[42px] md:-left-[50px] top-2 h-3 w-3 rounded-full bg-champagne ring-4 ring-ivory" />
                <p className="font-display text-3xl md:text-4xl text-noir leading-none">{t.year}</p>
                <p className="mt-2 eyebrow">{t.title}</p>
                <p className="mt-2 font-editorial text-xl text-noir/80 leading-relaxed max-w-lg">{t.text}</p>
              </li>
            ))}
            <li className="relative">
              <span className="absolute -left-[42px] md:-left-[50px] top-2 h-3 w-3 rounded-full bg-champagne ring-4 ring-ivory" />
              <p className="font-display text-3xl md:text-4xl text-noir leading-none">Today</p>
              <p className="mt-2 eyebrow">750+ Salons · 20+ Countries · Since 1961</p>
            </li>
          </ol>

          {/* 16:9 slides, stacked */}
          <aside className="lg:col-span-5 space-y-4 md:space-y-5">
            {STORY_IMAGES.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => openImage(s)}
                className="group relative block w-full overflow-hidden bg-beige aspect-video cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-champagne"
                aria-label="Open image"
              >
                <img src={s} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </button>
            ))}
            <p className="font-editorial italic text-noir/80 text-base">
              Tap any frame to enlarge.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────  MEET THE FOUNDERS  ───────────────────── */
function MeetFounders() {
  return (
    <section className="bg-beige py-16 md:py-24">
      <div className="mx-auto max-w-[760px] px-6 md:px-10 text-center">
        <p className="eyebrow mb-6 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-champagne" />
          Meet the Founders
          <span className="h-px w-10 bg-champagne" />
        </p>
        <h2 className="font-display text-3xl md:text-4xl text-noir leading-[1.12]">
          Sonniya &amp; Nitin Sharma — <em className="font-editorial italic text-champagne">the India chapter</em>.
        </h2>
        <p className="mt-6 font-editorial text-xl text-noir/80 leading-relaxed">
          Two decades in service-led businesses, more than a decade of it in premium salons. Sonniya shapes the vision; Nitin builds the systems and teams that deliver it, visit after visit.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/about" className="btn-noir">Read the Full Story</Link>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────  SUMMER COLLECTION  ───────────────────── */
const COLLECTION_SLIDES = [1, 3, 8, 9, 12, 13].map((i) => `/press-slides/slide-${String(i).padStart(2, "0")}.jpg`);
function SummerCollection() {
  return (
    <section className="bg-ivory py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="max-w-3xl mb-14 md:mb-20">
          <p className="eyebrow mb-4">— Spring / Summer 2026</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-noir leading-[1.05]">
            The season, <em className="font-editorial italic text-champagne">frame by frame</em>.
          </h2>
          <p className="mt-6 font-editorial text-xl md:text-2xl text-noir/80 leading-relaxed">
            Editorial highlights from the latest JLD collection — a house language that travels from the Paris runway to the chair in Mumbai.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {COLLECTION_SLIDES.map((src, i) => (
            <button
              type="button"
              key={src}
              onClick={() => openImage(src)}
              className="relative block w-full overflow-hidden bg-beige aspect-[2480/1813] group cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-champagne"
              aria-label={`Open look ${i + 1}`}
            >
              <img
                src={src}
                alt={`JLD Spring Summer 2026 — look ${i + 1}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────  HSR LAYOUT SALON  ───────────────────── */
const HSR_SALON_IMAGES = SALONS;

function SalonGallery() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-10 md:mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4">— Visit</p>
            <h2 className="font-display text-4xl md:text-5xl text-noir leading-[1.05]">
              Our <em className="font-editorial italic text-champagne">Salons</em>
            </h2>
          </div>
          <Link to="/contact" className="btn-noir self-start md:self-auto">Book Appointment</Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {HSR_SALON_IMAGES.map((image) => (
            <article key={image.src}>
              <button
                type="button"
                onClick={() => openImage(image.src)}
                className="group relative aspect-[3/4] w-full overflow-hidden bg-beige cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-champagne"
                aria-label={`Open ${image.alt}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] ${image.imagePosition}`}
                />
              </button>
              <div className="mt-5 flex flex-col items-start gap-3">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl text-noir">{image.title}</h3>
                  <p className="mt-1 font-editorial text-lg text-noir/75">{image.region}</p>
                </div>
                <Link to={image.to} className="btn-noir">Know more</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────  BRAND INTRODUCTION  ───────────────────── */
function BrandIntroduction() {
  return (
    <section
      aria-labelledby="brand-introduction-title"
      className="relative overflow-hidden bg-noir py-20 text-ivory md:py-28"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-1/2 hidden -translate-y-1/2 font-display text-[16rem] leading-none text-ivory/5 lg:block xl:text-[22rem]"
      >
        1961
      </span>
      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-5 !text-champagne">— The Jean Louis David Story</p>
            <h2
              id="brand-introduction-title"
              className="font-display text-4xl leading-[1.08] md:text-5xl lg:text-6xl"
            >
              Who Is <em className="font-editorial italic text-champagne">Jean Louis David</em>?
            </h2>
            <Link to="/about" className="btn-gold mt-8 inline-flex">
              Discover Our Story
            </Link>
          </div>

          <div className="border-t border-champagne/40 pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <div className="max-w-2xl space-y-5">
              <p className="font-editorial text-xl leading-relaxed text-ivory/90 md:text-2xl">
                Jean Louis David is a renowned French luxury hair salon brand founded in Paris in
                1961. Built on a passion for creativity, innovation and professional hairdressing,
                the brand has transformed the salon experience through its distinctive French
                approach to haircuts, styling and haircare.
              </p>
              <p className="font-editorial text-xl leading-relaxed text-ivory/90 md:text-2xl">
                With more than six decades of international experience, 750+ salons and a presence
                in over 20 countries, Jean Louis David brings its celebrated salon heritage to
                India.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-5 border-t border-ivory/15 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-display text-4xl text-champagne md:text-5xl">1961</p>
                <p className="eyebrow mt-2 !text-ivory/70">Founded in Paris</p>
              </div>
              <div>
                <p className="font-display text-4xl text-champagne md:text-5xl">750+</p>
                <p className="eyebrow mt-2 !text-ivory/70">Salons Worldwide</p>
              </div>
              <div>
                <p className="font-display text-4xl text-champagne md:text-5xl">20+</p>
                <p className="eyebrow mt-2 !text-ivory/70">Countries</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────  SERVICES INTRODUCTION  ───────────────────── */
const HOME_SERVICES = [
  {
    number: "1.",
    title: "Professional Haircuts",
    description:
      "Discover precision haircuts designed around your face shape, hair texture, lifestyle and personal preferences. From contemporary women's haircuts to sophisticated men's hairstyles, every cut is approached with attention to detail.",
  },
  {
    number: "2.",
    title: "Hair Colour & Highlights",
    description:
      "Refresh your appearance with professional hair colour services. Explore global hair colour, highlights, babylights, balayage, ombré and personalised colour transformations.",
  },
  {
    number: "3.",
    title: "Hair Styling & Blowouts",
    description:
      "Get the perfect finish for every occasion with professional blow-drying, styling, ironing and special occasion hairstyling.",
  },
  {
    number: "4.",
    title: "Premium Hair Treatments",
    description:
      "Give your hair the care it deserves with professional treatments designed for hydration, nourishment, smoothness and repair.",
  },
  {
    number: "5.",
    title: "Kérastase Hair Rituals",
    description:
      "Experience premium in-salon haircare rituals powered by Kérastase, tailored to your hair's specific needs.",
  },
  {
    number: "6.",
    title: "Hair Texture & Bonding",
    description:
      "Explore professional smoothening, straightening, rebonding and bond-building services for your desired hair finish.",
  },
];

function ServicesIntroduction() {
  return (
    <section aria-labelledby="home-services-title" className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">— The Art of French Hairdressing</p>
            <h2 id="home-services-title" className="font-display text-4xl leading-[1.08] text-noir md:text-5xl lg:text-6xl">
              What Makes Jean Louis David a <em className="font-editorial italic text-champagne">Premium Hair Salon</em>?
            </h2>
          </div>
          <div className="space-y-5 lg:col-span-5 lg:pt-12">
            <p className="font-editorial text-xl leading-relaxed text-noir/80 md:text-2xl">
              At Jean Louis David, hair is more than appearance. It is a form of personal expression.
            </p>
            <p className="font-editorial text-xl leading-relaxed text-noir/80 md:text-2xl">
              We offer a comprehensive range of professional salon services designed to enhance your look while supporting your hair's individual needs.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
          {HOME_SERVICES.map((service) => (
            <article key={service.number} className="flex h-full flex-col border border-noir/10 bg-beige/40 p-7 transition-colors hover:border-champagne md:p-8">
              <p className="font-display text-3xl text-champagne">{service.number}</p>
              <h3 className="mt-6 font-display text-2xl leading-tight text-noir md:text-3xl">{service.title}</h3>
              <p className="mt-4 font-editorial text-lg leading-relaxed text-noir/80 md:text-xl">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/services" className="btn-noir inline-flex">Explore All Salon Services</Link>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────  HOME FAQ  ───────────────────── */
const HOME_FAQS = [
  {
    question: "What makes Jean Louis David one of the luxury salons in India?",
    answer:
      "Jean Louis David brings over six decades of French hairdressing heritage to India. Founded in Paris in 1961, the brand combines French cutting techniques, international professional products, trained stylists, personalized consultations, and premium salon experiences to establish its presence in India's luxury salon segment.",
  },
  {
    question: "Why choose Jean Louis David as a luxury salon in India?",
    answer:
      "Choosing Jean Louis David means experiencing French hairdressing expertise, personalized styling, premium haircare rituals, and international salon standards. Every appointment focuses on individual hair needs, personal style, and professional techniques.",
  },
  {
    question: "What services does Jean Louis David offer in India?",
    answer:
      "Jean Louis David offers a range of professional hair and beauty services, including precision haircuts, balayage, global hair color, highlights, hair smoothing, bond-repair treatments, Kérastase rituals, styling, nail care, and wellness services.",
  },
  {
    question: "What is the difference between a luxury salon and a regular salon in India?",
    answer:
      "A luxury salon in India focuses on personalized consultations, advanced hairstyling techniques, premium professional products, trained artists, and a more considered customer experience. Jean Louis David combines these elements with its established French hairdressing methodology.",
  },
  {
    question: "Does Jean Louis David follow French hairdressing techniques in India?",
    answer:
      "Yes. Jean Louis David follows its French hairdressing methodology, emphasizing precision cuts, personalized consultations, natural movement, and consistent styling standards across its salon network.",
  },
  {
    question: "Which cities in India have Jean Louis David salons?",
    answer:
      "Jean Louis David currently lists salon locations in HSR Layout, Bengaluru; Thrissur, Kerala; and Coimbatore, Tamil Nadu. Visit the outlets page for location details and appointment information.",
  },
  {
    question: "Which professional haircare products are used at Jean Louis David?",
    answer:
      "Jean Louis David works with professional haircare brands including L'Oréal Professionnel, Kérastase, Olaplex, and K18 to support its hair coloring, styling, repair, and treatment services.",
  },
  {
    question: "How can I book an appointment at Jean Louis David in India?",
    answer:
      "You can book an appointment through the official Jean Louis David India website by visiting the contact or appointment page. You can also contact the team at +91 89517 20423 for assistance.",
  },
];

function HomeFAQ() {
  return (
    <section aria-labelledby="home-faq-title" className="bg-beige py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-12 max-w-3xl">
          <p className="eyebrow mb-5">— FAQ</p>
          <h2 id="home-faq-title" className="font-display text-4xl leading-[1.08] text-noir md:text-5xl lg:text-6xl">
            Frequently Asked <em className="font-editorial italic text-champagne">Questions</em>
          </h2>
        </div>
        <Accordion type="single" collapsible className="grid items-start gap-4 lg:grid-cols-2">
          {HOME_FAQS.map((faq, index) => (
            <AccordionItem key={faq.question} value={`home-faq-${index}`} className="border border-noir/10 bg-ivory px-6">
              <AccordionTrigger className="py-6 text-left font-editorial text-xl leading-snug text-noir hover:no-underline md:text-2xl">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="font-editorial text-lg leading-relaxed text-noir/80 md:text-xl">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ─────────────────────  INVESTOR CTA  ───────────────────── */
function InvestorCTA() {
  const vidRef = useRef<HTMLVideoElement | null>(null);
  const [pMuted, setPMuted] = useState(true);
  const [pVol, setPVol] = useState(0.7);
  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); },
      { threshold: 0.25 },
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    const v = vidRef.current;
    if (v) { v.muted = pMuted; v.volume = pVol; }
  }, [pMuted, pVol]);
  return (
    <section className="bg-beige py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 relative overflow-hidden">
            <video
              ref={vidRef}
              src={partnershipVideo.url}
              loop
              muted
              playsInline
              preload="metadata"
              controls={false}
              disablePictureInPicture
              controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
              className="w-full h-full object-cover min-h-[440px]"
            />
            <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center gap-3 rounded-full border border-ivory/30 bg-noir/50 backdrop-blur px-3 py-2">
              <button
                type="button"
                onClick={() => { setPMuted((m) => !m); vidRef.current?.play().catch(() => {}); }}
                className="h-8 w-8 shrink-0 rounded-full text-ivory flex items-center justify-center hover:text-champagne transition-colors"
                aria-label={pMuted ? "Unmute film" : "Mute film"}
              >
                {pMuted ? (
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.5"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.5"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/></svg>
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={pVol}
                onChange={(e) => { const v = Number(e.target.value); setPVol(v); if (v > 0) setPMuted(false); }}
                className="flex-1 accent-champagne"
                aria-label="Volume"
              />
            </div>
          </div>
          <div className="lg:col-span-7 bg-noir text-ivory p-10 md:p-16 flex flex-col justify-center">
            <p className="eyebrow !text-champagne mb-6">— Partnership</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              Partner with a brand <em className="font-editorial italic text-champagne">built for scale</em>.
            </h2>
            <p className="mt-6 font-editorial text-xl text-ivory max-w-xl">
              Limited territories are open to qualified entrepreneurs across India. Our partnerships team will walk you through the brand, the model, and the journey.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to="/franchise" className="btn-gold">Explore the Franchise</Link>
              <a href="https://wa.me/919509502222" target="_blank" rel="noopener noreferrer" className="btn-ghost">WhatsApp Partnerships</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}