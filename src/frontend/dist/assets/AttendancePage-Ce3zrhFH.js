import { c as createLucideIcon, u as useAuth, j as jsxRuntimeExports, A as AttendanceStatus, C as CalendarCheck, l as useActor, m as useQuery, o as createActor } from "./index-CGUZVSht.js";
import { C as CircleAlert } from "./circle-alert-BaVTMgD9.js";
import { C as CircleCheck, a as CircleX } from "./circle-x-BjzIAmyv.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m14 14-4 4", key: "rymu2i" }],
  ["path", { d: "m10 14 4 4", key: "3sz06r" }]
];
const CalendarX = createLucideIcon("calendar-x", __iconNode);
function useMyAttendanceRecords() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["myAttendance"],
    queryFn: async () => {
      if (!actor) return [];
      const profile = await actor.getCallerStudentProfile();
      if (!profile) return [];
      return actor.getStudentAttendanceRecords(profile.id);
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
function AttendanceSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 animate-pulse", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between rounded-xl px-4 py-3",
      style: { background: "oklch(1 0 0 / 0.06)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-4 w-28 rounded",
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
      ]
    },
    i
  )) });
}
function AttendancePage() {
  const { isAuthenticated } = useAuth();
  const { data: records, isLoading, isError } = useMyAttendanceRecords();
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-64 items-center justify-center pb-20 lg:pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card p-8 text-center max-w-xs",
        "data-ocid": "attendance.login_prompt",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 32, className: "text-white/50 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-white font-medium",
              style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
              children: "উপস্থিতি দেখতে লগইন করুন"
            }
          )
        ]
      }
    ) });
  }
  const totalPresent = (records == null ? void 0 : records.filter((r) => r.status === AttendanceStatus.present).length) ?? 0;
  const totalAbsent = (records == null ? void 0 : records.filter((r) => r.status === AttendanceStatus.absent).length) ?? 0;
  const totalDays = (records == null ? void 0 : records.length) ?? 0;
  const attendancePct = totalDays > 0 ? Math.round(totalPresent / totalDays * 100) : 0;
  const sorted = records ? [...records].sort((a, b) => Number(b.date) - Number(a.date)) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pb-20 lg:pb-6 space-y-4 max-w-xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card p-5 animate-fade-in-up",
      "data-ocid": "attendance.summary_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { size: 20, className: "text-white/70" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-white font-bold text-xl",
              style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
              children: "উপস্থিতির রেকর্ড"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mb-5", children: [
          {
            label: "উপস্থিত",
            value: totalPresent,
            icon: CircleCheck,
            color: "oklch(0.45 0.18 155 / 0.25)",
            borderColor: "oklch(0.65 0.18 155 / 0.4)",
            textColor: "oklch(0.75 0.18 155)",
            ocid: "attendance.present_count"
          },
          {
            label: "অনুপস্থিত",
            value: totalAbsent,
            icon: CircleX,
            color: "oklch(0.5 0.18 25 / 0.25)",
            borderColor: "oklch(0.65 0.18 25 / 0.4)",
            textColor: "oklch(0.72 0.18 25)",
            ocid: "attendance.absent_count"
          },
          {
            label: "উপস্থিতি %",
            value: `${attendancePct}%`,
            icon: CalendarCheck,
            color: "oklch(0.35 0.09 268 / 0.3)",
            borderColor: "oklch(0.55 0.15 268 / 0.4)",
            textColor: "oklch(0.75 0.12 268)",
            ocid: "attendance.percentage"
          }
        ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": stat.ocid,
            className: "rounded-xl p-3 text-center",
            style: {
              background: stat.color,
              border: `1px solid ${stat.borderColor}`
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                stat.icon,
                {
                  size: 18,
                  className: "mx-auto mb-1",
                  style: { color: stat.textColor }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-bold text-lg leading-none", children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-white/60 text-xs mt-1",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: stat.label
                }
              )
            ]
          },
          stat.label
        )) }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(AttendanceSkeleton, {}) : isError ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 rounded-xl px-4 py-3 text-sm",
            "data-ocid": "attendance.error_state",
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
            "data-ocid": "attendance.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarX, { size: 32, className: "text-white/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-white/50 text-sm",
                  style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                  children: "এখনো কোনো উপস্থিতি রেকর্ড নেই"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", "data-ocid": "attendance.list", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid grid-cols-2 px-4 py-1.5 rounded-lg text-xs font-semibold text-white/40",
              style: { background: "oklch(1 0 0 / 0.04)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "'Noto Sans Bengali', sans-serif" }, children: "তারিখ" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-right",
                    style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                    children: "উপস্থিতি"
                  }
                )
              ]
            }
          ),
          sorted.map((rec, i) => {
            const isPresent = rec.status === AttendanceStatus.present;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": `attendance.item.${i + 1}`,
                className: "grid grid-cols-2 items-center rounded-xl px-4 py-3 animate-fade-in",
                style: {
                  background: "oklch(1 0 0 / 0.06)",
                  animationDelay: `${Math.min(i, 10) * 0.04}s`
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-white/80 text-sm",
                      style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                      children: formatDateBn(rec.date)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-end gap-1.5", children: isPresent ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CircleCheck,
                      {
                        size: 15,
                        style: { color: "oklch(0.75 0.18 155)" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-sm font-medium",
                        style: {
                          color: "oklch(0.75 0.18 155)",
                          fontFamily: "'Noto Sans Bengali', sans-serif"
                        },
                        children: "উপস্থিত"
                      }
                    )
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CircleX,
                      {
                        size: 15,
                        style: { color: "oklch(0.72 0.18 25)" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-sm font-medium",
                        style: {
                          color: "oklch(0.72 0.18 25)",
                          fontFamily: "'Noto Sans Bengali', sans-serif"
                        },
                        children: "অনুপস্থিত"
                      }
                    )
                  ] }) })
                ]
              },
              `${String(rec.studentId)}-${String(rec.date)}`
            );
          })
        ] })
      ]
    }
  ) });
}
export {
  AttendancePage as default
};
