import { useState } from "react";
import { Check, Copy, HeartHandshake, Quote, ShieldCheck } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getContributionMessage } from "./data";

const stories = [
  {
    name: "Pratibha Sandeep Jain",
    detail: "28 · Widow supporting her daughter",
    story: "Tally course fees sponsored by SPCT.",
    initials: "PJ",
  },
  {
    name: "Priyanka Rajkumar Bansode",
    detail: "22 · Her father is unwell",
    story: "Studying Computer Hardware & Networking with Trust support.",
    initials: "PB",
  },
  {
    name: "Pruthviraj Navanath Waghmode",
    detail: "Hostel student from Karmala, Solapur",
    story: "Cricket, badminton, carrom & chess facilities.",
    initials: "PW",
  },
  {
    name: "Atul Maruti Aadlinge",
    detail: "Hostel student",
    story: "Safe pure drinking water filter facility.",
    initials: "AA",
  },
];

const presets = [500, 1000, 2500, 5000] as const;
type PresetAmount = (typeof presets)[number];
type CopyField = "bank" | "upi";

export function CommunityStories() {
  return (
    <section className="bg-background" aria-labelledby="stories-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Community voices</p>
            <h2 id="stories-title" className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Support that shows up in everyday life
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            These stories reflect the kinds of practical support shared by SPCT beneficiaries — from learning and hostel life to safe water.
          </p>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-2 md:gap-5">
          {stories.map((story, index) => (
            <article key={story.name} className="group relative overflow-hidden rounded-[1.5rem] border border-border bg-surface p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-7">
              <span className="absolute right-5 top-5 font-serif text-6xl leading-none text-brand-navy/10 transition-colors group-hover:text-brand-crimson/15" aria-hidden="true">“</span>
              <div className="flex items-start gap-4">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-serif text-sm font-bold ${index % 2 === 0 ? "bg-secondary text-brand-navy" : "bg-brand-navy/5 text-brand-navy"}`}>
                  {story.initials}
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-xl font-semibold leading-6 text-brand-navy">{story.name}</p>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">{story.detail}</p>
                </div>
              </div>
              <div className="mt-6 flex gap-3 border-t border-border pt-5">
                <Quote aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                <p className="max-w-xl text-base leading-7 text-foreground/85">{story.story}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GivingSupport() {
  const [selectedPreset, setSelectedPreset] = useState<PresetAmount | "custom">(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<CopyField | null>(null);
  const [copyMessage, setCopyMessage] = useState("");

  const amount = selectedPreset === "custom" ? Number(customAmount) || 0 : selectedPreset;
  const supportMessage = getContributionMessage(amount);

  const copyPlaceholder = (field: CopyField) => {
    const value = "To be confirmed by Shankarrao Patil Charitable Trust";
    if (!navigator.clipboard) {
      setCopyMessage("Clipboard access is unavailable here. Please select the placeholder text to copy it.");
      return;
    }
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopiedField(field);
        setCopyMessage("Placeholder copied. Please wait for verified details before making a transfer.");
      })
      .catch(() => {
        setCopiedField(null);
        setCopyMessage("Clipboard access is unavailable here. Please select the placeholder text to copy it.");
      });
  };

  return (
    <section id="giving" className="bg-mist" aria-labelledby="giving-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_24px_75px_-45px_rgba(15,61,104,0.45)]">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-brand-navy p-6 text-primary-foreground sm:p-9 lg:p-11">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em]">
                <HeartHandshake aria-hidden="true" className="h-4 w-4" /> Support with purpose
              </p>
              <h2 id="giving-title" className="mt-5 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                A small act of support can open a bigger door
              </h2>
              <p className="mt-4 text-base leading-7 text-primary-foreground/80">
                Help sustain student skilling, learning support and community medical aid in and around Indapur.
              </p>
              <div className="mt-7 flex items-start gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-4">
                <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary-foreground" />
                <p className="text-sm leading-6 text-primary-foreground/85">
                  <span className="font-bold text-primary-foreground">80G tax-exemption note</span><br />
                  The Trust is described as 80G tax-exempt. Please request the applicable receipt and details from SPCT.
                </p>
              </div>
              <p className="mt-5 text-xs leading-5 text-primary-foreground/65">
                Contribution examples are indicative, not a promise of a specific funded item or outcome.
              </p>
            </div>

            <div className="p-6 sm:p-9 lg:p-11">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-navy">Choose a contribution</p>
              <div role="group" aria-label="Contribution amount" className="mt-4 flex flex-wrap gap-2.5">
                {presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={selectedPreset === preset}
                    onClick={() => {
                      setSelectedPreset(preset);
                      setCopyMessage("");
                    }}
                    className={`rounded-full border px-4 py-2.5 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${selectedPreset === preset ? "border-brand-navy bg-brand-navy text-primary-foreground shadow-sm" : "border-brand-navy/15 bg-surface text-brand-navy hover:-translate-y-0.5 hover:border-brand-navy/40"}`}
                  >
                    ₹{preset.toLocaleString("en-IN")}
                  </button>
                ))}
                <button
                  type="button"
                  aria-pressed={selectedPreset === "custom"}
                  onClick={() => {
                    setSelectedPreset("custom");
                    setCopyMessage("");
                  }}
                  className={`rounded-full border px-4 py-2.5 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${selectedPreset === "custom" ? "border-brand-navy bg-brand-navy text-primary-foreground shadow-sm" : "border-brand-navy/15 bg-surface text-brand-navy hover:-translate-y-0.5 hover:border-brand-navy/40"}`}
                >
                  Custom
                </button>
              </div>

              {selectedPreset === "custom" && (
                <label className="mt-4 block max-w-xs text-sm font-semibold text-brand-navy">
                  Your amount (₹)
                  <input
                    type="number"
                    min="1"
                    step="1"
                    inputMode="numeric"
                    value={customAmount}
                    onChange={(event) => setCustomAmount(event.currentTarget.value)}
                    placeholder="Enter an amount"
                    className="mt-2 min-h-12 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground outline-hidden transition focus:border-brand-navy focus:ring-2 focus:ring-ring"
                  />
                </label>
              )}

              <div aria-live="polite" className="mt-6 rounded-2xl border border-brand-navy/10 bg-mist p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{amount > 0 ? `Your ₹${amount.toLocaleString("en-IN")} can help` : "Your support can help"}</p>
                <p className="mt-2 font-serif text-xl font-semibold leading-8 text-brand-navy">{supportMessage}</p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">Every contribution supports the Trust’s wider work; the exact need depends on current programs.</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDialogOpen(true);
                  setCopyMessage("");
                }}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-crimson px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2 sm:w-auto"
              >
                View Bank & UPI Details <ArrowRightIcon />
              </button>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">Bank and UPI fields are placeholders until verified details are supplied.</p>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg rounded-[1.5rem] border-border bg-surface p-6 sm:p-8">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-brand-navy">Bank & UPI details</DialogTitle>
            <DialogDescription className="text-sm leading-6">
              These fields are placeholders. Contact the Trust to confirm payment details before transferring any contribution.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 space-y-4">
            <div className="rounded-xl border border-border bg-mist p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Account name</p>
              <p className="mt-1 font-semibold text-brand-navy">Shankarrao Patil Charitable Trust</p>
            </div>
            <CopyRow
              label="Bank / Account / IFSC"
              value="To be confirmed by Shankarrao Patil Charitable Trust"
              copied={copiedField === "bank"}
              onCopy={() => copyPlaceholder("bank")}
            />
            <CopyRow
              label="UPI ID"
              value="To be confirmed by Shankarrao Patil Charitable Trust"
              copied={copiedField === "upi"}
              onCopy={() => copyPlaceholder("upi")}
            />
            {copyMessage && <p aria-live="polite" className="text-sm leading-6 text-muted-foreground">{copyMessage}</p>}
            <a href="tel:7057633555" className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/50 underline-offset-4">
              Call 7057633555 to confirm
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );

  function copyPlaceholder(field: CopyField) {
    copyPlaceholderValue(field);
  }

  function copyPlaceholderValue(field: CopyField) {
    const value = "To be confirmed by Shankarrao Patil Charitable Trust";
    if (!navigator.clipboard) {
      setCopyMessage("Clipboard access is unavailable here. Please select the placeholder text to copy it.");
      return;
    }
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopiedField(field);
        setCopyMessage("Placeholder copied. Please wait for verified details before making a transfer.");
      })
      .catch(() => {
        setCopiedField(null);
        setCopyMessage("Clipboard access is unavailable here. Please select the placeholder text to copy it.");
      });
  }
}

function CopyRow({
  label,
  value,
  copied,
  onCopy,
}: {
  label: string;
  value: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-surface p-4">
      <span className="min-w-0">
        <span className="block text-xs font-bold uppercase tracking-wide text-muted-foreground">{label}</span>
        <span className="mt-1 block break-words text-sm font-medium text-foreground">{value}</span>
      </span>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-brand-navy/15 px-3 text-sm font-bold text-brand-navy transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function ArrowRightIcon() {
  return <span aria-hidden="true" className="text-lg leading-none">→</span>;
}