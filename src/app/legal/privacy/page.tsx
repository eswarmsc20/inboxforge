import LegalLayout from "@/components/LegalLayout";

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updatedAt="December 2026">
      <section>
        <h2 className="text-base font-bold text-slate-900">
          1. Minimal Data Collection
        </h2>
        <p className="mt-2">
          InboxForge is built on data minimization. We collect only the minimum
          account information necessary to operate your workspace, issue API
          keys, and prevent abuse. We never sell, rent, or trade user data to
          third-party data brokers.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          2. Automatic 7-Day Email Deletion
        </h2>
        <p className="mt-2">
          All incoming emails and extracted OTP codes stored in InboxForge are
          automatically and permanently purged after 7 days. You may also delete
          any inbox and its associated messages manually at any time from your
          dashboard.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          3. Security &amp; GDPR Rights
        </h2>
        <p className="mt-2">
          Credentials and API keys are stored using industry-standard
          cryptographic practices. Users in the EU/EEA and globally may request
          access to or permanent deletion of their account data at any time by
          contacting our privacy team.
        </p>
      </section>
    </LegalLayout>
  );
}
