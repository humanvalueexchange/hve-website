import { SiteHeader } from "@/components/site-header";

export const metadata = {
  title: "Accessibility | Human Value Exchange",
  description: "HVE website accessibility information and reading preferences."
};

export default function AccessibilityPage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-[#10231e] px-6 py-20 text-[#f6f3ec] sm:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d7a85b]">Access and inclusion</p>
          <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">Accessibility</h1>
          <p className="mt-8 max-w-3xl text-xl leading-8 text-[#d7ded8]">
            HVE aims to make the website understandable and usable across a range of devices and accessibility preferences.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-24">
        <article className="mx-auto max-w-3xl space-y-10 text-lg leading-8 text-[#536159]">
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Reading mode</h2>
            <p className="mt-5">
              The footer includes a Dyslexia-Friendly Reading Mode. It switches the website to the
              OpenDyslexic font and remembers the preference in browser local storage.
            </p>
          </section>
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Keyboard and motion</h2>
            <p className="mt-5">
              Links use visible keyboard focus styles, and the website respects reduced-motion preferences.
              The layout is responsive and uses semantic headings and navigation landmarks.
            </p>
          </section>
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Known limitations</h2>
            <p className="mt-5">
              This page records an accessibility commitment, not a completed formal audit or conformance
              certification. A formal accessibility review and assistive-technology testing should be
              completed before any conformance claim is made.
            </p>
          </section>
          <section>
            <h2 className="text-3xl font-semibold text-[#10231e]">Report an issue</h2>
            <p className="mt-5">
              To report a barrier or request accessible information, contact{" "}
              <a className="font-semibold text-[#10231e] underline" href="mailto:support@hveglobal.ca">support@hveglobal.ca</a>.
              Please include the page address and a description of the issue or content format requested.
            </p>
          </section>
        </article>
      </section>
    </main>
  );
}
