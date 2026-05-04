var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentResult, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn, _a;
import { S as Subscribable, s as shallowEqualObjects, h as hashKey, g as getDefaultState, n as notifyManager, e as useQueryClient, r as reactExports, f as noop, i as shouldThrowError, c as createLucideIcon, j as jsxRuntimeExports, k as createSlot, a as cn, l as useActor, m as useQuery, A as AttendanceStatus, b as Button, o as createActor, P as PaymentMethod, W as Wallet, u as useAuth, p as ShieldCheck, B as Badge, d as BookOpen, q as Principal } from "./index-CGUZVSht.js";
import { C as CalendarDays, U as Users } from "./users-C5brJvV7.js";
import { C as CircleCheck, a as CircleX } from "./circle-x-BjzIAmyv.js";
import { B as Banknote } from "./banknote-DippRHqW.js";
import { F as FileText } from "./file-text-BpmX6oZ7.js";
var MutationObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client).getMutationCache().build(__privateGet(this, _client), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client = new WeakMap(), _currentResult = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn = function(action) {
  notifyManager.batch(() => {
    var _a2, _b, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult).variables;
      const onMutateResult = __privateGet(this, _currentResult).context;
      const context = {
        client: __privateGet(this, _client),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult));
    });
  });
}, _a);
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
];
const Video = createLucideIcon("video", __iconNode);
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot = createSlot(`Primitive.${node}`);
  const Node = reactExports.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node };
}, {});
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a2;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a2 = props.onMouseDown) == null ? void 0 : _a2.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
const GLASS_SECTION$2 = "rounded-2xl p-5 mb-5 space-y-4";
const GLASS_SECTION_STYLE$2 = {
  background: "oklch(1 0 0 / 0.06)",
  border: "1px solid oklch(1 0 0 / 0.14)"
};
const GLASS_INPUT$2 = "bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-white/50 focus:ring-0 font-body rounded-lg";
function todayDateString$1() {
  return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
}
function dateStringToMs$1(ds) {
  return BigInt(new Date(ds).getTime()) * 1000000n;
}
function AttendanceTab() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  const [date, setDate] = reactExports.useState(todayDateString$1);
  const [statuses, setStatuses] = reactExports.useState(
    {}
  );
  const [saved, setSaved] = reactExports.useState(false);
  const dateMs = dateStringToMs$1(date);
  const { data: students = [], isLoading: studentsLoading } = useQuery({
    queryKey: ["attendanceStudents"],
    queryFn: async () => actor ? actor.listStudents() : [],
    enabled: !!actor
  });
  const { data: existing = [], isLoading: existingLoading } = useQuery({
    queryKey: ["attendanceByDate", date],
    queryFn: async () => actor ? actor.listAttendanceByDate(dateMs) : [],
    enabled: !!actor
  });
  reactExports.useEffect(() => {
    const map = {};
    for (const r of existing) map[r.studentId.toText()] = r.status;
    setStatuses(map);
  }, [existing]);
  const recordMutation = useMutation({
    mutationFn: async (records) => {
      if (!actor) throw new Error("Actor not ready");
      for (const r of records) await actor.recordAttendance(r);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["attendanceByDate", date] });
      setSaved(true);
      setTimeout(() => setSaved(false), 3e3);
    }
  });
  const toggle = (id) => {
    const key = id.toText();
    setStatuses((prev) => ({
      ...prev,
      [key]: prev[key] === AttendanceStatus.present ? AttendanceStatus.absent : AttendanceStatus.present
    }));
  };
  const handleRecord = () => {
    if (!students.length) return;
    const records = students.map((s) => ({
      studentId: s.id,
      date: dateMs,
      status: statuses[s.id.toText()] ?? AttendanceStatus.absent,
      recordedBy: s.id,
      // placeholder — backend uses caller principal
      recordedAt: BigInt(Date.now()) * 1000000n
    }));
    recordMutation.mutate(records);
  };
  const isLoading = studentsLoading || existingLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION$2, style: GLASS_SECTION_STYLE$2, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 16, className: "text-amber-300" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-white font-semibold text-base font-body", children: "উপস্থিতি রেকর্ড" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "তারিখ" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "date",
            value: date,
            onChange: (e) => {
              setDate(e.target.value);
              setStatuses({});
            },
            "data-ocid": "attendance.date_input",
            className: `w-full px-3 py-2 ${GLASS_INPUT$2}`
          }
        )
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 20, className: "animate-spin text-white/50" }) }) : students.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-8 rounded-2xl",
        style: GLASS_SECTION_STYLE$2,
        "data-ocid": "attendance.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 32, className: "text-white/20 mx-auto mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-sm font-body", children: "কোনো ছাত্র নিবন্ধিত নেই" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION$2, style: GLASS_SECTION_STYLE$2, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/60 text-xs font-body", children: [
          "মোট ছাত্র: ",
          students.length,
          " · উপস্থিত:",
          " ",
          Object.values(statuses).filter(
            (s) => s === AttendanceStatus.present
          ).length
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", "data-ocid": "attendance.student_list", children: students.map((s, i) => {
          const key = s.id.toText();
          const status = statuses[key] ?? AttendanceStatus.absent;
          const isPresent = status === AttendanceStatus.present;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-center justify-between rounded-xl px-4 py-3",
              style: {
                background: isPresent ? "oklch(0.45 0.16 150 / 0.15)" : "oklch(0.55 0.22 25 / 0.12)",
                border: `1px solid ${isPresent ? "oklch(0.6 0.16 150 / 0.4)" : "oklch(0.65 0.22 25 / 0.3)"}`
              },
              "data-ocid": `attendance.student.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm font-body truncate", children: s.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/50 text-xs font-body", children: [
                    "রোল: ",
                    s.studentId,
                    s.className ? ` · শ্রেণী: ${s.className}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggle(s.id),
                    "data-ocid": `attendance.toggle.${i + 1}`,
                    className: "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold font-body transition-smooth shrink-0 ml-3",
                    style: {
                      background: isPresent ? "oklch(0.45 0.16 150 / 0.3)" : "oklch(0.55 0.22 25 / 0.25)",
                      border: `1px solid ${isPresent ? "oklch(0.6 0.16 150 / 0.5)" : "oklch(0.65 0.22 25 / 0.4)"}`,
                      color: isPresent ? "oklch(0.85 0.12 150)" : "oklch(0.85 0.12 25)"
                    },
                    children: [
                      isPresent ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 13 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 13 }),
                      isPresent ? "উপস্থিত" : "অনুপস্থিত"
                    ]
                  }
                )
              ]
            },
            key
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: handleRecord,
          disabled: recordMutation.isPending || students.length === 0,
          "data-ocid": "attendance.record_button",
          className: "w-full font-body font-semibold text-white rounded-xl transition-smooth",
          style: {
            background: saved ? "oklch(0.45 0.16 150 / 0.85)" : "oklch(0.35 0.09 268 / 0.95)",
            border: saved ? "1px solid oklch(0.6 0.16 150 / 0.5)" : "1px solid oklch(0.55 0.12 268 / 0.5)"
          },
          children: [
            recordMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 16, className: "mr-2 animate-spin" }) : saved ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 16, className: "mr-2" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 16, className: "mr-2" }),
            saved ? "সফলভাবে রেকর্ড হয়েছে" : "রেকর্ড করুন"
          ]
        }
      ),
      recordMutation.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs mt-1",
          style: { color: "oklch(0.72 0.18 25)" },
          "data-ocid": "attendance.error_state",
          children: "রেকর্ড করতে সমস্যা হয়েছে।"
        }
      )
    ] })
  ] });
}
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const GLASS_SECTION$1 = "rounded-2xl p-5 mb-5 space-y-4";
const GLASS_SECTION_STYLE$1 = {
  background: "oklch(1 0 0 / 0.06)",
  border: "1px solid oklch(1 0 0 / 0.14)"
};
const GLASS_INPUT$1 = "bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-white/50 focus:ring-0 font-body rounded-lg";
function todayDateString() {
  return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
}
function dateStringToMs(ds) {
  return BigInt(new Date(ds).getTime()) * 1000000n;
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("bn-BD", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}
function PaymentTab() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  const [studentPrincipal, setStudentPrincipal] = reactExports.useState("");
  const [amount, setAmount] = reactExports.useState("");
  const [date, setDate] = reactExports.useState(todayDateString);
  const [method, setMethod] = reactExports.useState(PaymentMethod.cash);
  const [notes, setNotes] = reactExports.useState("");
  const { data: students = [], isLoading: studentsLoading } = useQuery({
    queryKey: ["paymentStudents"],
    queryFn: async () => actor ? actor.listStudents() : [],
    enabled: !!actor
  });
  const { data: transactions = [], isLoading: txLoading } = useQuery({
    queryKey: ["allPayments"],
    queryFn: async () => actor ? actor.listAllPaymentTransactions() : [],
    enabled: !!actor
  });
  const addMutation = useMutation({
    mutationFn: async (tx) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addPaymentTransaction(tx);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["allPayments"] });
      setStudentPrincipal("");
      setAmount("");
      setDate(todayDateString());
      setNotes("");
    }
  });
  const handleAdd = () => {
    if (!studentPrincipal.trim() || !amount.trim()) return;
    const amountNum = Number(amount);
    if (!Number.isFinite(amountNum) || amountNum <= 0) return;
    const student = students.find(
      (s) => s.id.toText() === studentPrincipal.trim() || s.studentId === studentPrincipal.trim()
    );
    if (!student) return;
    const tx = {
      id: BigInt(Date.now()),
      studentId: student.id,
      amount: BigInt(Math.round(amountNum)),
      date: dateStringToMs(date),
      method,
      recordedBy: student.id,
      // backend replaces with caller's principal
      notes: notes.trim()
    };
    addMutation.mutate(tx);
  };
  const studentName = (id) => {
    const s = students.find((st) => st.id.toText() === id.toText());
    return s ? s.name : `${id.toText().slice(0, 10)}...`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION$1, style: GLASS_SECTION_STYLE$1, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Banknote, { size: 16, className: "text-amber-300" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-white font-semibold text-base font-body", children: "পেমেন্ট যোগ করুন" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "ছাত্র নির্বাচন করুন" }),
          studentsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin text-white/50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/40 text-xs font-body", children: "লোড হচ্ছে..." })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              value: studentPrincipal,
              onChange: (e) => setStudentPrincipal(e.target.value),
              "data-ocid": "payment.student_select",
              className: `w-full px-3 py-2 ${GLASS_INPUT$1} appearance-none`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", className: "bg-primary text-primary-foreground", children: "ছাত্র বেছে নিন" }),
                students.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "option",
                  {
                    value: s.id.toText(),
                    className: "bg-primary text-primary-foreground",
                    children: [
                      s.name,
                      " (",
                      s.studentId,
                      s.className ? ` · ${s.className}` : "",
                      ")"
                    ]
                  },
                  s.id.toText()
                ))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "পরিমাণ (৳)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: "1",
                className: GLASS_INPUT$1,
                placeholder: "0",
                value: amount,
                onChange: (e) => setAmount(e.target.value),
                "data-ocid": "payment.amount_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "তারিখ" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "date",
                value: date,
                onChange: (e) => setDate(e.target.value),
                "data-ocid": "payment.date_input",
                className: `w-full px-3 py-2 ${GLASS_INPUT$1}`
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "পদ্ধতি" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", "data-ocid": "payment.method_selector", children: [PaymentMethod.cash, PaymentMethod.bank].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setMethod(m),
              "data-ocid": `payment.method.${m}`,
              className: "flex-1 rounded-lg py-2 text-sm font-semibold font-body transition-smooth",
              style: {
                background: method === m ? "oklch(0.35 0.09 268 / 0.9)" : "oklch(1 0 0 / 0.08)",
                border: method === m ? "1px solid oklch(0.65 0.12 268 / 0.6)" : "1px solid oklch(1 0 0 / 0.1)",
                color: "white"
              },
              children: m === PaymentMethod.cash ? "নগদ" : "ব্যাংক"
            },
            m
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "মন্তব্য (ঐচ্ছিক)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              className: `${GLASS_INPUT$1} resize-none`,
              placeholder: "কোনো বিশেষ নোট থাকলে লিখুন...",
              rows: 2,
              value: notes,
              onChange: (e) => setNotes(e.target.value),
              "data-ocid": "payment.notes_textarea"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: handleAdd,
          disabled: !studentPrincipal || !amount || addMutation.isPending,
          "data-ocid": "payment.add_button",
          className: "w-full font-body font-semibold text-white rounded-xl transition-smooth",
          style: {
            background: "oklch(0.35 0.09 268 / 0.95)",
            border: "1px solid oklch(0.55 0.12 268 / 0.5)"
          },
          children: [
            addMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 15, className: "mr-2 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15, className: "mr-2" }),
            "যোগ করুন"
          ]
        }
      ),
      addMutation.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs mt-1",
          style: { color: "oklch(0.72 0.18 25)" },
          "data-ocid": "payment.error_state",
          children: "পেমেন্ট যোগ করতে সমস্যা হয়েছে।"
        }
      )
    ] }),
    txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 20, className: "animate-spin text-white/50" }) }) : transactions.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION$1, style: GLASS_SECTION_STYLE$1, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 15, className: "text-amber-300" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/60 text-xs font-body", children: [
          "সকল লেনদেন (",
          transactions.length,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto -mx-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "table",
        {
          className: "w-full min-w-[420px] text-xs font-body",
          "data-ocid": "payment.transaction_list",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: ["ছাত্রের নাম", "তারিখ", "পরিমাণ (৳)", "পদ্ধতি"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "text-left pb-2 font-semibold",
                style: { color: "oklch(0.75 0.08 268)" },
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "space-y-1", children: transactions.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "rounded-lg",
                style: { borderBottom: "1px solid oklch(1 0 0 / 0.06)" },
                "data-ocid": `payment.transaction.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-3 text-white font-medium", children: studentName(tx.studentId) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      className: "py-2 pr-3",
                      style: { color: "oklch(0.8 0.04 268)" },
                      children: formatDate(tx.date)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "td",
                    {
                      className: "py-2 pr-3 font-semibold",
                      style: { color: "oklch(0.85 0.14 150)" },
                      children: [
                        "৳",
                        tx.amount.toString()
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "rounded-md px-2 py-0.5 text-xs font-semibold",
                      style: {
                        background: tx.method === PaymentMethod.cash ? "oklch(0.83 0.19 84 / 0.2)" : "oklch(0.65 0.12 268 / 0.2)",
                        color: tx.method === PaymentMethod.cash ? "oklch(0.83 0.19 84)" : "oklch(0.75 0.12 268)"
                      },
                      children: tx.method === PaymentMethod.cash ? "নগদ" : "ব্যাংক"
                    }
                  ) })
                ]
              },
              tx.id.toString()
            )) })
          ]
        }
      ) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-8 rounded-2xl",
        style: GLASS_SECTION_STYLE$1,
        "data-ocid": "payment.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 32, className: "text-white/20 mx-auto mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-sm font-body", children: "এখনো কোনো লেনদেন নেই" })
        ]
      }
    )
  ] });
}
const GLASS_INPUT = "bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-white/50 focus:ring-0 font-body rounded-lg";
const GLASS_SECTION = "rounded-2xl p-5 mb-5 space-y-4";
const GLASS_SECTION_STYLE = {
  background: "oklch(1 0 0 / 0.06)",
  border: "1px solid oklch(1 0 0 / 0.14)"
};
const ROW_STYLE = {
  background: "oklch(1 0 0 / 0.08)",
  border: "1px solid oklch(1 0 0 / 0.12)"
};
function SectionTitle({
  icon,
  label
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-amber-300", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-white font-semibold text-base font-body", children: label })
  ] });
}
function NotAdminBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-start gap-3 rounded-2xl p-4 mb-5",
      style: {
        background: "oklch(0.55 0.22 25 / 0.18)",
        border: "1px solid oklch(0.65 0.22 25 / 0.4)"
      },
      "data-ocid": "admin.not_admin_banner",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TriangleAlert,
          {
            size: 20,
            className: "shrink-0 mt-0.5",
            style: { color: "oklch(0.72 0.18 25)" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-semibold font-body text-sm",
              style: { color: "oklch(0.85 0.12 25)" },
              children: "অ্যাক্সেস সীমাবদ্ধ"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-body text-xs mt-0.5",
              style: { color: "oklch(0.75 0.10 25)" },
              children: "এই পেইজটি শুধুমাত্র অ্যাডমিনদের জন্য। আপনার অ্যাডমিন সুবিধা নেই।"
            }
          )
        ] })
      ]
    }
  );
}
function MembersTab() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  const [name, setName] = reactExports.useState("");
  const [memberId, setMemberId] = reactExports.useState("");
  const [classSubject, setClassSubject] = reactExports.useState("");
  const [principalText, setPrincipalText] = reactExports.useState("");
  const [role, setRole] = reactExports.useState("student");
  const [formError, setFormError] = reactExports.useState("");
  const { data: students = [], isLoading: studentsLoading } = useQuery({
    queryKey: ["adminStudents"],
    queryFn: async () => actor ? actor.listStudents() : [],
    enabled: !!actor
  });
  const { data: teachers = [], isLoading: teachersLoading } = useQuery({
    queryKey: ["adminTeachers"],
    queryFn: async () => actor ? actor.listTeachers() : [],
    enabled: !!actor
  });
  const addStudentMutation = useMutation({
    mutationFn: async (profile) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.upsertStudentProfile(profile);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminStudents"] })
  });
  const addTeacherMutation = useMutation({
    mutationFn: async (profile) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.upsertTeacherProfile(profile);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminTeachers"] })
  });
  const removeStudentMutation = useMutation({
    mutationFn: async (userId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removeStudentProfile(userId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminStudents"] })
  });
  const removeTeacherMutation = useMutation({
    mutationFn: async (userId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removeTeacherProfile(userId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminTeachers"] })
  });
  const handleAdd = () => {
    setFormError("");
    if (!name.trim() || !memberId.trim() || !principalText.trim()) return;
    let principal;
    try {
      principal = Principal.fromText(principalText.trim());
    } catch {
      setFormError("অবৈধ ইন্টারনেট আইডি। সঠিক Principal টেক্সট দিন।");
      return;
    }
    if (role === "student") {
      addStudentMutation.mutate(
        {
          id: principal,
          name: name.trim(),
          studentId: memberId.trim(),
          className: classSubject.trim(),
          joinDate: BigInt(Date.now()) * 1000000n
        },
        {
          onSuccess: () => {
            setName("");
            setMemberId("");
            setClassSubject("");
            setPrincipalText("");
          }
        }
      );
    } else {
      addTeacherMutation.mutate(
        {
          id: principal,
          name: name.trim(),
          teacherId: memberId.trim(),
          subjects: classSubject.trim() ? [classSubject.trim()] : [],
          joinDate: BigInt(Date.now()) * 1000000n
        },
        {
          onSuccess: () => {
            setName("");
            setMemberId("");
            setClassSubject("");
            setPrincipalText("");
          }
        }
      );
    }
  };
  const isPending = addStudentMutation.isPending || addTeacherMutation.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION, style: GLASS_SECTION_STYLE, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 16 }), label: "নতুন সদস্য যোগ করুন" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mb-1", "data-ocid": "admin.role_selector", children: ["student", "teacher"].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setRole(r),
          "data-ocid": `admin.role.${r}`,
          className: "flex-1 rounded-lg py-2 text-sm font-semibold font-body transition-smooth",
          style: {
            background: role === r ? "oklch(0.35 0.09 268 / 0.9)" : "oklch(1 0 0 / 0.08)",
            border: role === r ? "1px solid oklch(0.65 0.12 268 / 0.6)" : "1px solid oklch(1 0 0 / 0.1)",
            color: "white"
          },
          children: r === "student" ? "ছাত্র" : "শিক্ষক"
        },
        r
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "ইন্টারনেট আইডি (Principal)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              className: GLASS_INPUT,
              placeholder: "যেমন: aaaaa-bbbbb-ccccc-...",
              value: principalText,
              onChange: (e) => setPrincipalText(e.target.value),
              "data-ocid": "admin.member_principal_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "নাম" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              className: GLASS_INPUT,
              placeholder: "নাম লিখুন",
              value: name,
              onChange: (e) => setName(e.target.value),
              "data-ocid": "admin.member_name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: role === "student" ? "রোল / আইডি" : "শিক্ষক আইডি" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              className: GLASS_INPUT,
              placeholder: role === "student" ? "রোল নম্বর" : "শিক্ষক আইডি",
              value: memberId,
              onChange: (e) => setMemberId(e.target.value),
              "data-ocid": "admin.member_id_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: role === "student" ? "শ্রেণী" : "বিষয়" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              className: GLASS_INPUT,
              placeholder: role === "student" ? "শ্রেণী (যেমনঃ ৬ষ্ঠ)" : "বিষয় (যেমনঃ গণিত)",
              value: classSubject,
              onChange: (e) => setClassSubject(e.target.value),
              "data-ocid": "admin.member_class_input"
            }
          )
        ] })
      ] }),
      formError && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs",
          style: { color: "oklch(0.72 0.18 25)" },
          "data-ocid": "admin.member_form.error_state",
          children: formError
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: handleAdd,
          disabled: !name.trim() || !memberId.trim() || !principalText.trim() || isPending,
          "data-ocid": "admin.add_member_button",
          className: "w-full mt-1 font-body font-semibold text-white rounded-xl transition-smooth",
          style: {
            background: "oklch(0.35 0.09 268 / 0.95)",
            border: "1px solid oklch(0.55 0.12 268 / 0.5)"
          },
          children: [
            isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 16, className: "mr-2 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, className: "mr-2" }),
            role === "student" ? "ছাত্র যোগ করুন" : "শিক্ষক যোগ করুন"
          ]
        }
      )
    ] }),
    studentsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 20, className: "animate-spin text-white/50" }) }) : students.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION, style: GLASS_SECTION_STYLE, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 16 }),
          label: `ছাত্র তালিকা (${students.length})`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", "data-ocid": "admin.student_list", children: students.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "li",
        {
          className: "flex items-center justify-between rounded-xl px-4 py-2.5",
          style: ROW_STYLE,
          "data-ocid": `admin.student.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm font-body truncate", children: s.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/50 text-xs font-body", children: [
                "আইডি: ",
                s.studentId,
                s.className ? ` · শ্রেণী: ${s.className}` : ""
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeStudentMutation.mutate(s.id),
                "data-ocid": `admin.student.delete_button.${i + 1}`,
                className: "ml-3 shrink-0 transition-colors",
                style: { color: "oklch(0.72 0.18 25 / 0.6)" },
                "aria-label": "মুছে ফেলুন",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
              }
            )
          ]
        },
        s.id.toText()
      )) })
    ] }),
    teachersLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 20, className: "animate-spin text-white/50" }) }) : teachers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION, style: GLASS_SECTION_STYLE, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 16 }),
          label: `শিক্ষক তালিকা (${teachers.length})`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", "data-ocid": "admin.teacher_list", children: teachers.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "li",
        {
          className: "flex items-center justify-between rounded-xl px-4 py-2.5",
          style: ROW_STYLE,
          "data-ocid": `admin.teacher.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm font-body truncate", children: t.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/50 text-xs font-body", children: [
                "আইডি: ",
                t.teacherId,
                t.subjects.length > 0 ? ` · বিষয়: ${t.subjects.join(", ")}` : ""
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeTeacherMutation.mutate(t.id),
                "data-ocid": `admin.teacher.delete_button.${i + 1}`,
                className: "ml-3 shrink-0 transition-colors",
                style: { color: "oklch(0.72 0.18 25 / 0.6)" },
                "aria-label": "মুছে ফেলুন",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
              }
            )
          ]
        },
        t.id.toText()
      )) })
    ] }),
    !studentsLoading && !teachersLoading && students.length === 0 && teachers.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-8 rounded-2xl",
        style: GLASS_SECTION_STYLE,
        "data-ocid": "admin.members_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 32, className: "text-white/20 mx-auto mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-sm font-body", children: "এখনো কোনো সদস্য যোগ করা হয়নি" })
        ]
      }
    )
  ] });
}
function ContentTab() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  const [videoTitle, setVideoTitle] = reactExports.useState("");
  const [videoUrl, setVideoUrl] = reactExports.useState("");
  const [videoDesc, setVideoDesc] = reactExports.useState("");
  const [pdfTitle, setPdfTitle] = reactExports.useState("");
  const [pdfUrl, setPdfUrl] = reactExports.useState("");
  const { data: videos = [], isLoading: videosLoading } = useQuery({
    queryKey: ["adminVideos"],
    queryFn: async () => actor ? actor.listVideoLectures() : [],
    enabled: !!actor
  });
  const { data: pdfs = [], isLoading: pdfsLoading } = useQuery({
    queryKey: ["adminPdfs"],
    queryFn: async () => actor ? actor.listPdfResources() : [],
    enabled: !!actor
  });
  const addVideoMutation = useMutation({
    mutationFn: async (data) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addVideoLecture(
        data.title,
        data.description,
        data.youtubeUrl
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminVideos"] })
  });
  const removeVideoMutation = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removeVideoLecture(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminVideos"] })
  });
  const addPdfMutation = useMutation({
    mutationFn: async (data) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addPdfResource(data.title, data.pdfUrl);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminPdfs"] })
  });
  const removePdfMutation = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removePdfResource(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminPdfs"] })
  });
  const addVideo = () => {
    if (!videoTitle.trim() || !videoUrl.trim()) return;
    addVideoMutation.mutate(
      {
        title: videoTitle.trim(),
        description: videoDesc.trim(),
        youtubeUrl: videoUrl.trim()
      },
      {
        onSuccess: () => {
          setVideoTitle("");
          setVideoUrl("");
          setVideoDesc("");
        }
      }
    );
  };
  const addPdf = () => {
    if (!pdfTitle.trim() || !pdfUrl.trim()) return;
    addPdfMutation.mutate(
      { title: pdfTitle.trim(), pdfUrl: pdfUrl.trim() },
      {
        onSuccess: () => {
          setPdfTitle("");
          setPdfUrl("");
        }
      }
    );
  };
  const extractYtId = (url) => {
    const m = url.match(/(?:v=|youtu\.be\/|embed\/)([-\w]{11})/);
    return m ? m[1] : null;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION, style: GLASS_SECTION_STYLE, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { size: 16 }), label: "ভিডিও লেকচার যোগ করুন" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "শিরোনাম" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              className: GLASS_INPUT,
              placeholder: "ভিডিওর শিরোনাম লিখুন",
              value: videoTitle,
              onChange: (e) => setVideoTitle(e.target.value),
              "data-ocid": "admin.video_title_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "YouTube URL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              className: GLASS_INPUT,
              placeholder: "https://youtube.com/watch?v=...",
              value: videoUrl,
              onChange: (e) => setVideoUrl(e.target.value),
              "data-ocid": "admin.video_url_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "বিবরণ" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              className: `${GLASS_INPUT} resize-none`,
              placeholder: "ভিডিওর সংক্ষিপ্ত বিবরণ",
              rows: 2,
              value: videoDesc,
              onChange: (e) => setVideoDesc(e.target.value),
              "data-ocid": "admin.video_desc_input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: addVideo,
          disabled: !videoTitle.trim() || !videoUrl.trim() || addVideoMutation.isPending,
          "data-ocid": "admin.add_video_button",
          className: "w-full font-body font-semibold text-white rounded-xl transition-smooth",
          style: {
            background: "oklch(0.35 0.09 268 / 0.95)",
            border: "1px solid oklch(0.55 0.12 268 / 0.5)"
          },
          children: [
            addVideoMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 15, className: "mr-2 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { size: 15, className: "mr-2" }),
            "ভিডিও যোগ করুন"
          ]
        }
      ),
      addVideoMutation.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs mt-1",
          style: { color: "oklch(0.72 0.18 25)" },
          "data-ocid": "admin.video.error_state",
          children: "ভিডিও যোগ করতে সমস্যা হয়েছে।"
        }
      )
    ] }),
    videosLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 20, className: "animate-spin text-white/50" }) }) : videos.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION, style: GLASS_SECTION_STYLE, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { size: 16 }),
          label: `যোগ করা ভিডিও (${videos.length})`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", "data-ocid": "admin.video_list", children: videos.map((v, i) => {
        const ytId = extractYtId(v.youtubeUrl);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "flex gap-3 rounded-xl p-3",
            style: ROW_STYLE,
            "data-ocid": `admin.video.item.${i + 1}`,
            children: [
              ytId && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: `https://img.youtube.com/vi/${ytId}/mqdefault.jpg`,
                  alt: v.title,
                  className: "w-20 h-14 rounded-lg object-cover shrink-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm font-body truncate", children: v.title }),
                v.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs font-body line-clamp-2 mt-0.5", children: v.description })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => removeVideoMutation.mutate(v.id),
                  "data-ocid": `admin.video.delete_button.${i + 1}`,
                  className: "shrink-0 transition-colors",
                  style: { color: "oklch(0.72 0.18 25 / 0.6)" },
                  "aria-label": "মুছে ফেলুন",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
                }
              )
            ]
          },
          v.id.toString()
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION, style: GLASS_SECTION_STYLE, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 16 }),
          label: "PDF রিসোর্স যোগ করুন"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "শিরোনাম" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              className: GLASS_INPUT,
              placeholder: "PDF এর শিরোনাম",
              value: pdfTitle,
              onChange: (e) => setPdfTitle(e.target.value),
              "data-ocid": "admin.pdf_title_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "PDF URL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              className: GLASS_INPUT,
              placeholder: "https://example.com/document.pdf",
              value: pdfUrl,
              onChange: (e) => setPdfUrl(e.target.value),
              "data-ocid": "admin.pdf_url_input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: addPdf,
          disabled: !pdfTitle.trim() || !pdfUrl.trim() || addPdfMutation.isPending,
          "data-ocid": "admin.add_pdf_button",
          className: "w-full font-body font-semibold text-white rounded-xl transition-smooth",
          style: {
            background: "oklch(0.35 0.09 268 / 0.95)",
            border: "1px solid oklch(0.55 0.12 268 / 0.5)"
          },
          children: [
            addPdfMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 15, className: "mr-2 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 15, className: "mr-2" }),
            "PDF যোগ করুন"
          ]
        }
      ),
      addPdfMutation.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs mt-1",
          style: { color: "oklch(0.72 0.18 25)" },
          "data-ocid": "admin.pdf.error_state",
          children: "PDF যোগ করতে সমস্যা হয়েছে।"
        }
      )
    ] }),
    pdfsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 20, className: "animate-spin text-white/50" }) }) : pdfs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION, style: GLASS_SECTION_STYLE, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 16 }),
          label: `যোগ করা PDF (${pdfs.length})`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", "data-ocid": "admin.pdf_list", children: pdfs.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "li",
        {
          className: "flex items-center gap-3 rounded-xl px-4 py-2.5",
          style: ROW_STYLE,
          "data-ocid": `admin.pdf.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 18, className: "text-amber-300 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-sm font-body truncate", children: p.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-xs font-body truncate", children: p.pdfUrl })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removePdfMutation.mutate(p.id),
                "data-ocid": `admin.pdf.delete_button.${i + 1}`,
                className: "shrink-0 transition-colors",
                style: { color: "oklch(0.72 0.18 25 / 0.6)" },
                "aria-label": "মুছে ফেলুন",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
              }
            )
          ]
        },
        p.id.toString()
      )) })
    ] })
  ] });
}
function NoticesTab() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  const [title, setTitle] = reactExports.useState("");
  const [body, setBody] = reactExports.useState("");
  const { data: notices = [], isLoading } = useQuery({
    queryKey: ["adminNotices"],
    queryFn: async () => actor ? actor.listNotices() : [],
    enabled: !!actor
  });
  const publishMutation = useMutation({
    mutationFn: async (data) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.postNotice(data.title, data.body);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminNotices"] })
  });
  const removeMutation = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removeNotice(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminNotices"] })
  });
  const publish = () => {
    if (!title.trim() || !body.trim()) return;
    publishMutation.mutate(
      { title: title.trim(), body: body.trim() },
      {
        onSuccess: () => {
          setTitle("");
          setBody("");
        }
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: GLASS_SECTION, style: GLASS_SECTION_STYLE, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16 }), label: "নতুন নোটিশ প্রকাশ করুন" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "শিরোনাম" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              className: GLASS_INPUT,
              placeholder: "নোটিশের শিরোনাম",
              value: title,
              onChange: (e) => setTitle(e.target.value),
              "data-ocid": "admin.notice_title_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs font-body mb-1 block", children: "নোটিশের বিষয়বস্তু" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              className: `${GLASS_INPUT} resize-none`,
              placeholder: "নোটিশের বিস্তারিত বিবরণ লিখুন...",
              rows: 5,
              value: body,
              onChange: (e) => setBody(e.target.value),
              "data-ocid": "admin.notice_body_input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: publish,
          disabled: !title.trim() || !body.trim() || publishMutation.isPending,
          "data-ocid": "admin.publish_notice_button",
          className: "w-full font-body font-semibold text-white rounded-xl transition-smooth",
          style: {
            background: "oklch(0.45 0.16 150 / 0.85)",
            border: "1px solid oklch(0.6 0.16 150 / 0.5)"
          },
          children: [
            publishMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 15, className: "mr-2 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 15, className: "mr-2" }),
            "প্রকাশ করুন"
          ]
        }
      ),
      publishMutation.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs mt-1",
          style: { color: "oklch(0.72 0.18 25)" },
          "data-ocid": "admin.notice.error_state",
          children: "নোটিশ প্রকাশ করতে সমস্যা হয়েছে।"
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 20, className: "animate-spin text-white/50" }) }) : notices.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "admin.notice_list", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/60 text-xs font-body px-1", children: [
        "প্রকাশিত নোটিশ (",
        notices.length,
        ")"
      ] }),
      notices.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-2xl p-4",
          style: ROW_STYLE,
          "data-ocid": `admin.notice.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm font-body leading-snug", children: n.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "text-xs font-body shrink-0",
                    style: {
                      background: "oklch(0.45 0.16 150 / 0.3)",
                      border: "1px solid oklch(0.6 0.16 150 / 0.4)",
                      color: "oklch(0.85 0.12 150)"
                    },
                    children: "প্রকাশিত"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeMutation.mutate(n.id),
                    "data-ocid": `admin.notice.delete_button.${i + 1}`,
                    className: "transition-colors",
                    style: { color: "oklch(0.72 0.18 25 / 0.6)" },
                    "aria-label": "মুছে ফেলুন",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs font-body leading-relaxed line-clamp-3", children: n.body }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/30 text-xs font-body mt-2", children: new Date(Number(n.postedAt) / 1e6).toLocaleDateString(
              "bn-BD",
              {
                day: "2-digit",
                month: "long",
                year: "numeric"
              }
            ) })
          ]
        },
        n.id.toString()
      ))
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-8 rounded-2xl",
        style: GLASS_SECTION_STYLE,
        "data-ocid": "admin.notices_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 32, className: "text-white/20 mx-auto mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-sm font-body", children: "এখনো কোনো নোটিশ প্রকাশিত হয়নি" })
        ]
      }
    )
  ] });
}
function AdminPage() {
  const { isAdmin, isTeacher, isInitializing } = useAuth();
  const canAccessAttendance = isAdmin || isTeacher;
  const defaultTab = isAdmin ? "members" : "attendance";
  const [activeTab, setActiveTab] = reactExports.useState(defaultTab);
  const TABS = [
    {
      id: "members",
      labelBn: "ছাত্র/শিক্ষক",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 16 }),
      adminOnly: true
    },
    { id: "attendance", labelBn: "উপস্থিতি", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 16 }) },
    {
      id: "payment",
      labelBn: "পেমেন্ট",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Banknote, { size: 16 }),
      adminOnly: true
    },
    {
      id: "content",
      labelBn: "কনটেন্ট",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { size: 16 }),
      adminOnly: true
    },
    {
      id: "notices",
      labelBn: "নোটিশ",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16 }),
      adminOnly: true
    }
  ];
  const visibleTabs = TABS.filter((t) => !t.adminOnly || isAdmin);
  if (isInitializing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-64 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 animate-spin rounded-full border-4 border-white/20 border-t-white" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-24 lg:pb-8 max-w-2xl mx-auto w-full px-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "glass-card p-5 mb-5 animate-fade-in-up",
        "data-ocid": "admin.panel",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "p-2 rounded-xl",
              style: { background: "oklch(0.35 0.09 268 / 0.6)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 22, className: "text-amber-300" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-white font-bold text-xl font-display leading-tight", children: isTeacher && !isAdmin ? "শিক্ষক প্যানেল" : "অ্যাডমিন কন্ট্রোল সেন্টার" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs font-body mt-0.5", children: "ইয়াকুব আলী মডেল একাডেমি" })
          ] }),
          isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              className: "ml-auto shrink-0 font-body text-xs",
              style: {
                background: "oklch(0.45 0.16 150 / 0.3)",
                border: "1px solid oklch(0.6 0.16 150 / 0.4)",
                color: "oklch(0.85 0.12 150)"
              },
              children: "অ্যাডমিন"
            }
          ),
          isTeacher && !isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              className: "ml-auto shrink-0 font-body text-xs",
              style: {
                background: "oklch(0.45 0.12 268 / 0.3)",
                border: "1px solid oklch(0.6 0.12 268 / 0.4)",
                color: "oklch(0.85 0.10 268)"
              },
              children: "শিক্ষক"
            }
          )
        ] })
      }
    ),
    !canAccessAttendance && /* @__PURE__ */ jsxRuntimeExports.jsx(NotAdminBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex rounded-2xl p-1 mb-5 gap-1 overflow-x-auto no-scrollbar",
        style: {
          background: "oklch(1 0 0 / 0.06)",
          border: "1px solid oklch(1 0 0 / 0.12)"
        },
        role: "tablist",
        "data-ocid": "admin.tab_bar",
        children: visibleTabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": activeTab === tab.id,
            onClick: () => setActiveTab(tab.id),
            "data-ocid": `admin.tab.${tab.id}`,
            className: "flex-1 flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold font-body whitespace-nowrap transition-smooth min-w-0",
            style: {
              background: activeTab === tab.id ? "oklch(0.35 0.09 268 / 0.9)" : "transparent",
              color: activeTab === tab.id ? "white" : "oklch(1 0 0 / 0.5)",
              border: activeTab === tab.id ? "1px solid oklch(0.55 0.12 268 / 0.4)" : "1px solid transparent"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0", children: tab.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: tab.labelBn })
            ]
          },
          tab.id
        ))
      }
    ),
    activeTab === "members" && isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(MembersTab, {}),
    activeTab === "attendance" && canAccessAttendance && /* @__PURE__ */ jsxRuntimeExports.jsx(AttendanceTab, {}),
    activeTab === "payment" && isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentTab, {}),
    activeTab === "content" && isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(ContentTab, {}),
    activeTab === "notices" && isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(NoticesTab, {})
  ] });
}
export {
  AdminPage as default
};
