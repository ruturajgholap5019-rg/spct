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
        description={`How ${trustInfo.name} handles information shared through website enquiries.`}
      />
      <section className="bg-background">
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-7 text-muted-foreground sm:px-6 lg:px-8">
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">
              1. Website Enquiries
            </h2>
            <p className="mt-2">
              The Contact and CSR enquiry forms on this website prepare a message in the visitor's
              default email application. The website does not submit those form entries to a
              website database or send them to SPCT by itself. The visitor must review and send the
              email. If the email is sent, the information is transmitted through the visitor's
              email service and delivered to the Trust's email account.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">
              2. Information Shared by Email or Phone
            </h2>
            <p className="mt-2">
              Information that you choose to share directly with SPCT by email, phone or WhatsApp
              may be used to respond to your enquiry or continue the conversation you initiated.
              Please avoid sending sensitive personal or financial information unless the Trust
              has specifically requested it through an appropriate channel.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">
              3. Contact for Privacy Questions
            </h2>
            <p className="mt-2">
              For questions or corrections regarding information you have shared with the Trust,
              please contact {trustInfo.contactPerson} at {trustInfo.email} or {trustInfo.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
