import SiteHeader from "../_components/marketing/SiteHeader";

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />

      <main className="max-w-3xl mx-auto px-4 py-16 space-y-10">
        <h1 className="text-3xl font-semibold tracking-tight">Privacy Notice</h1>
        <p className="text-sm text-slate-500">Last updated: 6 April 2026</p>

        <p>
          Artefactry (“we”, “us”, “our”) respects your privacy and is committed to protecting your
          personal data. This privacy notice explains how we collect, use, store, and protect your
          information when you visit artefactry.com or purchase our downloadable templates for small
          to medium‑sized businesses.
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">1. Who We Are</h2>
          <p>Artefactry operates an online platform selling downloadable business templates.</p>
          <p>
            Website: https://artefactry.com
            <br />
            Email: hello@artefactry.com
          </p>
          <p>For the purposes of data protection law, Artefactry is the data controller.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">2. What Personal Data We Collect</h2>
          <p>We only collect data that is necessary to run our website and provide our products.</p>

          <h3 className="font-semibold">Information you provide directly</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Name</li>
            <li>Email address</li>
            <li>Billing address</li>
            <li>Purchase details</li>
            <li>Messages sent via contact forms or email</li>
            <li>Payment information (processed by Stripe)</li>
          </ul>
          <p>We do not store or process your full payment card details.</p>

          <h3 className="font-semibold">Information collected automatically</h3>
          <p>When you visit our website, we may collect:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>IP address (processed anonymously)</li>
            <li>Device type, browser, and operating system</li>
            <li>Pages visited and referral source</li>
            <li>Approximate location (country/region)</li>
          </ul>
          <p>This information is collected using privacy‑friendly analytics (see Section 6).</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">3. How We Use Your Data</h2>
          <p>We use your personal data to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Process purchases and deliver downloadable templates</li>
            <li>Send order confirmations and receipts</li>
            <li>Provide customer support</li>
            <li>Send marketing emails where you have opted in</li>
            <li>Improve our website and products</li>
            <li>Meet legal and accounting obligations</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">4. Lawful Bases for Processing</h2>
          <p>Under UK GDPR, we rely on the following lawful bases:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Contract</strong> – to fulfil purchases and provide digital products
            </li>
            <li>
              <strong>Legitimate interests</strong> – to operate and improve our business
            </li>
            <li>
              <strong>Legal obligation</strong> – for tax and accounting records
            </li>
            <li>
              <strong>Consent</strong> – for marketing emails and optional communications
            </li>
          </ul>
          <p>You may withdraw consent at any time.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">5. Email Marketing (MailerLite)</h2>
          <p>We use MailerLite to manage our email communications.</p>
          <p>MailerLite may process:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Your name</li>
            <li>Your email address</li>
            <li>Email engagement data (opens, clicks)</li>
          </ul>
          <p>
            Marketing emails are only sent if you have actively opted in, or where permitted under
            the UK “soft opt‑in” rules for existing customers.
          </p>
          <p>You can unsubscribe at any time using the link in our emails.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">6. Analytics (Plausible Analytics)</h2>
          <p>We use Plausible Analytics, a privacy‑focused analytics tool.</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>No cookies are used</li>
            <li>No personal data is stored</li>
            <li>IP addresses are not retained</li>
            <li>Data is collected in aggregate only</li>
            <li>Analytics data is hosted in the EU</li>
          </ul>
          <p>We use this information solely to understand website performance and improve user experience.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">7. Payments (Stripe)</h2>
          <p>Payments are processed securely by Stripe.</p>
          <p>Stripe may collect and process:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Name</li>
            <li>Billing address</li>
            <li>Payment method details</li>
            <li>Transaction information</li>
          </ul>
          <p>Artefactry does not store or process your full payment card details.</p>
          <p>
            Stripe may act as an independent data controller and will handle your information in
            accordance with its own privacy policy.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">8. Sharing Your Data</h2>
          <p>We only share your data with trusted service providers where necessary, including:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Stripe (payments)</li>
            <li>MailerLite (email communications)</li>
            <li>Website hosting and infrastructure providers</li>
            <li>Professional advisers (where legally required)</li>
          </ul>
          <p>We never sell your personal data.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">9. International Data Transfers</h2>
          <p>
            Some of our service providers may process data outside the UK. Where this occurs,
            appropriate safeguards such as standard contractual clauses are used to protect your
            data.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">10. Data Security</h2>
          <p>We take reasonable technical and organisational measures to protect your personal data, including:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Encrypted connections (HTTPS)</li>
            <li>Secure hosting</li>
            <li>Restricted access to personal data</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">11. Data Retention</h2>
          <p>We retain personal data only for as long as necessary:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Purchase and accounting records: up to 6 years</li>
            <li>Marketing data: until you unsubscribe</li>
            <li>Support enquiries: for as long as required to resolve them</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">12. Your Rights</h2>
          <p>Under UK GDPR, you have the right to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Access your personal data</li>
            <li>Request correction or deletion</li>
            <li>Object to or restrict processing</li>
            <li>Withdraw consent at any time</li>
            <li>Lodge a complaint with the Information Commissioner’s Office (ICO)</li>
          </ul>
          <p>To exercise your rights, contact hello@artefactry.com.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">13. Changes to This Privacy Notice</h2>
          <p>
            We may update this privacy notice from time to time. The latest version will always be
            available on this page.
          </p>
        </section>
      </main>
    </>
  );
}
