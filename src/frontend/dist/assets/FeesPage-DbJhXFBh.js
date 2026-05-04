import { c as createLucideIcon, u as useAuth, j as jsxRuntimeExports, W as Wallet } from "./index-CGUZVSht.js";
import { a as sampleFinancialRecord } from "./sampleData-CpR3T8WR.js";
import { C as CircleAlert } from "./circle-alert-BaVTMgD9.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
function FeesPage() {
  const { isAuthenticated } = useAuth();
  const rec = sampleFinancialRecord;
  const pending = rec.tuitionAmount + rec.miscCharges - rec.amountPaid;
  const isPaid = pending <= BigInt(0);
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-64 items-center justify-center pb-20 lg:pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card p-8 text-center max-w-xs",
        "data-ocid": "fees.login_prompt",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 32, className: "text-white/50 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-white font-medium",
              style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
              children: "আর্থিক তথ্য দেখতে লগইন করুন"
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pb-20 lg:pb-6 space-y-4 max-w-xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card p-5 animate-fade-in-up",
      "data-ocid": "fees.summary_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 20, className: "text-white/70" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-white font-bold text-xl",
              style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
              children: "আর্থিক রেকর্ড"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-2xl p-5 mb-4 text-center",
            style: {
              background: isPaid ? "oklch(0.45 0.18 155 / 0.25)" : "oklch(0.5 0.18 25 / 0.25)",
              border: `1px solid ${isPaid ? "oklch(0.65 0.18 155 / 0.4)" : "oklch(0.65 0.18 25 / 0.4)"}`
            },
            children: [
              isPaid ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                CircleCheckBig,
                {
                  size: 32,
                  className: "mx-auto mb-2",
                  style: { color: "oklch(0.75 0.18 155)" }
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                TrendingDown,
                {
                  size: 32,
                  className: "mx-auto mb-2",
                  style: { color: "oklch(0.72 0.18 25)" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-white/60 text-sm mb-1",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: isPaid ? "সম্পূর্ণ পরিশোধিত" : "বকেয়া পরিমাণ"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white font-bold text-3xl", children: [
                "৳ ",
                pending.toLocaleString("bn-BD")
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
          { labelBn: "টিউশন ফি", amount: rec.tuitionAmount, icon: "📚" },
          { labelBn: "বিবিধ চার্জ", amount: rec.miscCharges, icon: "📋" },
          { labelBn: "মোট পরিশোধ", amount: rec.amountPaid, icon: "✅" }
        ].map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `fees.record.${i + 1}`,
            className: "flex items-center justify-between rounded-xl px-4 py-3 animate-fade-in-up",
            style: {
              background: "oklch(1 0 0 / 0.06)",
              animationDelay: `${i * 0.08}s`
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-white/70 text-sm flex items-center gap-2",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: row.icon }),
                    row.labelBn
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white font-semibold text-sm", children: [
                "৳ ",
                row.amount.toLocaleString("bn-BD")
              ] })
            ]
          },
          row.labelBn
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-white/30 text-xs mt-4 text-right",
            style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
            children: [
              "মুদ্রা: ",
              rec.currency
            ]
          }
        )
      ]
    }
  ) });
}
export {
  FeesPage as default
};
