import { createFileRoute } from "@tanstack/react-router";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [{ title: "Terms & Conditions | Shankarrao Patil Charitable Trust" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`Terms governing the use of the ${trustInfo.name} website and program enquiries.`}
      />
      <section className="bg-background">
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-7 text-muted-foreground sm:px-6 lg:px-8">
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">1. Program &amp; Course Information</h2>
            <p className="mt-2">
              Course schedules, eligibility criteria, batch availability, and scholarship coverage may vary by intake or government scheme guidelines. Please confirm current batch details directly with the Trust office.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">2. Donations &amp; 80G Receipts</h2>
            <p className="mt-2">
              Please verify bank transfer details directly with {trustInfo.name} before remitting funds and share your transaction details with the Trust office to receive an official 80G receipt.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">3. Contact</h2>
            <p className="mt-2">
              {trustInfo.name}, {trustInfo.offices.indapur.address}. Phone: {trustInfo.phoneDisplay} · Email: {trustInfo.email}.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
