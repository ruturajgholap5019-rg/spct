import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, ChevronRight, Facebook, Globe, Instagram, Mail, MapPin, Menu, Phone, Youtube } from "lucide-react";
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

let transparentLogoTask: Promise<string> | null = null;

function getTransparentLogo(): Promise<string> {
  if (!transparentLogoTask) {
    transparentLogoTask = new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext("2d", { willReadFrequently: true });

        if (!context) {
          reject(new Error("Logo canvas is unavailable"));
          return;
        }

        context.drawImage(image, 0, 0);
        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;

        for (let index = 0; index < pixels.length; index += 4) {
          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];
          const whiteMatte = Math.min(red, green, blue);
          const matteAlpha = 255 - whiteMatte;
          const originalAlpha = pixels[index + 3];
          const alpha = Math.min(originalAlpha, matteAlpha);

          if (alpha < 6 || matteAlpha === 0) {
            pixels[index + 3] = 0;
            continue;
          }

          pixels[index] = Math.min(
            255,
            Math.round(((red - whiteMatte) * 255) / matteAlpha),
          );
          pixels[index + 1] = Math.min(
            255,
            Math.round(((green - whiteMatte) * 255) / matteAlpha),
          );
          pixels[index + 2] = Math.min(
            255,
            Math.round(((blue - whiteMatte) * 255) / matteAlpha),
          );
          pixels[index + 3] = alpha;
        }

        context.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      };
      image.onerror = () => reject(new Error("SPCT logo could not be loaded"));
      image.src = "/spct-logo.png";
    });
  }

  return transparentLogoTask;
}

function useTransparentLogo() {
  const [logoSrc, setLogoSrc] = useState("/spct-logo.png");

  useEffect(() => {
    let active = true;
    void getTransparentLogo()
      .then((source) => {
        if (active) setLogoSrc(source);
      })
      .catch(() => {
        // Keep the original logo visible if the browser cannot process the image.
      });

    return () => {
      active = false;
    };
  }, []);

  return logoSrc;
}

type NavRoute = "/about" | "/programs" | "/csr" | "/media" | "/contact";

const primaryLinks: { label: string; to: NavRoute }[] = [
  { label: "About SPCT", to: "/about" },
  { label: "CSR & Partnerships", to: "/csr" },
  { label: "Media", to: "/media" },
  { label: "Contact", to: "/contact" },
];

function TrustMark() {
  const logoSrc = useTransparentLogo();

  return (
    <Link to="/" className="flex min-w-0 items-center" aria-label="SPCT home">
      <span className="grid h-[68px] w-[152px] shrink-0 place-items-center overflow-hidden">
        <img
          src={logoSrc}
          alt="SPCT — Shankarrao Patil Charitable Trust"
          className="block h-full w-full object-contain"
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
        className="spct-nav-link group relative inline-flex items-center gap-1 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
            className="spct-nav-link group relative py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Home
          </Link>
          <Link
            to="/about"
            activeProps={{ className: "text-brand-navy" }}
            className="spct-nav-link group relative py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            About SPCT
          </Link>
          <ProgramsDropdown />
          {primaryLinks.slice(1).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-brand-navy" }}
              className="spct-nav-link group relative py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
  const logoSrc = useTransparentLogo();

  return (
    <footer className="border-t-[3px] border-brand-crimson bg-brand-navy text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-8 sm:px-6 lg:px-8 lg:pt-10">
        <div className="grid gap-x-9 gap-y-8 border-b border-primary-foreground/20 pb-8 md:grid-cols-2 lg:grid-cols-[1.22fr_0.7fr_1.15fr_0.95fr] lg:gap-8 lg:pb-9">
          <div>
            <div className="inline-flex aspect-[2.1] w-[200px] max-w-full overflow-hidden rounded-xl bg-[#f5f0e6] p-2 shadow-sm ring-1 ring-primary-foreground/15">
              <img
                src={logoSrc}
                alt="Shankarrao Patil Charitable Trust"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <p className="mt-3 max-w-sm text-sm leading-6 text-primary-foreground/75">
              Education, skills, healthcare and community initiatives rooted in Indapur.
            </p>
            <nav aria-label="SPCT social media" className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href="https://www.facebook.com/spctorg/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SPCT on Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition-colors hover:border-primary-foreground/60 hover:bg-primary-foreground/10"
              >
                <Facebook aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/shankarraopatilcharitabletrust/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SPCT on Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition-colors hover:border-primary-foreground/60 hover:bg-primary-foreground/10"
              >
                <Instagram aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com/@spctngo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SPCT on YouTube"
                className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition-colors hover:border-primary-foreground/60 hover:bg-primary-foreground/10"
              >
                <Youtube aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="https://www.spctngo.org"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SPCT website"
                className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition-colors hover:border-primary-foreground/60 hover:bg-primary-foreground/10"
              >
                <Globe aria-hidden="true" className="h-4 w-4" />
              </a>
            </nav>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/55">
              Explore
            </p>
            <h2 className="mt-1.5 font-serif text-lg font-semibold text-primary-foreground">
              Discover SPCT
            </h2>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid gap-2.5 text-sm text-primary-foreground/75"
            >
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
                Media
              </Link>
              <Link to="/contact" className="w-fit transition-colors hover:text-primary-foreground">
                Contact
              </Link>
              <Link to="/donate" className="w-fit font-semibold text-primary-foreground transition-colors hover:text-white">
                Donate / Get Involved <ArrowUpRight aria-hidden="true" className="ml-1 inline h-3.5 w-3.5" />
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/55">
              Find us
            </p>
            <h2 className="mt-2 font-serif text-xl font-semibold text-primary-foreground">
              Our offices
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-6 text-primary-foreground/75">
              <div>
                <p className="font-semibold text-primary-foreground">
                  {trustInfo.offices.indapur.title}
                </p>
                <p className="mt-1">{trustInfo.offices.indapur.address}</p>
                <a
                  href={trustInfo.offices.indapur.mapsQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-foreground underline decoration-brand-crimson underline-offset-4 transition-colors hover:text-white"
                >
                  <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                  View location
                  <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                </a>
              </div>
              <div className="border-t border-primary-foreground/15 pt-4">
                <p className="font-semibold text-primary-foreground">
                  {trustInfo.offices.pune.title}
                </p>
                <p className="mt-1">{trustInfo.offices.pune.address}</p>
                <a
                  href={trustInfo.offices.pune.mapsQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-foreground underline decoration-brand-crimson underline-offset-4 transition-colors hover:text-white"
                >
                  <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                  View location
                  <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/55">
              Speak with us
            </p>
            <h2 className="mt-2 font-serif text-xl font-semibold text-primary-foreground">
              Get in touch
            </h2>
            <p className="mt-4 text-sm text-primary-foreground/75">
              {trustInfo.contactPerson}
            </p>
            <a
              href={`tel:${trustInfo.phone}`}
              className="mt-3 flex w-fit items-center gap-2 text-sm font-semibold text-primary-foreground/90 transition-colors hover:text-white"
            >
              <Phone aria-hidden="true" className="h-4 w-4 text-brand-crimson" />
              {trustInfo.phoneDisplay}
            </a>
            <a
              href={`mailto:${trustInfo.email}`}
              className="mt-3 flex w-fit items-start gap-2 break-all text-sm font-semibold text-primary-foreground/90 transition-colors hover:text-white"
            >
              <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
              {trustInfo.email}
            </a>
            <a
              href={trustInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-primary-foreground/30 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:border-primary-foreground/60 hover:bg-primary-foreground/10"
            >
              WhatsApp Enquiry <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/contact"
              className="mt-3 flex w-fit items-center gap-1.5 text-sm font-semibold text-primary-foreground/75 underline decoration-brand-crimson underline-offset-4 transition-colors hover:text-primary-foreground"
            >
              Contact page <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {trustInfo.name} · Indapur, Maharashtra</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link to="/privacy-policy" className="transition-colors hover:text-primary-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-primary-foreground">
              Terms &amp; Conditions
            </Link>
            <a href="#top" className="inline-flex items-center gap-1 font-semibold text-primary-foreground/75 transition-colors hover:text-primary-foreground">
              Back to top <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
