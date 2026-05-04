import { createActor } from "@/backend";
import type { PaymentTransaction, StudentProfile } from "@/backend";
import { PaymentMethod } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BanknoteIcon, Loader2, Plus, Wallet } from "lucide-react";
import { useState } from "react";

const GLASS_SECTION = "rounded-2xl p-5 mb-5 space-y-4" as const;
const GLASS_SECTION_STYLE = {
  background: "oklch(1 0 0 / 0.06)",
  border: "1px solid oklch(1 0 0 / 0.14)",
};
const GLASS_INPUT =
  "bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-white/50 focus:ring-0 font-body rounded-lg";

function todayDateString() {
  return new Date().toISOString().split("T")[0];
}

function dateStringToMs(ds: string): bigint {
  return BigInt(new Date(ds).getTime()) * 1_000_000n;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("bn-BD", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function PaymentTab() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  const [studentPrincipal, setStudentPrincipal] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(todayDateString);
  const [method, setMethod] = useState<PaymentMethod>(PaymentMethod.cash);
  const [notes, setNotes] = useState("");

  const { data: students = [], isLoading: studentsLoading } = useQuery<
    StudentProfile[]
  >({
    queryKey: ["paymentStudents"],
    queryFn: async () => (actor ? actor.listStudents() : []),
    enabled: !!actor,
  });

  const { data: transactions = [], isLoading: txLoading } = useQuery<
    PaymentTransaction[]
  >({
    queryKey: ["allPayments"],
    queryFn: async () => (actor ? actor.listAllPaymentTransactions() : []),
    enabled: !!actor,
  });

  const addMutation = useMutation({
    mutationFn: async (tx: PaymentTransaction) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addPaymentTransaction(tx);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["allPayments"] });
      setStudentPrincipal("");
      setAmount("");
      setDate(todayDateString());
      setNotes("");
    },
  });

  const handleAdd = () => {
    if (!studentPrincipal.trim() || !amount.trim()) return;
    const amountNum = Number(amount);
    if (!Number.isFinite(amountNum) || amountNum <= 0) return;

    const student = students.find(
      (s) =>
        s.id.toText() === studentPrincipal.trim() ||
        s.studentId === studentPrincipal.trim(),
    );
    if (!student) return;

    const tx: PaymentTransaction = {
      id: BigInt(Date.now()),
      studentId: student.id,
      amount: BigInt(Math.round(amountNum)),
      date: dateStringToMs(date),
      method,
      recordedBy: student.id, // backend replaces with caller's principal
      notes: notes.trim(),
    };
    addMutation.mutate(tx);
  };

  const studentName = (id: { toText(): string }) => {
    const s = students.find((st) => st.id.toText() === id.toText());
    return s ? s.name : `${id.toText().slice(0, 10)}...`;
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
        <div className="flex items-center gap-2 mb-3">
          <BanknoteIcon size={16} className="text-amber-300" />
          <h3 className="text-white font-semibold text-base font-body">
            পেমেন্ট যোগ করুন
          </h3>
        </div>
        <div className="space-y-3">
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              ছাত্র নির্বাচন করুন
            </Label>
            {studentsLoading ? (
              <div className="flex items-center gap-2 py-2">
                <Loader2 size={14} className="animate-spin text-white/50" />
                <span className="text-white/40 text-xs font-body">
                  লোড হচ্ছে...
                </span>
              </div>
            ) : (
              <select
                value={studentPrincipal}
                onChange={(e) => setStudentPrincipal(e.target.value)}
                data-ocid="payment.student_select"
                className={`w-full px-3 py-2 ${GLASS_INPUT} appearance-none`}
              >
                <option value="" className="bg-primary text-primary-foreground">
                  ছাত্র বেছে নিন
                </option>
                {students.map((s) => (
                  <option
                    key={s.id.toText()}
                    value={s.id.toText()}
                    className="bg-primary text-primary-foreground"
                  >
                    {s.name} ({s.studentId}
                    {s.className ? ` · ${s.className}` : ""})
                  </option>
                ))}
              </select>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-white/70 text-xs font-body mb-1 block">
                পরিমাণ (৳)
              </Label>
              <Input
                type="number"
                min="1"
                className={GLASS_INPUT}
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                data-ocid="payment.amount_input"
              />
            </div>
            <div>
              <Label className="text-white/70 text-xs font-body mb-1 block">
                তারিখ
              </Label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                data-ocid="payment.date_input"
                className={`w-full px-3 py-2 ${GLASS_INPUT}`}
              />
            </div>
          </div>
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              পদ্ধতি
            </Label>
            <div className="flex gap-2" data-ocid="payment.method_selector">
              {([PaymentMethod.cash, PaymentMethod.bank] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  data-ocid={`payment.method.${m}`}
                  className="flex-1 rounded-lg py-2 text-sm font-semibold font-body transition-smooth"
                  style={{
                    background:
                      method === m
                        ? "oklch(0.35 0.09 268 / 0.9)"
                        : "oklch(1 0 0 / 0.08)",
                    border:
                      method === m
                        ? "1px solid oklch(0.65 0.12 268 / 0.6)"
                        : "1px solid oklch(1 0 0 / 0.1)",
                    color: "white",
                  }}
                >
                  {m === PaymentMethod.cash ? "নগদ" : "ব্যাংক"}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              মন্তব্য (ঐচ্ছিক)
            </Label>
            <Textarea
              className={`${GLASS_INPUT} resize-none`}
              placeholder="কোনো বিশেষ নোট থাকলে লিখুন..."
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              data-ocid="payment.notes_textarea"
            />
          </div>
        </div>
        <Button
          type="button"
          onClick={handleAdd}
          disabled={!studentPrincipal || !amount || addMutation.isPending}
          data-ocid="payment.add_button"
          className="w-full font-body font-semibold text-white rounded-xl transition-smooth"
          style={{
            background: "oklch(0.35 0.09 268 / 0.95)",
            border: "1px solid oklch(0.55 0.12 268 / 0.5)",
          }}
        >
          {addMutation.isPending ? (
            <Loader2 size={15} className="mr-2 animate-spin" />
          ) : (
            <Plus size={15} className="mr-2" />
          )}
          যোগ করুন
        </Button>
        {addMutation.isError && (
          <p
            className="text-xs mt-1"
            style={{ color: "oklch(0.72 0.18 25)" }}
            data-ocid="payment.error_state"
          >
            পেমেন্ট যোগ করতে সমস্যা হয়েছে।
          </p>
        )}
      </div>

      {txLoading ? (
        <div className="flex justify-center py-4">
          <Loader2 size={20} className="animate-spin text-white/50" />
        </div>
      ) : transactions.length > 0 ? (
        <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
          <div className="flex items-center gap-2 mb-2">
            <Wallet size={15} className="text-amber-300" />
            <p className="text-white/60 text-xs font-body">
              সকল লেনদেন ({transactions.length})
            </p>
          </div>
          <div className="overflow-x-auto -mx-1">
            <table
              className="w-full min-w-[420px] text-xs font-body"
              data-ocid="payment.transaction_list"
            >
              <thead>
                <tr>
                  {["ছাত্রের নাম", "তারিখ", "পরিমাণ (৳)", "পদ্ধতি"].map((h) => (
                    <th
                      key={h}
                      className="text-left pb-2 font-semibold"
                      style={{ color: "oklch(0.75 0.08 268)" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="space-y-1">
                {transactions.map((tx, i) => (
                  <tr
                    key={tx.id.toString()}
                    className="rounded-lg"
                    style={{ borderBottom: "1px solid oklch(1 0 0 / 0.06)" }}
                    data-ocid={`payment.transaction.item.${i + 1}`}
                  >
                    <td className="py-2 pr-3 text-white font-medium">
                      {studentName(tx.studentId)}
                    </td>
                    <td
                      className="py-2 pr-3"
                      style={{ color: "oklch(0.8 0.04 268)" }}
                    >
                      {formatDate(tx.date)}
                    </td>
                    <td
                      className="py-2 pr-3 font-semibold"
                      style={{ color: "oklch(0.85 0.14 150)" }}
                    >
                      ৳{tx.amount.toString()}
                    </td>
                    <td className="py-2">
                      <span
                        className="rounded-md px-2 py-0.5 text-xs font-semibold"
                        style={{
                          background:
                            tx.method === PaymentMethod.cash
                              ? "oklch(0.83 0.19 84 / 0.2)"
                              : "oklch(0.65 0.12 268 / 0.2)",
                          color:
                            tx.method === PaymentMethod.cash
                              ? "oklch(0.83 0.19 84)"
                              : "oklch(0.75 0.12 268)",
                        }}
                      >
                        {tx.method === PaymentMethod.cash ? "নগদ" : "ব্যাংক"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div
          className="text-center py-8 rounded-2xl"
          style={GLASS_SECTION_STYLE}
          data-ocid="payment.empty_state"
        >
          <Wallet size={32} className="text-white/20 mx-auto mb-2" />
          <p className="text-white/40 text-sm font-body">
            এখনো কোনো লেনদেন নেই
          </p>
        </div>
      )}
    </div>
  );
}
