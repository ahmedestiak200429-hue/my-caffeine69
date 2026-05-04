import { t as useInternetIdentity, j as jsxRuntimeExports, N as Navigate, G as GraduationCap, b as Button, v as LogIn } from "./index-CGUZVSht.js";
function LoginPage() {
  const { login, isAuthenticated, isInitializing, loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === "logging-in";
  if (isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-full min-h-[60vh] items-center justify-center pb-20 lg:pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card p-8 text-center w-full max-w-sm animate-fade-in-up",
      "data-ocid": "login.panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { size: 48, className: "text-white/80 mx-auto mb-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "text-white font-bold text-xl mb-1",
            style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
            children: "ইয়াকুব আলী মডেল একাডেমি"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-white/60 text-sm mb-6",
            style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
            children: "স্থাপিতঃ ২০০৯ ইং"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-white/50 text-xs mb-6",
            style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
            children: "আপনার একাউন্টে প্রবেশ করতে Internet Identity ব্যবহার করুন"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": "login.submit_button",
            className: "w-full bg-white text-primary font-semibold hover:bg-white/90 transition-smooth",
            onClick: login,
            disabled: isInitializing || isLoggingIn,
            children: isInitializing ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-pulse", children: "লোড হচ্ছে..." }) : isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-4 animate-spin rounded-full border-2 border-primary/30 border-t-primary" }),
              "লগইন হচ্ছে..."
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { size: 16 }),
              " Internet Identity দিয়ে লগইন"
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-white/30 text-xs mt-4",
            style: { fontFamily: "'Noto Sans Bengali', sans-serif" },
            children: "পড় তোমার প্রভুর নামে"
          }
        )
      ]
    }
  ) });
}
export {
  LoginPage as default
};
