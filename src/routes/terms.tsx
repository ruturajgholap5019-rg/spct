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
        description={`Terms governing the use of the ${trustInfo.name} website and programme information.`}
      />
      <section className="bg-background">
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-7 text-muted-foreground sm:px-6 lg:px-8">
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">
              1. Programme and Course Information
            </h2>
            <p className="mt-2">
              Programme descriptions and course titles on this website are provided for general
              information. The inclusion of a programme or course does not confirm that it is
              currently operating or open for admission. Batch schedules, eligibility, duration,
              fees, certification and service availability must be confirmed directly with the
              Trust before making an application or travel plan.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">
              2. Donations and Payment Information
            </h2>
            <p className="mt-2">
              Visitors should contact {trustInfo.name} to confirm the current donation method,
              beneficiary details and applicable tax documentation before transferring funds.
              Do not rely on bank or payment instructions unless they have been confirmed directly
              by the Trust. Any proposed use of a contribution should be agreed with the Trust;
              website programme descriptions do not represent a guaranteed allocation of a
              particular donation amount.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">
              3. Website Enquiries
            </h2>
            <p className="mt-2">
              The Contact and CSR forms prepare an email in the visitor's email application. They
              do not submit information to a website database. The visitor must review and send
              the email and should confirm that the message has been sent from their email account.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">4. Contact</h2>
            <p className="mt-2">
              {trustInfo.name}, {trustInfo.offices.indapur.address}. Phone: {trustInfo.phoneDisplay} ·
              Email: {trustInfo.email}.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
