import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, Copy, HeartHandshake, Quote, ShieldCheck } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getContributionMessage } from "@/data/courses";
import { testimonials, trustInfo } from "@/data/trust";

const presets = [500, 1000, 2500, 5000] as const;
type PresetAmount = (typeof presets)[number];
type CopyField = "bank" | "ifsc";

export function CommunityStories() {
  return (
    <section className="bg-background" aria-labelledby="stories-title">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Testimonials</p>
            <h2 id="stories-title" className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Voices from our community
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            Stories of learners and hostel residents supported by SPCT in Indapur.
          </p>
        </div>

        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
          {testimonials.map((story) => (
            <article
              key={story.name}
              className="flex w-[275px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md lg:w-auto"
            >
              <div className="flex gap-2.5">
                <Quote aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
                <p className="text-sm leading-6 text-foreground/85">{story.story}</p>
              </div>
              <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <img
                  src={story.image}
                  alt={story.name}
                  className="h-11 w-11 shrink-0 rounded-xl border border-border object-cover object-top"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="truncate font-serif text-sm font-semibold text-brand-navy">{story.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{story.detail}</p>
                </div>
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

  function copyValue(field: CopyField, value: string, label: string) {
    if (!navigator.clipboard) {
      setCopyMessage("Clipboard access is unavailable here. Please select the text to copy.");
      return;
    }
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopiedField(field);
        setCopyMessage(`${label} copied.`);
      })
      .catch(() => {
        setCopiedField(null);
        setCopyMessage("Clipboard access is unavailable here. Please select the text to copy.");
      });
  }

  return (
    <section id="giving" className="bg-mist" aria-labelledby="giving-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_24px_75px_-45px_rgba(15,61,104,0.45)]">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-brand-navy p-6 text-primary-foreground sm:p-9 lg:p-11">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em]">
                <HeartHandshake aria-hidden="true" className="h-4 w-4" /> Direct support
              </p>
              <h2 id="giving-title" className="mt-5 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                Your gift keeps a student learning
              </h2>
              <p className="mt-4 text-base leading-7 text-primary-foreground/80">
                Help sustain vocational skilling, Kopivarchi Shala study centers, and SPCT Arogya Kendra medical aid in Indapur.
              </p>
              <div className="mt-7 flex items-start gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-4">
                <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary-foreground" />
                <p className="text-sm leading-6 text-primary-foreground/85">
                  <span className="font-bold text-primary-foreground">80G tax-exemption</span>
                  <br />
                  Donations to SPCT are eligible under Section 80G of the Income Tax Act. Contact the Trust for your receipt.
                </p>
              </div>
              <Link
                to="/donate"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary-foreground underline decoration-primary-foreground/50 underline-offset-4 hover:text-primary-foreground/85"
              >
                Open full Donate page <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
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
                    className={`rounded-full border px-4 py-2.5 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                      selectedPreset === preset
                        ? "border-brand-navy bg-brand-navy text-primary-foreground shadow-sm"
                        : "border-brand-navy/15 bg-surface text-brand-navy hover:-translate-y-0.5 hover:border-brand-navy/40"
                    }`}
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
                  className={`rounded-full border px-4 py-2.5 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                    selectedPreset === "custom"
                      ? "border-brand-navy bg-brand-navy text-primary-foreground shadow-sm"
                      : "border-brand-navy/15 bg-surface text-brand-navy hover:-translate-y-0.5 hover:border-brand-navy/40"
                  }`}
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
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {amount > 0 ? `Your ₹${amount.toLocaleString("en-IN")} can help` : "Your support can help"}
                </p>
                <p className="mt-2 font-serif text-xl font-semibold leading-8 text-brand-navy">{supportMessage}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={trustInfo.onlinePayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-crimson px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2"
                >
                  Donate Online <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setDialogOpen(true);
                    setCopyMessage("");
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-6 py-3 text-sm font-bold text-brand-navy transition duration-200 hover:bg-secondary"
                >
                  View Bank Details
                </button>
              </div>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">{trustInfo.bankDetails.verificationNote}</p>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg rounded-[1.5rem] border-border bg-surface p-6 sm:p-8">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-brand-navy">Bank transfer details</DialogTitle>
            <DialogDescription className="text-sm leading-6">
              {trustInfo.bankDetails.verificationNote}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 space-y-3">
            <div className="rounded-xl border border-border bg-mist p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Account Name</p>
              <p className="mt-1 font-semibold text-brand-navy">{trustInfo.bankDetails.accountName}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {trustInfo.bankDetails.bankName} · {trustInfo.bankDetails.branch} ({trustInfo.bankDetails.accountType})
              </p>
            </div>
            <CopyRow
              label="Account Number"
              value={trustInfo.bankDetails.accountNumber}
              copied={copiedField === "bank"}
              onCopy={() => copyValue("bank", trustInfo.bankDetails.accountNumber, "Account number")}
            />
            <CopyRow
              label="IFSC Code"
              value={trustInfo.bankDetails.ifsc}
              copied={copiedField === "ifsc"}
              onCopy={() => copyValue("ifsc", trustInfo.bankDetails.ifsc, "IFSC code")}
            />
            {copyMessage && (
              <p aria-live="polite" className="text-sm leading-6 text-muted-foreground">
                {copyMessage}
              </p>
            )}
            <a
              href={`tel:${trustInfo.phone}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/50 underline-offset-4"
            >
              Call {trustInfo.phone} to confirm &amp; request 80G receipt
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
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
