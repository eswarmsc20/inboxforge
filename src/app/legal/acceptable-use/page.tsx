import LegalLayout from "@/components/LegalLayout";

export default function AcceptableUsePage() {
  return (
    <LegalLayout title="Acceptable Use Policy (AUP)" updatedAt="January 1, 2027">
      <section>
        <h2 className="text-base font-bold text-slate-900">
          1. Permitted Use Cases
        </h2>
        <p className="mt-2">
          TempGo is strictly intended for legitimate software QA testing,
          CI/CD verification pipelines, AI agent sandbox workflows, and protecting
          your personal inbox from marketing newsletters.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          2. Strictly Prohibited Services
        </h2>
        <p className="mt-2">
          You may <strong>never</strong> use TempGo addresses to register,
          verify, or access high-risk or regulated identity accounts, including:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Online banking, digital wallets, or financial payment platforms</li>
          <li>Cryptocurrency exchanges or trading platforms</li>
          <li>Government, tax, immigration, or municipal portals</li>
          <li>Healthcare or medical record portals</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          3. Zero Tolerance for Abuse
        </h2>
        <p className="mt-2">
          Fraud, phishing, malware distribution, stolen-credential sharing via
          Secret Notes, abusive request flooding against Webhook Tester
          endpoints, identity theft, automated bot-farm account creation, or
          bypassing third-party security controls will result in immediate,
          permanent account termination without refund and cooperation with
          lawful investigations where required.
        </p>
      </section>
    </LegalLayout>
  );
}
