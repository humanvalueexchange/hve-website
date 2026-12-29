import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata = {
  title: "Support | Human Value Exchange",
  description: "HVE support for corporate inquiries and HVE products and services."
};

export default function SupportPage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-[#10231e] px-6 py-24 text-[#f6f3ec] sm:py-32">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d7a85b]">HVE Support</p>
          <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">Support for HVE inquiries.</h1>
          <p className="mt-8 max-w-3xl text-xl leading-8 text-[#d7ded8]">
            HVE Global LTD provides support for corporate inquiries and HVE products and services.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <article className="rounded-2xl border border-[#d8ddd5] bg-white p-7 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b27a32]">Product and service support</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#10231e]">For HVE products and services</h2>
            <p className="mt-5 leading-7 text-[#536159]">
              Contact HVE about assessments, workshops, services, educational offerings, and existing HVE engagements.
            </p>
            <a
              className="mt-7 inline-block rounded-full bg-[#10231e] px-6 py-3 font-semibold text-white transition hover:bg-[#24483a]"
              data-umami-event="support_contact_click"
              href="mailto:support@hveglobal.ca"
            >
              support@hveglobal.ca
            </a>
          </article>

          <article className="rounded-2xl border border-[#d8ddd5] bg-white p-7 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#44705c]">General inquiries</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#10231e]">For general HVE questions</h2>
            <p className="mt-5 leading-7 text-[#536159]">
              Use this address for general information and inquiries that are not product or service support requests.
            </p>
            <a
              className="mt-7 inline-block rounded-full border border-[#10231e] px-6 py-3 font-semibold text-[#10231e] transition hover:bg-[#10231e] hover:text-white"
              href="mailto:info@hveglobal.ca"
            >
              info@hveglobal.ca
            </a>
          </article>
        </div>
      </section>

      <section className="bg-[#dce8df] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[#10231e] sm:text-4xl">Corporate inquiries</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#536159]">
            Organizations can contact HVE support for information about corporate workshops, assessments,
            services, or an existing HVE product or service engagement.
          </p>
          <Link className="mt-8 inline-block font-semibold text-[#10231e] hover:text-[#b27a32]" href="/work-with-us">
            Explore working with HVE →
          </Link>
        </div>
      </section>
    </main>
  );
}
