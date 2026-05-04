import { createActor } from "@/backend";
import type { PaymentTransaction } from "@/backend";
import { PaymentMethod } from "@/backend";
import { useAuth } from "@/hooks/useAuth";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  Banknote,
  Building2,
  CreditCard,
  Inbox,
} from "lucide-react";

function useMyPaymentTransactions() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { isAuthenticated } = useAuth();
  return useQuery<PaymentTransaction[]>({
    queryKey: ["myPayments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPaymentTransactions();
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
  });
}

function formatDateBn(timestamp: bigint): string {
  const ms =
    Number(timestamp) > 1e12
      ? Number(timestamp) / 1_000_000
      : Number(timestamp) * 1000;
  const d = new Date(ms);
  return d.toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function PaymentSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-2xl p-4"
          style={{ background: "oklch(1 0 0 / 0.08)" }}
        >
          <div className="flex justify-between items-start mb-2">
            <div
              className="h-4 w-24 rounded"
              style={{ background: "oklch(1 0 0 / 0.15)" }}
            />
            <div
              className="h-6 w-20 rounded-full"
              style={{ background: "oklch(1 0 0 / 0.15)" }}
            />
          </div>
          <div className="flex justify-between items-center mt-3">
            <div
              className="h-3 w-16 rounded"
              style={{ background: "oklch(1 0 0 / 0.1)" }}
            />
            <div
              className="h-7 w-24 rounded"
              style={{ background: "oklch(1 0 0 / 0.12)" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function PaymentsPage() {
  const { isAuthenticated } = useAuth();
  const { data: transactions, isLoading, isError } = useMyPaymentTransactions();

  if (!isAuthenticated) {
    return (
      <div className="flex h-64 items-center justify-center pb-20 lg:pb-6">
        <div
          className="glass-card p-8 text-center max-w-xs"
          data-ocid="payments.login_prompt"
        >
          <AlertCircle size={32} className="text-white/50 mx-auto mb-3" />
          <p
            className="text-white font-medium"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            পেমেন্ট ইতিহাস দেখতে লগইন করুন
          </p>
        </div>
      </div>
    );
  }

  const totalPaid =
    transactions?.reduce((sum, t) => sum + t.amount, BigInt(0)) ?? BigInt(0);

  const sorted = transactions
    ? [...transactions].sort((a, b) => Number(b.date) - Number(a.date))
    : [];

  return (
    <div className="pb-20 lg:pb-6 space-y-4 max-w-xl mx-auto">
      {/* Header card */}
      <div
        className="glass-card p-5 animate-fade-in-up"
        data-ocid="payments.summary_card"
      >
        <div className="flex items-center gap-2 mb-5">
          <CreditCard size={20} className="text-white/70" />
          <h2
            className="text-white font-bold text-xl"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            পেমেন্ট ইতিহাস
          </h2>
        </div>

        {/* Total paid hero */}
        <div
          className="rounded-2xl p-4 mb-5 flex items-center justify-between"
          style={{
            background: "oklch(0.35 0.09 268 / 0.3)",
            border: "1px solid oklch(0.55 0.15 268 / 0.4)",
          }}
        >
          <div>
            <p
              className="text-white/60 text-xs mb-0.5"
              style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
            >
              মোট পরিশোধিত
            </p>
            <p className="text-white font-bold text-2xl">
              ৳ {totalPaid.toLocaleString("bn-BD")}
            </p>
          </div>
          <CreditCard size={28} className="text-white/40" />
        </div>

        {/* Transactions */}
        {isLoading ? (
          <PaymentSkeleton />
        ) : isError ? (
          <div
            className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm"
            data-ocid="payments.error_state"
            style={{
              background: "oklch(0.5 0.18 25 / 0.15)",
              border: "1px solid oklch(0.65 0.18 25 / 0.3)",
            }}
          >
            <AlertCircle size={16} className="text-red-300 flex-shrink-0" />
            <span
              className="text-white/80"
              style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
            >
              তথ্য লোড হয়নি। পুনরায় চেষ্টা করুন।
            </span>
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="flex flex-col items-center gap-2 py-8 text-center"
            data-ocid="payments.empty_state"
          >
            <Inbox size={32} className="text-white/30" />
            <p
              className="text-white/50 text-sm"
              style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
            >
              এখনো কোনো পেমেন্ট রেকর্ড নেই
            </p>
          </div>
        ) : (
          <div className="space-y-3" data-ocid="payments.list">
            {sorted.map((tx, i) => {
              const isCash = tx.method === PaymentMethod.cash;
              return (
                <div
                  key={String(tx.id)}
                  data-ocid={`payments.item.${i + 1}`}
                  className="rounded-2xl p-4 animate-fade-in"
                  style={{
                    background: "oklch(1 0 0 / 0.07)",
                    border: "1px solid oklch(1 0 0 / 0.1)",
                    animationDelay: `${Math.min(i, 10) * 0.05}s`,
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {isCash ? (
                        <Banknote
                          size={16}
                          style={{
                            color: "oklch(0.75 0.18 155)",
                            flexShrink: 0,
                          }}
                        />
                      ) : (
                        <Building2
                          size={16}
                          style={{
                            color: "oklch(0.75 0.12 268)",
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <span
                        className="text-white/60 text-xs"
                        style={{
                          fontFamily: "'Noto Sans Bengali', sans-serif",
                        }}
                      >
                        {formatDateBn(tx.date)}
                      </span>
                    </div>

                    {/* Method badge */}
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-medium flex-shrink-0"
                      style={{
                        background: isCash
                          ? "oklch(0.45 0.18 155 / 0.25)"
                          : "oklch(0.35 0.09 268 / 0.3)",
                        color: isCash
                          ? "oklch(0.75 0.18 155)"
                          : "oklch(0.75 0.12 268)",
                        border: `1px solid ${
                          isCash
                            ? "oklch(0.65 0.18 155 / 0.4)"
                            : "oklch(0.55 0.15 268 / 0.4)"
                        }`,
                        fontFamily: "'Noto Sans Bengali', sans-serif",
                      }}
                    >
                      {isCash ? "নগদ" : "ব্যাংক"}
                    </span>
                  </div>

                  {/* Amount row */}
                  <div className="flex items-end justify-between mt-3">
                    <span
                      className="text-white/40 text-xs"
                      style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                    >
                      {tx.notes || "পেমেন্ট"}
                    </span>
                    <span className="text-white font-bold text-xl">
                      ৳ {tx.amount.toLocaleString("bn-BD")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
