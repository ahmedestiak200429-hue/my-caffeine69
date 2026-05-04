import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, d as BookOpen, B as Badge, b as Button } from "./index-CGUZVSht.js";
import { b as sampleVideoLectures, c as samplePdfResources, d as sampleQuizItems } from "./sampleData-CpR3T8WR.js";
import { F as FileText } from "./file-text-BpmX6oZ7.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const CircleHelp = createLucideIcon("circle-help", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
  ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
  ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
];
const Timer = createLucideIcon("timer", __iconNode);
const tabs = [
  { key: "videos", labelBn: "ভিডিও লেকচার", icon: Play },
  { key: "pdfs", labelBn: "পিডিএফ রিসোর্স", icon: FileText },
  { key: "quizzes", labelBn: "অনলাইন কুইজ", icon: CircleHelp }
];
function extractYouTubeId(url) {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}
function VideoCard({
  lecture,
  index
}) {
  const videoId = extractYouTubeId(lecture.youtubeUrl);
  const thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "group rounded-2xl overflow-hidden animate-fade-in-up flex flex-col",
      "data-ocid": `elearning.video.item.${index + 1}`,
      style: {
        background: "oklch(0.18 0.06 268 / 0.65)",
        border: "1px solid oklch(1 0 0 / 0.14)",
        backdropFilter: "blur(12px)",
        animationDelay: `${index * 0.08}s`
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-40 overflow-hidden bg-[oklch(0.14_0.08_268)]", children: [
          thumbnailUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: thumbnailUrl,
              alt: lecture.title,
              className: "w-full h-full object-cover group-hover:scale-105 transition-smooth",
              loading: "lazy"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 32, className: "text-white/40" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 18, className: "text-white ml-0.5", fill: "white" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              className: "absolute top-2 right-2 text-[10px] px-2 py-0.5",
              style: {
                background: "oklch(0.35 0.09 268 / 0.85)",
                color: "white",
                border: "none"
              },
              children: "ভিডিও"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-2 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-white font-semibold text-sm leading-snug line-clamp-2",
              style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
              children: lecture.title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-white/55 text-xs line-clamp-2 flex-1",
              style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
              children: lecture.description
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: lecture.youtubeUrl,
              target: "_blank",
              rel: "noreferrer",
              "data-ocid": `elearning.video.watch_button.${index + 1}`,
              className: "mt-1",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  className: "w-full gap-1.5 text-xs font-semibold transition-smooth",
                  style: {
                    background: "oklch(0.35 0.09 268)",
                    color: "white",
                    border: "1px solid oklch(1 0 0 / 0.2)",
                    fontFamily: "'Noto Sans Bengali', sans-serif"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 12, fill: "white" }),
                    "দেখুন"
                  ]
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
function PdfCard({
  resource,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "group rounded-2xl p-4 animate-fade-in-up flex flex-col gap-3",
      "data-ocid": `elearning.pdf.item.${index + 1}`,
      style: {
        background: "oklch(0.18 0.06 268 / 0.65)",
        border: "1px solid oklch(1 0 0 / 0.14)",
        backdropFilter: "blur(12px)",
        animationDelay: `${index * 0.08}s`
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0",
              style: {
                background: "oklch(0.65 0.18 22 / 0.25)",
                border: "1px solid oklch(0.65 0.18 22 / 0.3)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 22, style: { color: "oklch(0.78 0.15 22)" } })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-white font-semibold text-sm leading-snug",
                style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                children: resource.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "text-white/45 text-xs mt-0.5 flex items-center gap-1",
                style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 10 }),
                  " পিডিএফ ডকুমেন্ট"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: resource.pdfUrl,
            target: "_blank",
            rel: "noreferrer",
            "data-ocid": `elearning.pdf.view_button.${index + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                className: "w-full gap-1.5 text-xs font-semibold transition-smooth",
                style: {
                  background: "oklch(1 0 0 / 0.08)",
                  color: "white",
                  border: "1px solid oklch(1 0 0 / 0.2)",
                  fontFamily: "'Noto Sans Bengali', sans-serif"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 12 }),
                  "দেখুন"
                ]
              }
            )
          }
        )
      ]
    }
  );
}
function QuizCard({ quiz, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "group rounded-2xl p-4 animate-fade-in-up flex flex-col gap-3",
      "data-ocid": `elearning.quiz.item.${index + 1}`,
      style: {
        background: "oklch(0.18 0.06 268 / 0.65)",
        border: "1px solid oklch(1 0 0 / 0.14)",
        backdropFilter: "blur(12px)",
        animationDelay: `${index * 0.08}s`
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0",
              style: {
                background: "oklch(0.55 0.18 162 / 0.25)",
                border: "1px solid oklch(0.55 0.18 162 / 0.3)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { size: 22, style: { color: "oklch(0.72 0.18 162)" } })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-white font-semibold text-sm leading-snug",
                style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                children: quiz.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "text-white/45 text-xs mt-0.5 flex items-center gap-1",
                style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { size: 10 }),
                  " অনলাইন কুইজ"
                ]
              }
            )
          ] })
        ] }),
        quiz.description && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-white/55 text-xs line-clamp-2",
            style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
            children: quiz.description
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: quiz.quizUrl,
            target: "_blank",
            rel: "noreferrer",
            "data-ocid": `elearning.quiz.start_button.${index + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                className: "w-full gap-1.5 text-xs font-semibold transition-smooth",
                style: {
                  background: "oklch(0.5 0.18 162)",
                  color: "white",
                  border: "1px solid oklch(1 0 0 / 0.2)",
                  fontFamily: "'Noto Sans Bengali', sans-serif"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 12 }),
                  "শুরু করুন"
                ]
              }
            )
          }
        )
      ]
    }
  );
}
function ELearningPage() {
  const [activeTab, setActiveTab] = reactExports.useState("videos");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pb-20 lg:pb-6 space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-4 sm:p-6 animate-fade-in-up", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-9 w-9 rounded-xl flex items-center justify-center flex-shrink-0",
          style: {
            background: "oklch(0.65 0.15 268 / 0.3)",
            border: "1px solid oklch(1 0 0 / 0.2)"
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 18, className: "text-white" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h2",
        {
          className: "text-white font-bold text-xl",
          style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
          children: "ই-লার্নিং হাব"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1.5 mb-6 p-1 rounded-2xl flex-wrap",
        role: "tablist",
        "data-ocid": "elearning.tabs",
        style: {
          background: "oklch(0.12 0.05 268 / 0.5)",
          border: "1px solid oklch(1 0 0 / 0.1)"
        },
        children: tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": isActive,
              "data-ocid": `elearning.${tab.key}_tab`,
              onClick: () => setActiveTab(tab.key),
              className: "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-smooth flex-1 justify-center min-w-[100px]",
              style: {
                background: isActive ? "oklch(0.3 0.09 268)" : "transparent",
                color: isActive ? "white" : "oklch(1 0 0 / 0.5)",
                border: isActive ? "1px solid oklch(1 0 0 / 0.2)" : "1px solid transparent",
                boxShadow: isActive ? "0 2px 12px oklch(0.2 0.09 268 / 0.6)" : "none",
                fontFamily: "'Noto Sans Bengali', sans-serif"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14 }),
                tab.labelBn
              ]
            },
            tab.key
          );
        })
      }
    ),
    activeTab === "videos" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
        role: "tabpanel",
        "aria-label": "ভিডিও লেকচার",
        children: sampleVideoLectures.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(VideoCard, { lecture: v, index: i }, v.id.toString()))
      }
    ),
    activeTab === "pdfs" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
        role: "tabpanel",
        "aria-label": "পিডিএফ রিসোর্স",
        children: samplePdfResources.map((pdf, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(PdfCard, { resource: pdf, index: i }, pdf.id.toString()))
      }
    ),
    activeTab === "quizzes" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
        role: "tabpanel",
        "aria-label": "অনলাইন কুইজ",
        children: sampleQuizItems.map((quiz, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(QuizCard, { quiz, index: i }, quiz.id.toString()))
      }
    )
  ] }) });
}
export {
  ELearningPage as default
};
