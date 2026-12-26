import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, ChevronRight, Facebook, Globe, Instagram, Mail, Menu, Phone, Youtube } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { programmeDetails } from "@/data/programme-content";
import { trustInfo } from "@/data/trust";

const currentYear = new Date().getFullYear();

type NavRoute = "/about" | "/programs" | "/csr" | "/media" | "/contact";

const primaryLinks: { label: string; to: NavRoute }[] = [
  { label: "About SPCT", to: "/about" },
  { label: "CSR & Partnerships", to: "/csr" },
  { label: "Stories & Media", to: "/media" },
  { label: "Contact", to: "/contact" },
];

function TrustMark() {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="SPCT home">
      <span className="grid h-12 w-28 shrink-0 place-items-center overflow-hidden">
        <img
          src="/spct-logo.png"
          alt="SPCT — Shankarrao Patil Charitable Trust"
          className="block max-h-12 w-full max-w-[9rem] object-contain"
        />
      </span>
    </Link>
  );
}

function ProgramsDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className="group relative inline-flex items-center gap-1 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Our Work
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 transition-transform duration-150 ${open ? "rotate-180 text-brand-crimson" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Programs menu"
          className="absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border border-border bg-surface py-2 shadow-xl"
        >
          <Link
            to="/programs"
            onClick={() => setOpen(false)}
            role="menuitem"
            className="flex items-center justify-between px-4 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:bg-secondary"
          >
            <span>All Programme Areas &amp; Courses</span>
            <ChevronRight aria-hidden="true" className="h-4 w-4 text-brand-crimson" />
          </Link>
          <div className="my-1 border-t border-border" />
          {programmeDetails.map((program) => (
            <Link
              key={program.slug}
              to="/programs/$slug"
              params={{ slug: program.slug }}
              onClick={() => setOpen(false)}
              role="menuitem"
              className="flex items-center justify-between px-4 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-secondary hover:text-brand-navy"
            >
              <span>{program.title}</span>
              <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-muted-foreground" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  return (
    <header id="top" className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
        <TrustMark />

        <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
          <Link
            to="/"
            activeProps={{ className: "text-brand-navy" }}
            className="group relative py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Home
          </Link>
          <Link
            to="/about"
            activeProps={{ className: "text-brand-navy" }}
            className="group relative py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            About SPCT
          </Link>
          <ProgramsDropdown />
          {primaryLinks.slice(1).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-brand-navy" }}
              className="group relative py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <a
            href={`tel:${trustInfo.phone}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy transition-colors hover:text-brand-crimson"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            {trustInfo.phone}
          </a>
          <Link
            to="/donate"
            className="inline-flex items-center gap-2 rounded-full bg-brand-crimson px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2"
          >
            Donate / Get Involved <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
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
          <SheetContent side="right" className="w-[min(22rem,90vw)] overflow-y-auto bg-surface px-6">
            <SheetHeader className="mb-6 text-left">
              <SheetTitle className="font-serif text-2xl text-brand-navy">SPCT</SheetTitle>
              <SheetDescription>Explore our programs, courses, media, and ways to support Indapur families.</SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <SheetClose asChild>
                <Link
                  to="/"
                  className="rounded-xl px-3 py-2.5 font-semibold text-foreground transition-colors hover:bg-secondary hover:text-brand-navy"
                >
                  Home
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  to="/about"
                  className="rounded-xl px-3 py-2.5 font-semibold text-foreground transition-colors hover:bg-secondary hover:text-brand-navy"
                >
                  About SPCT
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  to="/programs"
                  className="rounded-xl px-3 py-2.5 font-semibold text-foreground transition-colors hover:bg-secondary hover:text-brand-navy"
                >
                  Our Work
                </Link>
              </SheetClose>
              <div className="ml-3 flex flex-col border-l border-border pl-3">
                {programmeDetails.map((program) => (
                  <SheetClose asChild key={program.slug}>
                    <Link
                      to="/programs/$slug"
                      params={{ slug: program.slug }}
                      className="rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-brand-navy"
                    >
                      {program.title}
                    </Link>
                  </SheetClose>
                ))}
              </div>
              {primaryLinks.slice(1).map((item) => (
                <SheetClose asChild key={item.to}>
                  <Link
                    to={item.to}
                    className="rounded-xl px-3 py-2.5 font-semibold text-foreground transition-colors hover:bg-secondary hover:text-brand-navy"
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <a
              href={`tel:${trustInfo.phone}`}
              className="mt-6 flex items-center gap-3 rounded-xl bg-secondary px-4 py-3 font-semibold text-brand-navy"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              {trustInfo.phone}
            </a>
            <SheetClose asChild>
              <Link
                to="/donate"
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand-crimson px-5 py-3 font-bold text-primary-foreground"
              >
                Donate / Get Involved <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-brand-navy text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid gap-10 border-b border-primary-foreground/20 pb-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.2fr_1fr] lg:gap-9">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl bg-white px-3 py-2">
                <img
                  src="/spct-logo.png"
                  alt="SPCT — Shankarrao Patil Charitable Trust"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-serif text-xl font-semibold">{trustInfo.name}</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-primary-foreground/75">
              Supporting education, skills, healthcare and community initiatives across Indapur through programmes and activities documented by the Trust.
            </p>
            <p className="mt-4 font-serif text-lg text-primary-foreground">{trustInfo.sanskritMotto}</p>
            <nav aria-label="SPCT social media" className="mt-6 flex flex-wrap items-center gap-3">
              <a href="https://www.facebook.com/spctorg/" target="_blank" rel="noopener noreferrer" aria-label="SPCT on Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition-colors hover:bg-primary-foreground/10"><Facebook aria-hidden="true" className="h-4 w-4" /></a>
              <a href="https://www.instagram.com/shankarraopatilcharitabletrust/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="SPCT on Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition-colors hover:bg-primary-foreground/10"><Instagram aria-hidden="true" className="h-4 w-4" /></a>
              <a href="https://www.youtube.com/@spctngo" target="_blank" rel="noopener noreferrer" aria-label="SPCT on YouTube" className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition-colors hover:bg-primary-foreground/10"><Youtube aria-hidden="true" className="h-4 w-4" /></a>
              <a href="https://www.spctngo.org" target="_blank" rel="noopener noreferrer" aria-label="SPCT website" className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition-colors hover:bg-primary-foreground/10"><Globe aria-hidden="true" className="h-4 w-4" /></a>
            </nav>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-4 grid gap-2.5 text-sm text-primary-foreground/75">
              <Link to="/" className="w-fit transition-colors hover:text-primary-foreground">
                Home
              </Link>
              <Link to="/about" className="w-fit transition-colors hover:text-primary-foreground">
                About SPCT
              </Link>
              <Link to="/programs" className="w-fit transition-colors hover:text-primary-foreground">
                Our Work
              </Link>
              <Link to="/csr" className="w-fit transition-colors hover:text-primary-foreground">
                CSR &amp; Partnerships
              </Link>
              <Link to="/media" className="w-fit transition-colors hover:text-primary-foreground">
                Stories &amp; Media
              </Link>
              <Link to="/contact" className="w-fit transition-colors hover:text-primary-foreground">
                Contact
              </Link>
              <Link to="/donate" className="w-fit transition-colors hover:text-primary-foreground">
                Donate / Get Involved
              </Link>
            </nav>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold">Our offices</h2>
            <div className="mt-4 space-y-4 text-sm leading-6 text-primary-foreground/75">
              <p>
                <span className="block font-semibold text-primary-foreground">{trustInfo.offices.indapur.title}</span>
                {trustInfo.offices.indapur.address}
              </p>
              <p>
                <span className="block font-semibold text-primary-foreground">{trustInfo.offices.pune.title}</span>
                {trustInfo.offices.pune.address}
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold">Direct contact</h2>
            <p className="mt-4 text-sm text-primary-foreground/75">{trustInfo.contactPerson}</p>
            <a
              href={`tel:${trustInfo.phone}`}
              className="mt-2 flex w-fit items-center gap-2 text-sm font-semibold hover:text-primary-foreground"
            >
              <Phone aria-hidden="true" className="h-4 w-4" /> {trustInfo.phone}
            </a>
            <a
              href={`mailto:${trustInfo.email}`}
              className="mt-2 flex w-fit items-center gap-2 text-sm font-semibold hover:text-primary-foreground"
            >
              <Mail aria-hidden="true" className="h-4 w-4" /> {trustInfo.email}
            </a>
            <a
              href={trustInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              WhatsApp Enquiry <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {trustInfo.name} · Indapur, Maharashtra</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-primary-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-primary-foreground">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
