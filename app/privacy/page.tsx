import { SiteHeader } from "@/components/site-header";

export const metadata = {
  title: "Privacy Policy | Human Value Exchange",
  description: "Draft privacy information for HVE Global LTD and the humanvalueexchange.com website."
};

export default function PrivacyPage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-[#10231e] px-6 py-20 text-[#f6f3ec] sm:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d7a85b]">Draft for review</p>
          <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">Privacy Policy</h1>
          <p className="mt-8 text-lg leading-8 text-[#d7ded8]">
            Effective date: December 29, 2027. HVE Global LTD is the entity responsible for this website.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-24">
        <article className="mx-auto max-w-3xl space-y-10 text-lg leading-8 text-[#536159]">
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Website data practices</h2>
            <p className="mt-5">
              The website is a static informational site hosted through GitHub Pages. It does not operate
              a visitor registration account system or submit form data to an HVE database.
            </p>
            <p className="mt-5">
              Inquiry forms prepare an email in the visitor&apos;s email application. The website does not receive
              or store the information entered by that visitor unless the visitor chooses to send the email.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Analytics</h2>
            <p className="mt-5">
              This website is prepared to use privacy-first Umami analytics. When configured, Umami may
              receive page-view and referral information and page-event information for actions such as
              assessment, workshop inquiry, and support-contact clicks.
            </p>
            <p className="mt-5">
              HVE does not intentionally send names, email addresses, message content, or other personally
              identifiable information in Umami event names or event data. Analytics configuration and
              retention settings must be reviewed when Umami Cloud is enabled.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Cookies and local storage</h2>
            <p className="mt-5">
              The accessibility toggle stores a reading-preference value in the visitor&apos;s browser local storage.
              It is used only to remember that preference.
            </p>
            <p className="mt-5">
              Umami Cloud&apos;s cookie behavior and any other third-party scripts or cookies are not finalized
              until the analytics account and its settings are confirmed. The final policy must be updated
              with the selected Umami mode and confirmed retention practices.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Email and general inquiries</h2>
            <p className="mt-5">
              General inquiries are handled through <a className="font-semibold text-[#10231e] underline" href="mailto:info@hveglobal.ca">info@hveglobal.ca</a>.
              Product and service support inquiries are handled through <a className="font-semibold text-[#10231e] underline" href="mailto:support@hveglobal.ca">support@hveglobal.ca</a>.
              Information sent by email is subject to the practices of HVE Global LTD and the email provider used.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Hosting and external services</h2>
            <p className="mt-5">
              GitHub Pages serves website files and may receive standard technical connection information.
              The website may load the OpenDyslexic font from jsDelivr. The HVE blog is a separate site
              and is governed by its own privacy practices.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Information for legal review</h2>
            <p className="mt-5">
              The following items require confirmation by Hans and an appropriate legal reviewer:
              whether Umami Cloud is enabled, the analytics region and data retention period, the applicable
              jurisdiction and effective date, email retention and deletion practices, hosting log retention,
              and the identity of any additional data processors.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Contact</h2>
            <p className="mt-5">
              Privacy questions can be sent to <a className="font-semibold text-[#10231e] underline" href="mailto:support@hveglobal.ca">support@hveglobal.ca</a>.
            </p>
          </section>
        </article>
      </section>
    </main>
  );
}
