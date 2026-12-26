import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Menu, Phone } from "lucide-react";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigation = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Programs", href: "#programs" },
  { label: "CSR & Donate", href: "#giving" },
  { label: "Contact", href: "#contact" },
];

function TrustMark() {
  const [logoAvailable, setLogoAvailable] = useState(false);

  return (
    <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="SPCT home">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl bg-brand-navy text-primary-foreground shadow-sm">
        {!logoAvailable && (
          <svg aria-hidden="true" viewBox="0 0 36 36" className="h-7 w-7">
            <path d="M8 26V10h3l12 11V10h4v16h-3L12 15v11z" fill="currentColor" />
            <circle cx="28" cy="8" r="3" fill="var(--brand-crimson)" />
          </svg>
        )}
        <img
          src="/spct-logo.png"
          alt=""
          className={`absolute inset-0 h-full w-full object-contain p-1 ${logoAvailable ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setLogoAvailable(true)}
          onError={() => setLogoAvailable(false)}
        />
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block font-serif text-lg font-bold tracking-[0.04em] text-brand-navy">SPCT</span>
        <span className="mt-0.5 block max-w-48 text-[11px] leading-4 text-muted-foreground sm:text-xs">
          Shankarrao Patil Charitable Trust
        </span>
      </span>
    </Link>
  );
}

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {navigation.map((item) => (
        <a
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className="group relative py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {item.label}
          <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-brand-crimson transition-transform duration-200 group-hover:scale-x-100" />
        </a>
      ))}
    </>
  );
}

export function SiteHeader() {
  return (
    <header id="top" className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
        <TrustMark />

        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
          <NavigationLinks />
        </nav>

        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <a
            href="tel:7057633555"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy transition-colors hover:text-brand-crimson"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            7057633555
          </a>
          <a
            href="#giving"
            className="inline-flex items-center gap-2 rounded-full bg-brand-crimson px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2"
          >
            Donate / CSR <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <button
              type="button"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-surface text-brand-navy transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:hidden"
              aria-label="Open navigation menu"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(22rem,90vw)] bg-surface px-6">
            <SheetHeader className="mb-7 text-left">
              <SheetTitle className="font-serif text-2xl text-brand-navy">SPCT</SheetTitle>
              <SheetDescription>Find a program, course or way to support Indapur families.</SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navigation.map((item) => (
                <SheetClose asChild key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-xl px-3 py-3 font-semibold text-foreground transition-colors hover:bg-secondary hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.label}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <a
              href="tel:7057633555"
              className="mt-6 flex items-center gap-3 rounded-xl bg-secondary px-4 py-3 font-semibold text-brand-navy"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              7057633555
            </a>
            <SheetClose asChild>
              <a
                href="#giving"
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand-crimson px-5 py-3 font-bold text-primary-foreground"
              >
                Donate / CSR <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-brand-navy text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid gap-10 border-b border-primary-foreground/20 pb-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.2fr_1fr] lg:gap-9">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-primary-foreground/25 bg-primary-foreground/10 font-serif text-lg font-bold">
                SP
              </span>
              <span className="font-serif text-xl font-semibold">Shankarrao Patil Charitable Trust</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-primary-foreground/75">
              Education, skills and care for families across Indapur. Carrying a cooperative legacy forward through practical community support.
            </p>
            <p className="mt-4 font-serif text-lg text-primary-foreground">कर्मास्माभिस्थिनोति</p>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold">Quick navigation</h2>
            <nav aria-label="Footer navigation" className="mt-4 grid gap-2.5 text-sm text-primary-foreground/75">
              {navigation.map((item) => (
                <a key={item.href} href={item.href} className="w-fit transition-colors hover:text-primary-foreground">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold">Our offices</h2>
            <div className="mt-4 space-y-4 text-sm leading-6 text-primary-foreground/75">
              <p>
                <span className="block font-semibold text-primary-foreground">Indapur Operational Office</span>
                Pune–Solapur Old Highway, Near SBI Bank, Indapur 413106
              </p>
              <p>
                <span className="block font-semibold text-primary-foreground">Pune Registered Office</span>
                Bhosalenagar, Pune 411007
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold">Direct contact</h2>
            <p className="mt-4 text-sm text-primary-foreground/75">Mr. Tushar Ranjankar</p>
            <a href="tel:7057633555" className="mt-2 flex w-fit items-center gap-2 text-sm font-semibold hover:text-primary-foreground">
              <Phone aria-hidden="true" className="h-4 w-4" /> 7057633555
            </a>
            <a href="mailto:secretaryspct@gmail.com" className="mt-2 flex w-fit items-center gap-2 text-sm font-semibold hover:text-primary-foreground">
              <MapPin aria-hidden="true" className="h-4 w-4" /> secretaryspct@gmail.com
            </a>
            <a
              href="#top"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground/75 transition-colors hover:text-primary-foreground"
            >
              Back to top <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Shankarrao Patil Charitable Trust</p>
          <p>Indapur, Maharashtra</p>
        </div>
      </div>
    </footer>
  );
}