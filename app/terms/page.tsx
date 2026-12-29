import { SiteHeader } from "@/components/site-header";

export const metadata = {
  title: "Terms of Use | Human Value Exchange",
  description: "Draft terms of use for the HVE website operated by HVE Global LTD."
};

export default function TermsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-[#10231e] px-6 py-20 text-[#f6f3ec] sm:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d7a85b]">Draft for review</p>
          <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">Terms of Use</h1>
          <p className="mt-8 text-lg leading-8 text-[#d7ded8]">
            Effective date: to be confirmed. These draft terms apply to the HVE website operated by HVE Global LTD.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-24">
        <article className="mx-auto max-w-3xl space-y-10 text-lg leading-8 text-[#536159]">
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Acceptance of terms</h2>
            <p className="mt-5">
              By using this website, you agree to these terms. If you do not agree, do not use the website.
            </p>
          </section>
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Website information</h2>
            <p className="mt-5">
              HVE provides educational and general information about Time, Physical, Mental, Social,
              and Financial Wealth. Website content is not a promise of availability, service outcomes,
              or individual results.
            </p>
          </section>
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Professional boundaries</h2>
            <p className="mt-5">
              HVE website content is not medical, mental health, financial, investment, insurance,
              tax, or legal advice. Consult an appropriately qualified professional before acting
              on information that requires professional guidance.
            </p>
          </section>
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Intellectual property</h2>
            <p className="mt-5">
              HVE materials, branding, and website content remain the property of HVE Global LTD
              or its licensors unless otherwise stated. No right or license is granted except for
              lawful personal use of the website.
            </p>
          </section>
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Acceptable use</h2>
            <p className="mt-5">
              You must not misuse this website, interfere with its operation, attempt unauthorized
              access, or use it in a manner that infringes applicable law or the rights of others.
            </p>
          </section>
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">External links</h2>
            <p className="mt-5">
              The website links to external services, including the HVE blog. HVE is not responsible
              for the content or practices of third-party websites.
            </p>
          </section>
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Limitation of liability</h2>
            <p className="mt-5">
              To the maximum extent permitted by applicable law, HVE Global LTD excludes liability
              for reliance on general website information or for loss resulting from use of the website.
              Specific contractual obligations may apply separately to paid engagements.
            </p>
          </section>
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Changes and contact</h2>
            <p className="mt-5">
              These terms are a draft and require legal review. HVE may update these terms by posting
              a revised version on this page. Questions can be sent to{" "}
              <a className="font-semibold text-[#10231e] underline" href="mailto:support@hveglobal.ca">support@hveglobal.ca</a>.
            </p>
          </section>
        </article>
      </section>
    </main>
  );
}
