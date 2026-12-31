import LegalLayout from "@/components/LegalLayout";

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updatedAt="January 1, 2027">
      <section>
        <h2 className="text-base font-bold text-slate-900">1. Eligibility</h2>
        <p className="mt-2">
          You must be at least 18 years old and legally able to enter into a
          binding contract to use TempGo (https://tempgo.app), a software
          product operated by <strong>Cynethra</strong>. By creating an inbox or
          using our API/MCP endpoints, you agree to these Terms and our
          Acceptable Use Policy.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          2. Nature of the Service
        </h2>
        <p className="mt-2">
          TempGo provides receive-only private email inboxes, zero-knowledge
          burn-after-reading Secret Notes (<code>/secret</code>), and temporary
          Webhook Inspector / Tester endpoints (<code>/webhook</code>) designed
          for software QA testing, developer automation, AI agent workflows, and
          personal privacy. We do not offer outbound email sending (SMTP), and
          claiming an alias or webhook endpoint grants temporary access rather
          than permanent ownership.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          3. Compliance &amp; Termination
        </h2>
        <p className="mt-2">
          We reserve the right to immediately suspend or terminate any account
          or inbox without refund if we detect fraud, abuse, violation of our
          Acceptable Use Policy, or activity from internationally sanctioned
          jurisdictions.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          4. Limitation of Liability
        </h2>
        <p className="mt-2">
          TempGo is provided &ldquo;as is&rdquo; without warranties of
          uninterrupted delivery. Because messages are automatically deleted
          (2 hours for free temp mail, 7 days for private inboxes, 24 hours for
          webhook requests, and upon first read for Secret Notes), you must not
          rely on TempGo as a permanent archive for critical legal or financial
          records.
        </p>
      </section>
    </LegalLayout>
  );
}
