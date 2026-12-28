import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  HeartPulse,
  Sprout,
} from "lucide-react";

import { programmeGroups } from "@/data/programme-content";

const areaIcons = {
  education: BookOpen,
  skills: BriefcaseBusiness,
  healthcare: HeartPulse,
  community: Sprout,
};

const areaSummaries = {
  education: "Learning support and educational opportunities.",
  skills: "Vocational and practical skills for future opportunities.",
  healthcare: "Medical assistance and rural health outreach.",
  community: "Farmer awareness and community initiatives.",
};

export function OurWorkSection() {
  return (
    <section id="our-work" className="bg-background" aria-labelledby="work-title">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">Our work</p>
            <h2 id="work-title" className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Four areas. One community focus.
            </h2>
          </div>
          <Link to="/programs" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-brand-navy transition-colors hover:text-brand-crimson">
            All programmes <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {programmeGroups.map((group, index) => {
            const Icon = areaIcons[group.id];
            return (
              <Link key={group.id} to="/programs" hash={group.id} className="group flex min-h-[190px] flex-col rounded-2xl border border-border bg-surface p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-brand-navy/25 hover:shadow-[0_16px_34px_-26px_rgba(16,54,94,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tabular-nums text-muted-foreground">0{index + 1}</span>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-mist text-brand-navy transition-colors duration-200 group-hover:bg-brand-navy group-hover:text-primary-foreground">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-brand-navy">{group.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{areaSummaries[group.id]}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-bold text-brand-navy">
                  Explore <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
