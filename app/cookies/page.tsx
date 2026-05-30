import SiteHeader from "../_components/marketing/SiteHeader";

export default function CookiePolicyPage() {
  return (
    <>
      <SiteHeader />

      <main className="max-w-3xl mx-auto px-4 py-16 space-y-10">
        <h1 className="text-3xl font-semibold tracking-tight">Cookie Policy</h1>
        <p className="text-sm text-slate-500">Last updated: 6 April 2026</p>

        <p>
          This Cookie Policy explains how Artefactry (“we”, “us”, “our”) uses cookies and similar
          technologies on artefactry.com.
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">1. What Are Cookies?</h2>
          <p>
            Cookies are small text files that are placed on your device when you visit a website.
            They are commonly used to make websites work, improve user experience, and collect
            information about how visitors use a site.
          </p>
          <p>
            Some cookies are essential for a website to function, while others are used for
            analytics, marketing, or advertising purposes.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">2. How We Use Cookies</h2>
          <p>Artefactry does not use tracking or marketing cookies.</p>
          <p>We do not use:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Advertising cookies</li>
            <li>Third‑party tracking cookies</li>
            <li>Cross‑site tracking</li>
            <li>Behavioural profiling cookies</li>
          </ul>
          <p>Our website is designed to work with minimal data collection.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">
            3. Analytics Without Cookies (Plausible Analytics)
          </h2>
          <p>
            We use Plausible Analytics to understand how our website is used and to improve its
            performance. Plausible Analytics is a privacy‑focused, cookie‑free analytics tool.
          </p>
          <p>This means:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>No cookies are used</li>
            <li>No personal data is stored</li>
            <li>No persistent identifiers are created</li>
            <li>IP addresses are not retained</li>
            <li>Data is collected in aggregate only</li>
            <li>Visitors are not tracked across websites or devices</li>
          </ul>
          <p>
            Because Plausible does not use cookies or store personal data, no cookie consent banner
            is required.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">4. What Data Is Collected for Analytics?</h2>
          <p>Plausible Analytics collects only limited, anonymised information, such as:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Page URLs visited</li>
            <li>Referring websites</li>
            <li>Browser and device type</li>
            <li>Approximate location (country or region only)</li>
          </ul>
          <p>This data cannot be used to identify you personally.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">5. Essential Cookies</h2>
          <p>
            Our website may use strictly necessary cookies that are required for core functionality,
            such as:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Security</li>
            <li>Page navigation</li>
            <li>Download delivery</li>
          </ul>
          <p>
            These cookies do not track you and cannot be disabled, as the website would not function
            properly without them.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">6. Managing Cookies</h2>
          <p>
            Since Artefactry does not use non‑essential cookies, there is no need to manage cookie
            preferences for analytics or marketing.
          </p>
          <p>
            You can still control cookies through your browser settings if you wish. Please note
            that disabling essential cookies may affect how the website functions.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">7. Changes to This Cookie Policy</h2>
          <p>
            We may update this Cookie Policy from time to time. Any changes will be posted on this
            page with an updated date.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">8. Contact Us</h2>
          <p>
            If you have any questions about this Cookie Policy or how we handle data, you can
            contact us at:
          </p>
          <p>
            Email: hello@artefactry.com
            <br />
            Website: https://artefactry.com
          </p>
        </section>
      </main>
    </>
  );
}
