import SiteHeader from "../_components/marketing/SiteHeader";

export default function TermsPage() {
  return (
    <>
      <SiteHeader />

      <main className="max-w-3xl mx-auto px-4 py-16 space-y-10">
        <h1 className="text-3xl font-semibold tracking-tight">Terms and Conditions</h1>
        <p className="text-sm text-slate-500">Last updated: 6 April 2026</p>

        <p>
          These Terms and Conditions (“Terms”) govern your use of artefactry.com and the purchase
          and use of digital templates sold by Artefactry (“we”, “us”, “our”). By accessing our
          website or purchasing any products, you agree to these Terms.
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">1. About Artefactry</h2>
          <p>
            Artefactry is an online platform providing downloadable templates for small to
            medium‑sized businesses.
          </p>
          <p>
            Website: https://artefactry.com
            <br />
            Contact email: hello@artefactry.com
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">2. Eligibility and Use</h2>
          <p>You must be at least 18 years old to use this website and purchase our products.</p>
          <p>
            You agree to use the website and our products only for lawful purposes and in accordance
            with these Terms.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">3. Digital Products</h2>
          <p>All products sold on artefactry.com are digital downloads.</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>No physical goods are shipped</li>
            <li>Access is provided electronically after successful payment</li>
            <li>File formats and contents are described on the product page</li>
          </ul>
          <p>
            It is your responsibility to ensure the product is suitable for your needs before
            purchasing.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">4. Prices and VAT</h2>
          <p>All prices are displayed in GBP (£).</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Prices are shown exclusive of VAT unless stated otherwise</li>
            <li>VAT is charged at the applicable UK rate and added at checkout</li>
            <li>You will receive a VAT‑compliant receipt or invoice after purchase</li>
          </ul>
          <p>
            We reserve the right to change prices at any time, but changes will not affect orders
            already placed.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">5. Payment</h2>
          <p>Payments are processed securely by Stripe.</p>
          <p>We do not store or process your full payment card details.</p>
          <p>Your purchase is complete only once payment has been successfully processed.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">6. Delivery of Digital Content</h2>
          <p>Once payment is confirmed, you will receive:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Immediate access to the digital template, or</li>
            <li>A download link sent by email</li>
          </ul>
          <p>
            If you experience issues accessing your purchase, please contact us at
            {" "}hello@artefactry.com.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">7. Right to Cancel and Refunds</h2>
          <p>
            Because our products are digital content, by completing a purchase you expressly consent
            to the immediate supply of digital content and acknowledge that you lose your statutory
            right to cancel once the download or access has begun.
          </p>
          <p>
            Refunds are therefore not provided, except where required by law (for example, if the
            digital content is faulty or not as described).
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">8. Intellectual Property and Licence</h2>
          <p>
            All templates, content, designs, and materials sold on artefactry.com are the
            intellectual property of Artefactry.
          </p>
          <p>
            When you purchase a template, you are granted a non‑exclusive, non‑transferable licence
            to use it within one business.
          </p>
          <p>You must not:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Resell, redistribute, or share the template</li>
            <li>Make templates available to third parties</li>
            <li>Claim ownership of the original template</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">9. No Legal or Professional Advice</h2>
          <p>
            Our templates are provided for general business use only. They do not constitute legal,
            financial, or professional advice. You are responsible for reviewing and adapting
            templates to suit your specific circumstances.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">10. Limitation of Liability</h2>
          <p>To the maximum extent permitted by law:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              We are not liable for any loss of profits, revenue, data, or business opportunities
              arising from use of our templates
            </li>
            <li>
              Our total liability for any claim relating to a product shall not exceed the amount
              paid for that product
            </li>
          </ul>
          <p>Nothing in these Terms limits liability where it cannot legally be limited.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">11. Website Availability</h2>
          <p>
            We aim to keep artefactry.com available at all times, but we do not guarantee
            uninterrupted access. We may suspend or withdraw the website temporarily for maintenance
            or technical reasons.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">12. Changes to Products or Terms</h2>
          <p>
            We may update product content, pricing, or these Terms and Conditions. The version
            published on the website at the time of purchase applies to that purchase.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">13. Privacy and Cookies</h2>
          <p>
            Your use of the website is also governed by our Privacy Notice and Cookie Policy. These
            form part of these Terms.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">14. Governing Law and Jurisdiction</h2>
          <p>These Terms are governed by the laws of England and Wales.</p>
          <p>
            Any disputes shall be subject to the exclusive jurisdiction of the courts of England and
            Wales.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">15. Contact</h2>
          <p>If you have any questions about these Terms, please contact: hello@artefactry.com</p>
        </section>
      </main>
    </>
  );
}
