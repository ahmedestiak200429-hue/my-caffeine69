import { sampleFinancialRecord } from "@/data/sampleData";
import { useAuth } from "@/hooks/useAuth";
import { AlertCircle, CheckCircle, TrendingDown, Wallet } from "lucide-react";

export default function FeesPage() {
  const { isAuthenticated } = useAuth();
  const rec = sampleFinancialRecord;
  const pending = rec.tuitionAmount + rec.miscCharges - rec.amountPaid;
  const isPaid = pending <= BigInt(0);

  if (!isAuthenticated) {
    return (
      <div className="flex h-64 items-center justify-center pb-20 lg:pb-6">
        <div
          className="glass-card p-8 text-center max-w-xs"
          data-ocid="fees.login_prompt"
        >
          <AlertCircle size={32} className="text-white/50 mx-auto mb-3" />
          <p
            className="text-white font-medium"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            আর্থিক তথ্য দেখতে লগইন করুন
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 lg:pb-6 space-y-4 max-w-xl mx-auto">
      <div
        className="glass-card p-5 animate-fade-in-up"
        data-ocid="fees.summary_card"
      >
        <div className="flex items-center gap-2 mb-5">
          <Wallet size={20} className="text-white/70" />
          <h2
            className="text-white font-bold text-xl"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            আর্থিক রেকর্ড
          </h2>
        </div>

        {/* Balance hero */}
        <div
          className="rounded-2xl p-5 mb-4 text-center"
          style={{
            background: isPaid
              ? "oklch(0.45 0.18 155 / 0.25)"
              : "oklch(0.5 0.18 25 / 0.25)",
            border: `1px solid ${isPaid ? "oklch(0.65 0.18 155 / 0.4)" : "oklch(0.65 0.18 25 / 0.4)"}`,
          }}
        >
          {isPaid ? (
            <CheckCircle
              size={32}
              className="mx-auto mb-2"
              style={{ color: "oklch(0.75 0.18 155)" }}
            />
          ) : (
            <TrendingDown
              size={32}
              className="mx-auto mb-2"
              style={{ color: "oklch(0.72 0.18 25)" }}
            />
          )}
          <p
            className="text-white/60 text-sm mb-1"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            {isPaid ? "সম্পূর্ণ পরিশোধিত" : "বকেয়া পরিমাণ"}
          </p>
          <p className="text-white font-bold text-3xl">
            ৳ {pending.toLocaleString("bn-BD")}
          </p>
        </div>

        {/* Detail rows */}
        <div className="space-y-3">
          {[
            { labelBn: "টিউশন ফি", amount: rec.tuitionAmount, icon: "📚" },
            { labelBn: "বিবিধ চার্জ", amount: rec.miscCharges, icon: "📋" },
            { labelBn: "মোট পরিশোধ", amount: rec.amountPaid, icon: "✅" },
          ].map((row, i) => (
            <div
              key={row.labelBn}
              data-ocid={`fees.record.${i + 1}`}
              className="flex items-center justify-between rounded-xl px-4 py-3 animate-fade-in-up"
              style={{
                background: "oklch(1 0 0 / 0.06)",
                animationDelay: `${i * 0.08}s`,
              }}
            >
              <span
                className="text-white/70 text-sm flex items-center gap-2"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                <span>{row.icon}</span>
                {row.labelBn}
              </span>
              <span className="text-white font-semibold text-sm">
                ৳ {row.amount.toLocaleString("bn-BD")}
              </span>
            </div>
          ))}
        </div>

        <p
          className="text-white/30 text-xs mt-4 text-right"
          style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
        >
          মুদ্রা: {rec.currency}
        </p>
      </div>
    </div>
  );
}
