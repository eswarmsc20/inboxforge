import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updatedAt="January 1, 2027">
      <section>
        <p>
          This Privacy Policy applies to the <strong>TempGo</strong> free
          instant temporary email website, Zero-Knowledge Secret Notes,
          Developer Webhook Inspector / Tester, private dashboard, REST API, and
          MCP Server services operated by <strong>Cynethra</strong> at{" "}
          <span className="font-mono text-slate-900">https://tempgo.app</span>{" "}
          (&ldquo;TempGo&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
          &ldquo;our&rdquo;). We are committed to protecting your privacy and
          processing personal data lawfully in accordance with the General Data
          Protection Regulation (GDPR — Regulation (EU) 2016/679), the
          California Consumer Privacy Act (CCPA/CPRA), and applicable
          international data protection laws.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          1. What TempGo Does (Free Tools vs. Private Plans)
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            <strong>TempGo Free (Instant Disposable Email):</strong> Provides an
            instant, randomized receive-only{" "}
            <code className="font-mono">@tempgo.app</code> address on our
            homepage without registration. Messages received on free public
            temporary addresses are automatically and permanently deleted after{" "}
            <strong>2 hours</strong>.
          </li>
          <li>
            <strong>Zero-Knowledge Secret Notes (<code>/secret</code>):</strong>{" "}
            Messages are encrypted directly inside your browser using{" "}
            <strong>AES-256-GCM</strong> before upload. Our servers store only
            the encrypted ciphertext and initialization vector — never the
            decryption key, which stays solely in the URL <code>#fragment</code>
            . Notes are atomically destroyed the first time they are revealed,
            or automatically deleted after the selected expiration period (1
            hour, 24 hours, or 7 days).
          </li>
          <li>
            <strong>Webhook Inspector &amp; Tester (<code>/webhook</code>):</strong>{" "}
            Provides temporary debugging URLs (<code>/api/hook/&lt;id&gt;</code>)
            that capture incoming HTTP requests (method, query parameters,
            selected headers, source IP, and body up to 32 KB) so developers can
            inspect webhook payloads. Sensitive cookie and internal proxy tokens
            are automatically stripped before storage. Captured requests are
            capped at the latest 50 per endpoint and automatically purged after{" "}
            <strong>24 hours</strong> (or immediately when you click Clear).
          </li>
          <li>
            <strong>TempGo Private Dashboard, Pro &amp; Team Plans:</strong>{" "}
            Provides authenticated private custom inboxes, automated OTP
            extraction, Developer REST API access, and MCP Server integration.
            Messages in private inboxes are isolated to your account and
            automatically purged after <strong>7 days</strong> (or immediately
            when you click Delete).
          </li>
          <li>
            <strong>Receive-Only Architecture:</strong> TempGo does not support
            outbound email sending (SMTP). You cannot send emails from TempGo
            addresses.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          2. Information We Collect
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            <strong>Free Tool Visitors:</strong> No personal registration data
            (name, real email, or phone number) is collected. We store your
            currently generated temporary email address or webhook endpoint ID
            locally in your own browser (localStorage) for convenience.
          </li>
          <li>
            <strong>Registered &amp; Paid Accounts:</strong> We collect only
            your email address and securely hashed authentication credentials
            strictly for account login, inbox isolation, API key management, and
            billing authorization.
          </li>
          <li>
            <strong>Standard Server &amp; Security Logs:</strong> Like standard
            cloud infrastructure providers, our hosting and network providers
            temporarily process technical metadata (such as browser type,
            timestamps, and rate-limiting metrics) to prevent abuse, DDoS
            attacks, and unauthorized access. These technical logs are not
            linked to personally identifiable profiles for resale.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          3. Data Retention &amp; Automatic Deletion
        </h2>
        <p className="mt-2">
          We enforce strict automatic data minimization:
        </p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            Free instant temporary emails (<code>tgo-*@tempgo.app</code>) are
            purged automatically after <strong>2 hours</strong>.
          </li>
          <li>
            Encrypted Secret Notes are permanently deleted immediately upon
            first reveal, or automatically after your chosen expiry (1 hour, 24
            hours, or 7 days).
          </li>
          <li>
            Captured Webhook Tester requests are limited to the latest 50 per
            endpoint and purged automatically after <strong>24 hours</strong>{" "}
            (or immediately via the Clear button).
          </li>
          <li>
            Private account emails are purged automatically after{" "}
            <strong>7 days</strong>, or instantly when you delete an inbox.
          </li>
          <li>
            You may request permanent deletion of your entire TempGo account at
            any time by contacting us.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          4. Cookies &amp; Third-Party Advertising
        </h2>
        <p className="mt-2">
          We use essential cookies and browser storage to keep registered users
          signed in securely and to remember your temporary address or webhook
          endpoint session. We also use privacy-focused, cookieless{" "}
          <strong>Vercel Web Analytics</strong> to measure aggregate page views
          and traffic sources without tracking individual users across sites.
        </p>
        <p className="mt-2">
          On free pages, we may partner with third-party advertising networks
          (such as Google AdSense or developer-focused ad networks) that use
          cookies or web beacons to serve relevant advertisements based on
          non-personally identifiable browsing data. You can opt out of
          personalized advertising at any time via{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Google Ads Settings
          </a>{" "}
          or{" "}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            aboutads.info/choices
          </a>
          . Paid Pro and Team dashboard experiences are ad-free.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          5. Trusted Infrastructure &amp; Payment Sub-Processors
        </h2>
        <p className="mt-2">
          We do <strong>not</strong> sell, rent, or trade your personally
          identifiable information to data brokers. To operate TempGo reliably,
          we use trusted third-party infrastructure providers bound by strict
          confidentiality and security commitments:
        </p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            <strong>Cloudflare:</strong> DNS management, DDoS protection, and
            inbound email routing.
          </li>
          <li>
            <strong>Vercel:</strong> Global web application hosting and edge
            delivery.
          </li>
          <li>
            <strong>Supabase:</strong> Encrypted database storage and user
            authentication.
          </li>
          <li>
            <strong>Payment Processors (Dodo Payments &amp; Razorpay):</strong>{" "}
            Global USD subscriptions are processed by{" "}
            <strong>Dodo Payments</strong> (acting as Merchant of Record for
            international checkout and tax compliance). Domestic Indian INR
            payments are processed by <strong>Razorpay</strong>. TempGo never
            sees or stores your credit card, debit card, or UPI credentials.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          6. Legal Disclosure &amp; Abuse Prevention
        </h2>
        <p className="mt-2">
          We may disclose account metadata or cooperate with authorities only
          when strictly necessary to comply with applicable law, respond to
          valid legal process, enforce our{" "}
          <Link href="/legal/acceptable-use" className="text-blue-600 underline">
            Acceptable Use Policy
          </Link>
          , or protect the safety and rights of TempGo and its users.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          7. Your Privacy Rights (GDPR, CCPA &amp; Global)
        </h2>
        <p className="mt-2">
          Depending on your jurisdiction (including the EU/EEA, UK, California,
          and India), you have the right to:
        </p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>Request access to the personal data we hold about your account.</li>
          <li>Request correction or permanent deletion of your account data.</li>
          <li>Withdraw consent or opt out of non-essential cookies.</li>
          <li>
            Confirm that we do not sell or share personal information for
            third-party direct marketing purposes.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          8. Age Restriction &amp; Online Policy Scope
        </h2>
        <p className="mt-2">
          TempGo is strictly intended for users aged <strong>18 and older</strong>.
          We do not knowingly collect personal information from minors. This
          policy applies solely to information collected online through{" "}
          <span className="font-mono">tempgo.app</span> and not to offline
          channels.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          9. Consent, Updates &amp; Contact Us
        </h2>
        <p className="mt-2">
          By using TempGo, you consent to this Privacy Policy and our{" "}
          <Link href="/legal/terms" className="text-blue-600 underline">
            Terms of Service
          </Link>
          . We may update this policy periodically; the &ldquo;Last
          updated&rdquo; date at the top reflects the latest revision.
        </p>
        <p className="mt-2">
          For privacy requests, GDPR/CCPA inquiries, or abuse reports, contact
          us at:{" "}
          <a
            href="mailto:privacy@tempgo.app"
            className="font-mono font-semibold text-blue-600 underline"
          >
            privacy@tempgo.app
          </a>
        </p>
      </section>
    </LegalLayout>
  );
}
