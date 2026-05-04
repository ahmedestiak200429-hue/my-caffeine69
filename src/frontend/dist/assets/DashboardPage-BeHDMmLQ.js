import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, u as useAuth, G as GraduationCap, B as Badge, W as Wallet, L as Link, b as Button, d as BookOpen } from "./index-CGUZVSht.js";
import { s as sampleNotices, a as sampleFinancialRecord } from "./sampleData-CpR3T8WR.js";
import { U as Users, C as CalendarDays } from "./users-C5brJvV7.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
const roleLabels = {
  admin: "প্রশাসক",
  teacher: "শিক্ষক",
  student: "ছাত্র",
  guest: "অতিথি"
};
const roleColors = {
  admin: "oklch(0.75 0.2 25 / 0.9)",
  teacher: "oklch(0.65 0.18 145 / 0.9)",
  student: "oklch(0.65 0.15 268 / 0.9)",
  guest: "oklch(0.6 0.05 268 / 0.6)"
};
function formatDate(nanosTimestamp) {
  const ms = Number(nanosTimestamp / BigInt(1e6));
  const d = new Date(ms);
  return d.toLocaleDateString("bn-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function getPendingDues(record) {
  const total = record.tuitionAmount + record.miscCharges;
  const paid = record.amountPaid;
  return total > paid ? total - paid : BigInt(0);
}
function DashboardPage() {
  const { isAuthenticated, isInitializing, userRole } = useAuth();
  const currentMonth = (/* @__PURE__ */ new Date()).toLocaleDateString("bn-BD", {
    month: "long",
    year: "numeric"
  });
  const pendingDues = getPendingDues(sampleFinancialRecord);
  const roleBengali = roleLabels[userRole] ?? roleLabels.guest;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 pb-20 lg:pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "dashboard.school_header",
        className: "relative rounded-2xl overflow-hidden animate-fade-in-up",
        style: {
          background: "linear-gradient(135deg, oklch(0.25 0.12 268 / 0.85) 0%, oklch(0.18 0.08 268 / 0.9) 100%)",
          backdropFilter: "blur(20px)",
          border: "1px solid oklch(1 0 0 / 0.2)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10 pointer-events-none",
              style: { background: "oklch(0.75 0.15 200)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-10 pointer-events-none",
              style: { background: "oklch(0.7 0.18 268)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-start sm:items-center justify-between px-5 py-6 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex-shrink-0 w-14 h-14 rounded-xl items-center justify-center sm:flex hidden",
                style: {
                  background: "oklch(1 0 0 / 0.12)",
                  backdropFilter: "blur(8px)"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "text-white", size: 30 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h1",
                {
                  className: "text-2xl sm:text-3xl font-bold text-white leading-tight",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: "ইয়াকুব আলী মডেল একাডেমি"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-white/70 text-sm sm:text-base mt-1",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: "স্থাপিতঃ ২০০৯ ইং"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-white/75 text-sm sm:text-base italic leading-tight font-medium",
                style: {
                  fontFamily: "'Noto Serif Bengali', 'Noto Sans Bengali', serif",
                  maxWidth: "110px"
                },
                children: [
                  "পড় তোমার",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  "প্রভুর নামে"
                ]
              }
            ) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "dashboard.welcome_card",
        className: "glass-card p-5 animate-fade-in-up",
        style: { animationDelay: "0.05s" },
        children: isInitializing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-12 rounded-full bg-white/10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40 bg-white/10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28 bg-white/10" })
          ] })
        ] }) : isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl",
              style: { background: roleColors[userRole] ?? roleColors.guest },
              children: roleBengali.charAt(0)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-white font-semibold text-lg leading-snug",
                style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                children: "স্বাগতম!"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-white/70 text-sm",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: "ভূমিকা:"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-white font-medium text-sm px-2.5 py-0.5 rounded-full",
                  style: {
                    background: roleColors[userRole] ?? roleColors.guest
                  },
                  children: roleBengali
                }
              )
            ] })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-white font-semibold text-lg",
                style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                children: "ইয়াকুব আলী মডেল একাডেমিতে স্বাগতম"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-white/60 text-sm mt-1",
                style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                children: "সম্পূর্ণ সুবিধা পেতে লগইন করুন"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "border-white/30 text-white/70", children: "অতিথি" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-3 gap-3 animate-fade-in-up",
        style: { animationDelay: "0.1s" },
        "data-ocid": "dashboard.stats_row",
        children: [
          { icon: Users, label: "মোট শিক্ষার্থী", value: "২৪৫", sub: "জন" },
          { icon: GraduationCap, label: "মোট শিক্ষক", value: "১৮", sub: "জন" },
          {
            icon: CalendarDays,
            label: "চলতি মাস",
            value: currentMonth,
            sub: ""
          }
        ].map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `dashboard.stat_card.${i + 1}`,
            className: "glass-card p-3 sm:p-4 flex flex-col items-center text-center gap-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-9 h-9 rounded-lg flex items-center justify-center mb-1",
                  style: { background: "oklch(1 0 0 / 0.12)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(stat.icon, { className: "text-white/80", size: 18 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-white font-bold text-lg sm:text-xl leading-none",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: stat.value
                }
              ),
              stat.sub && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-white/50 text-xs",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: stat.sub
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-white/60 text-xs leading-tight mt-0.5",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: stat.label
                }
              )
            ]
          },
          stat.label
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "lg:col-span-3 glass-card p-5 animate-fade-in-up",
          style: { animationDelay: "0.15s" },
          "data-ocid": "dashboard.notices_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "text-white/80", size: 18 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    className: "text-white font-bold text-lg",
                    style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                    children: "নোটিশ বোর্ড"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "secondary",
                  className: "bg-white/10 text-white/70 border-none text-xs",
                  children: [
                    sampleNotices.length,
                    "টি নোটিশ"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: sampleNotices.map((notice, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": `dashboard.notice_card.${idx + 1}`,
                className: "rounded-xl p-4 transition-smooth hover:bg-white/5",
                style: {
                  background: "oklch(1 0 0 / 0.07)",
                  borderLeft: "3px solid oklch(0.65 0.18 268 / 0.8)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h3",
                      {
                        className: "text-white font-semibold text-sm leading-snug",
                        style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                        children: notice.title
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-white/40 text-xs flex-shrink-0",
                        style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                        children: formatDate(notice.postedAt)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-white/65 text-sm leading-relaxed line-clamp-2",
                      style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                      children: notice.body
                    }
                  )
                ]
              },
              notice.id.toString()
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "lg:col-span-2 glass-card p-5 animate-fade-in-up",
          style: { animationDelay: "0.2s" },
          "data-ocid": "dashboard.financial_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "text-white/80", size: 18 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  className: "text-white font-bold text-lg",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: "আর্থিক বিবরণী"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-xl p-4",
                  style: { background: "oklch(1 0 0 / 0.08)" },
                  "data-ocid": "dashboard.total_due",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-white/60 text-xs mb-1",
                        style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                        children: "মোট বকেয়া"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "text-white font-bold text-2xl",
                        style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                        children: [
                          "৳",
                          " ",
                          Number(
                            sampleFinancialRecord.tuitionAmount + sampleFinancialRecord.miscCharges
                          ).toLocaleString("bn-BD")
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "rounded-xl p-4",
                  style: { background: "oklch(1 0 0 / 0.08)" },
                  "data-ocid": "dashboard.amount_paid",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-white/60 text-xs mb-1",
                          style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                          children: "পরিশোধিত"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "text-white font-bold text-xl",
                          style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                          children: [
                            "৳",
                            " ",
                            Number(sampleFinancialRecord.amountPaid).toLocaleString(
                              "bn-BD"
                            )
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "px-2.5 py-1 rounded-full text-xs font-semibold",
                        style: {
                          background: "oklch(0.65 0.18 145 / 0.3)",
                          color: "oklch(0.85 0.15 145)"
                        },
                        children: "পরিশোধ"
                      }
                    )
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "rounded-xl p-4",
                  style: { background: "oklch(1 0 0 / 0.08)" },
                  "data-ocid": "dashboard.pending_dues",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-white/60 text-xs mb-1",
                          style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                          children: "বাকি পরিমাণ"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "font-bold text-xl",
                          style: {
                            fontFamily: "'Noto Sans Bengali', sans-serif",
                            color: pendingDues > 0 ? "oklch(0.8 0.2 25)" : "oklch(0.8 0.15 145)"
                          },
                          children: [
                            "৳ ",
                            Number(pendingDues).toLocaleString("bn-BD")
                          ]
                        }
                      )
                    ] }),
                    pendingDues > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "px-2.5 py-1 rounded-full text-xs font-semibold",
                        style: {
                          background: "oklch(0.55 0.22 25 / 0.3)",
                          color: "oklch(0.85 0.18 25)"
                        },
                        children: "বকেয়া"
                      }
                    )
                  ] })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/fees", "data-ocid": "dashboard.fees_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                className: "w-full mt-4 bg-white/15 hover:bg-white/25 text-white border-white/20 transition-smooth",
                variant: "outline",
                size: "sm",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "'Noto Sans Bengali', sans-serif" }, children: "বিস্তারিত দেখুন" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14, className: "ml-1" })
                ]
              }
            ) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in-up",
        style: { animationDelay: "0.25s" },
        "data-ocid": "dashboard.quick_nav",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/elearning", "data-ocid": "dashboard.elearning_nav_card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-card p-5 flex items-center gap-4 transition-smooth hover:scale-[1.02] cursor-pointer",
              style: { background: "oklch(0.35 0.1 268 / 0.4)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0",
                    style: { background: "oklch(0.5 0.15 268 / 0.5)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "text-white", size: 26 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      className: "text-white font-bold text-base",
                      style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                      children: "ই-লার্নিং হাব"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-white/60 text-sm mt-0.5",
                      style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                      children: "ভিডিও, PDF ও কুইজ"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChevronRight,
                  {
                    className: "text-white/50 flex-shrink-0 ml-auto",
                    size: 20
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/fees", "data-ocid": "dashboard.fees_nav_card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-card p-5 flex items-center gap-4 transition-smooth hover:scale-[1.02] cursor-pointer",
              style: { background: "oklch(0.35 0.1 145 / 0.3)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0",
                    style: { background: "oklch(0.5 0.15 145 / 0.4)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "text-white", size: 26 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      className: "text-white font-bold text-base",
                      style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                      children: "ফিস ব্যবস্থাপনা"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-white/60 text-sm mt-0.5",
                      style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                      children: "বেতন ও পরিশোধ"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChevronRight,
                  {
                    className: "text-white/50 flex-shrink-0 ml-auto",
                    size: 20
                  }
                )
              ]
            }
          ) })
        ]
      }
    )
  ] });
}
export {
  DashboardPage as default
};
