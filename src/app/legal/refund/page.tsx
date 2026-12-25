import LegalLayout from "@/components/LegalLayout";

export default function RefundPage() {
  return (
    <LegalLayout title="Refund Policy" updatedAt="December 2026">
      <section>
        <h2 className="text-base font-bold text-slate-900">
          1. 14-Day Unused Subscription Refund
        </h2>
        <p className="mt-2">
          If you purchase a paid InboxForge plan (Pro or Team) and have not used
          paid API/MCP quota or custom domain features, you may request a full
          refund within 14 calendar days of your initial payment.
        </p>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          2. Non-Refundable Cases
        </h2>
        <p className="mt-2">
          Accounts that have actively consumed paid quota, renewed for
          subsequent billing cycles, or were suspended for violating our
          Acceptable Use Policy are not eligible for refunds. You may cancel
          your subscription at any time to stop future renewals.
        </p>
      </section>
    </LegalLayout>
  );
}
