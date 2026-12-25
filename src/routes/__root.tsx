import schemaMatrix from "@/components/schema-matrix.json";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";
import { getAnalyticsId } from "@/lib/analytics.functions";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: () => getAnalyticsId(),
  head: ({ loaderData }) => ({
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(schemaMatrix.siteWide) },
      ...(loaderData?.id
        ? [
            { src: `https://www.googletagmanager.com/gtag/js?id=${loaderData.id}`, async: true },
            {
              children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('set','developer_id.dZjgwMW',true);gtag('js',new Date());gtag('config','${loaderData.id}');`,
            },
          ]
        : []),
    ],
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "JLD — India's Next Luxury Salon Destination" },
      { name: "description", content: "Jean Louis David brings 65 years of French salon heritage to India. Experience luxury hair services or partner with us to own a JLD franchise." },
      { name: "author", content: "JLD" },
      { property: "og:title", content: "JLD — India's Next Luxury Salon Destination" },
      { property: "og:description", content: "Jean Louis David brings 65 years of French salon heritage to India. Experience luxury hair services or partner with us to own a JLD franchise." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://jeanlouisdavid.in/" },
      { property: "og:site_name", content: "JLD — Jean Louis David" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "JLD — India's Next Luxury Salon Destination" },
      { name: "twitter:description", content: "Jean Louis David brings 65 years of French salon heritage to India. Experience luxury hair services or partner with us to own a JLD franchise." },
      { name: "robots", content: "index, follow" },
      { name: "google-site-verification", content: "wSJkRKz3ShwsdWC8zlf0WXTiT1A4bOnyUd6hjRG5nb0" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
        router.invalidate();
        if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
      }
    });
    return () => subscription.unsubscribe();
  }, [queryClient, router]);

  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
      <Toaster position="bottom-right" richColors />
    </QueryClientProvider>
  );
}

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/lookbook", label: "Lookbook" },
  { to: "/services", label: "Services" },
  { to: "/outlets", label: "Outlets" },
  { to: "/partners", label: "Partners" },
  { to: "/franchise", label: "Franchise" },
  { to: "/contact", label: "Contact" },
] as const;

function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ivory/95 backdrop-blur-md py-3 border-b border-champagne/20" : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-10">
        <Link to="/" className="flex items-baseline gap-2">
          <span className={`font-display text-2xl tracking-wider ${scrolled ? "text-noir" : "text-ivory"}`}>JLD</span>
          <span className={`font-display italic text-sm tracking-[0.3em] hidden sm:inline xl:hidden 2xl:inline ${scrolled ? "text-brown" : "text-champagne"}`}>Jean Louis David</span>
        </Link>
        <nav className="hidden xl:flex items-center gap-5 2xl:gap-10">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`${scrolled ? "text-brown hover:text-noir" : "text-ivory/90 hover:text-champagne"} text-[0.7rem] uppercase tracking-[0.28em] transition-colors`}
              activeProps={{ className: `${scrolled ? "text-noir" : "text-champagne"} text-[0.7rem] uppercase tracking-[0.28em]` }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden xl:flex items-center gap-3">
          <Link to="/contact" className="btn-gold !py-3 !px-6 !text-[0.65rem]">Book</Link>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className={`xl:hidden text-2xl ${scrolled ? "text-noir" : "text-ivory"}`}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div className="xl:hidden bg-ivory border-t border-champagne/30 px-6 py-6 max-h-[calc(100dvh-100px)] overflow-y-auto">
          <nav className="flex flex-col gap-5">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="text-noir text-sm uppercase tracking-[0.28em]"
              >
                {n.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-gold mt-2">
              Book Appointment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-noir text-ivory">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-20">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="font-display text-2xl tracking-wider">JLD</span>
              <span className="font-display italic text-champagne text-sm tracking-[0.3em]">Jean Louis David</span>
            </div>
            <p className="font-editorial text-xl text-ivory/90 leading-relaxed">
              A house of beauty, built for the modern connoisseur and the visionary entrepreneur.
            </p>
          </div>
          <div>
            <h4 className="eyebrow !text-champagne mb-5">Explore</h4>
            <ul className="space-y-3 text-base text-ivory/90">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="hover:text-champagne transition-colors">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="eyebrow !text-champagne mb-5">Connect</h4>
            <ul className="space-y-3 text-base text-ivory/90">
              <li><a href="tel:+918951720423" className="hover:text-champagne transition-colors">+91 89517 20423</a></li>
              <li><a href="mailto:info@jeanlouisdavid.in" className="hover:text-champagne transition-colors">info@jeanlouisdavid.in</a></li>
              <li className="pt-2 border-t border-ivory/20">
                <address className="not-italic">
                  Site No 2026, 1st Sector, 5th Cross,<br />
                  27th Main Road, HSR Layout,<br />
                  Bengaluru, Karnataka 560102
                </address>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="eyebrow !text-champagne mb-5">Newsletter</h4>
            <p className="text-base text-ivory/90 mb-4">Editorials, openings, invitations.</p>
            <form className="flex border-b border-ivory/30">
              <input
                type="email"
                placeholder="Your email"
                className="bg-transparent text-sm py-2 flex-1 outline-none placeholder:text-ivory/40"
              />
              <button type="button" className="text-champagne text-xs tracking-widest">→</button>
            </form>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-ivory/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-ivory/50">
          <p>© {new Date().getFullYear()} JLD · Jean Louis David. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase">A house of quiet luxury</p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919509502222"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-champagne text-noir flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      aria-label="WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.5-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5s-.6-1.4-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2 0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4 0-.1-.2-.2-.5-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3.1 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z"/>
      </svg>
    </a>
  );
}
