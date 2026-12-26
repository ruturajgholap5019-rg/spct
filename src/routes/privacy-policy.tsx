import { createFileRoute } from "@tanstack/react-router";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [{ title: "Privacy Policy | Shankarrao Patil Charitable Trust" }],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${trustInfo.name} handles enquiries, donor information, and website communication.`}
      />
      <section className="bg-background">
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-7 text-muted-foreground sm:px-6 lg:px-8">
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit an enquiry or CSR form, we collect only the contact details you voluntarily provide (such as name, email, phone number, and message) to respond to your request.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">2. Use of Information</h2>
            <p className="mt-2">
              Information is used solely for responding to course enquiries, CSR partnership discussions, volunteering, or issuing 80G donation receipts. SPCT does not sell or rent personal information to third parties.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">3. Contact for Privacy Questions</h2>
            <p className="mt-2">
              For any questions or corrections regarding your details, please contact {trustInfo.contactPerson} at {trustInfo.email} or {trustInfo.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
