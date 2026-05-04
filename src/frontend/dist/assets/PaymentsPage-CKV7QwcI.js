import { c as createLucideIcon, u as useAuth, j as jsxRuntimeExports, w as CreditCard, P as PaymentMethod, l as useActor, m as useQuery, o as createActor } from "./index-CGUZVSht.js";
import { C as CircleAlert } from "./circle-alert-BaVTMgD9.js";
import { B as Banknote } from "./banknote-DippRHqW.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12", key: "o97t9d" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ]
];
const Inbox = createLucideIcon("inbox", __iconNode);
function useMyPaymentTransactions() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["myPayments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPaymentTransactions();
    },
    enabled: !!actor && !actorFetching && isAuthenticated
  });
}
function formatDateBn(timestamp) {
  const ms = Number(timestamp) > 1e12 ? Number(timestamp) / 1e6 : Number(timestamp) * 1e3;
  const d = new Date(ms);
  return d.toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function PaymentSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 animate-pulse", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl p-4",
      style: { background: "oklch(1 0 0 / 0.08)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-4 w-24 rounded",
              style: { background: "oklch(1 0 0 / 0.15)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-6 w-20 rounded-full",
              style: { background: "oklch(1 0 0 / 0.15)" }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-3 w-16 rounded",
              style: { background: "oklch(1 0 0 / 0.1)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-7 w-24 rounded",
              style: { background: "oklch(1 0 0 / 0.12)" }
            }
          )
        ] })
      ]
    },
    i
  )) });
}
function PaymentsPage() {
  const { isAuthenticated } = useAuth();
  const { data: transactions, isLoading, isError } = useMyPaymentTransactions();
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-64 items-center justify-center pb-20 lg:pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card p-8 text-center max-w-xs",
        "data-ocid": "payments.login_prompt",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 32, className: "text-white/50 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-white font-medium",
              style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
              children: "পেমেন্ট ইতিহাস দেখতে লগইন করুন"
            }
          )
        ]
      }
    ) });
  }
  const totalPaid = (transactions == null ? void 0 : transactions.reduce((sum, t) => sum + t.amount, BigInt(0))) ?? BigInt(0);
  const sorted = transactions ? [...transactions].sort((a, b) => Number(b.date) - Number(a.date)) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pb-20 lg:pb-6 space-y-4 max-w-xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card p-5 animate-fade-in-up",
      "data-ocid": "payments.summary_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 20, className: "text-white/70" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-white font-bold text-xl",
              style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
              children: "পেমেন্ট ইতিহাস"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-2xl p-4 mb-5 flex items-center justify-between",
            style: {
              background: "oklch(0.35 0.09 268 / 0.3)",
              border: "1px solid oklch(0.55 0.15 268 / 0.4)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-white/60 text-xs mb-0.5",
                    style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                    children: "মোট পরিশোধিত"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white font-bold text-2xl", children: [
                  "৳ ",
                  totalPaid.toLocaleString("bn-BD")
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 28, className: "text-white/40" })
            ]
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentSkeleton, {}) : isError ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 rounded-xl px-4 py-3 text-sm",
            "data-ocid": "payments.error_state",
            style: {
              background: "oklch(0.5 0.18 25 / 0.15)",
              border: "1px solid oklch(0.65 0.18 25 / 0.3)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 16, className: "text-red-300 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-white/80",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: "তথ্য লোড হয়নি। পুনরায় চেষ্টা করুন।"
                }
              )
            ]
          }
        ) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center gap-2 py-8 text-center",
            "data-ocid": "payments.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { size: 32, className: "text-white/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-white/50 text-sm",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: "এখনো কোনো পেমেন্ট রেকর্ড নেই"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "payments.list", children: sorted.map((tx, i) => {
          const isCash = tx.method === PaymentMethod.cash;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `payments.item.${i + 1}`,
              className: "rounded-2xl p-4 animate-fade-in",
              style: {
                background: "oklch(1 0 0 / 0.07)",
                border: "1px solid oklch(1 0 0 / 0.1)",
                animationDelay: `${Math.min(i, 10) * 0.05}s`
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    isCash ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Banknote,
                      {
                        size: 16,
                        style: {
                          color: "oklch(0.75 0.18 155)",
                          flexShrink: 0
                        }
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Building2,
                      {
                        size: 16,
                        style: {
                          color: "oklch(0.75 0.12 268)",
                          flexShrink: 0
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-white/60 text-xs",
                        style: {
                          fontFamily: "'Noto Sans Bengali', sans-serif"
                        },
                        children: formatDateBn(tx.date)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "rounded-full px-2.5 py-0.5 text-xs font-medium flex-shrink-0",
                      style: {
                        background: isCash ? "oklch(0.45 0.18 155 / 0.25)" : "oklch(0.35 0.09 268 / 0.3)",
                        color: isCash ? "oklch(0.75 0.18 155)" : "oklch(0.75 0.12 268)",
                        border: `1px solid ${isCash ? "oklch(0.65 0.18 155 / 0.4)" : "oklch(0.55 0.15 268 / 0.4)"}`,
                        fontFamily: "'Noto Sans Bengali', sans-serif"
                      },
                      children: isCash ? "নগদ" : "ব্যাংক"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mt-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-white/40 text-xs",
                      style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                      children: tx.notes || "পেমেন্ট"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white font-bold text-xl", children: [
                    "৳ ",
                    tx.amount.toLocaleString("bn-BD")
                  ] })
                ] })
              ]
            },
            String(tx.id)
          );
        }) })
      ]
    }
  ) });
}
export {
  PaymentsPage as default
};
