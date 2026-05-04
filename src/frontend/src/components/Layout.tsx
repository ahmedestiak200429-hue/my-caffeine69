import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarCheck,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Wallet,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";

const navItems = [
  { to: "/", icon: LayoutDashboard, labelBn: "ড্যাশবোর্ড", labelEn: "Dashboard" },
  {
    to: "/elearning",
    icon: BookOpen,
    labelBn: "ই-লার্নিং",
    labelEn: "E-Learning",
  },
  { to: "/fees", icon: Wallet, labelBn: "ফিস", labelEn: "Fees" },
];

const authNavItems = [
  {
    to: "/attendance",
    icon: CalendarCheck,
    labelBn: "উপস্থিতি",
    labelEn: "Attendance",
  },
  { to: "/payments", icon: CreditCard, labelBn: "পেমেন্ট", labelEn: "Payments" },
];

const adminNav = {
  to: "/admin",
  icon: Settings,
  labelBn: "অ্যাডমিন",
  labelEn: "Admin",
};

const roleLabels: Record<
  string,
  {
    label: string;
    variant: "default" | "secondary" | "destructive" | "outline";
  }
> = {
  admin: { label: "অ্যাডমিন", variant: "destructive" },
  teacher: { label: "শিক্ষক", variant: "default" },
  student: { label: "শিক্ষার্থী", variant: "secondary" },
  guest: { label: "অতিথি", variant: "outline" },
};

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, isInitializing, isLoggingIn, isAdmin, userRole } =
    useAuth();
  const { login, clear } = useInternetIdentity();
  const queryClient = useQueryClient();

  const handleAuth = () => {
    if (isAuthenticated) {
      clear();
      queryClient.clear();
    } else {
      login();
    }
  };

  const allNavItems = isAuthenticated
    ? isAdmin
      ? [...navItems, ...authNavItems, adminNav]
      : [...navItems, ...authNavItems]
    : navItems;
  const roleInfo = roleLabels[userRole] ?? roleLabels.guest;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.22 0.08 268) 0%, oklch(0.35 0.09 268) 40%, oklch(0.28 0.07 260) 100%)",
      }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-50 border-b shadow-glass"
        style={{
          background: "oklch(1 0.01 0 / 0.12)",
          backdropFilter: "blur(20px)",
          borderColor: "oklch(1 0 0 / 0.2)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Left: menu toggle (mobile) */}
            <button
              type="button"
              data-ocid="layout.menu_toggle"
              className="text-white/80 hover:text-white transition-smooth lg:hidden"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Center: School Branding */}
            <div className="flex-1 text-center">
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <GraduationCap
                  className="text-white/90 hidden sm:block flex-shrink-0"
                  size={28}
                />
                <div className="min-w-0">
                  <h1
                    className="text-lg sm:text-xl font-bold text-white leading-tight truncate"
                    style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                  >
                    ইয়াকুব আলী মডেল একাডেমি
                  </h1>
                  <p
                    className="text-white/70 text-xs sm:text-sm leading-tight"
                    style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                  >
                    স্থাপিতঃ ২০০৯ ইং
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Calligraphy + Auth */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <span
                className="hidden md:block text-white/60 text-xs text-right leading-tight italic"
                style={{
                  fontFamily: "'Noto Sans Bengali', serif",
                  maxWidth: "90px",
                }}
              >
                পড় তোমার
                <br />
                প্রভুর নামে
              </span>
              {isAuthenticated && (
                <Badge
                  variant={roleInfo.variant}
                  className="text-xs hidden sm:flex"
                  data-ocid="layout.role_badge"
                >
                  {roleInfo.label}
                </Badge>
              )}
              <Button
                data-ocid="layout.auth_button"
                size="sm"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/20 hover:text-white bg-white/10 transition-smooth text-xs px-3"
                onClick={handleAuth}
                disabled={isInitializing || isLoggingIn}
              >
                {isInitializing ? (
                  <span className="animate-pulse">লোড...</span>
                ) : isAuthenticated ? (
                  <span className="flex items-center gap-1">
                    <LogOut size={14} />
                    <span className="hidden sm:inline">লগআউট</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <LogIn size={14} />
                    <span className="hidden sm:inline">লগইন</span>
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-56 flex-col pt-16 transition-transform duration-300 lg:relative lg:translate-x-0 lg:pt-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{
            background: "oklch(0.18 0.07 268 / 0.85)",
            backdropFilter: "blur(20px)",
            borderRight: "1px solid oklch(1 0 0 / 0.1)",
          }}
        >
          {/* Sidebar logo (desktop) */}
          <div className="hidden lg:flex flex-col items-center gap-1 px-4 py-5 border-b border-white/10">
            <GraduationCap className="text-white" size={32} />
            <span
              className="text-white font-bold text-xs text-center leading-tight"
              style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
            >
              ইয়াকুব আলী মডেল একাডেমি
            </span>
          </div>

          {/* Nav items */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {allNavItems.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-ocid={`nav.${item.labelEn.toLowerCase()}_link`}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-smooth ${
                    isActive
                      ? "bg-white/20 text-white shadow-sm"
                      : "text-white/60 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <item.icon size={18} className="flex-shrink-0" />
                  <span
                    style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                  >
                    {item.labelBn}
                  </span>
                </Link>
              );
            })}
          </nav>

          {isAdmin && (
            <div className="px-3 pb-4">
              <Link
                to="/admin"
                data-ocid="nav.admin_link"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-amber-300/80 hover:text-amber-200 hover:bg-white/10 transition-smooth"
              >
                <ShieldCheck size={14} />
                <span style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}>
                  অ্যাডমিন প্যানেল
                </span>
              </Link>
            </div>
          )}
        </aside>

        {/* Sidebar overlay (mobile) */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            role="button"
            tabIndex={0}
            aria-label="Close navigation"
            onClick={() => setSidebarOpen(false)}
            onKeyDown={(e) =>
              (e.key === "Enter" || e.key === " ") && setSidebarOpen(false)
            }
          />
        )}

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="min-h-full p-4 sm:p-6">{children}</div>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around px-2 py-2 border-t"
        style={{
          background: "oklch(0.18 0.07 268 / 0.95)",
          backdropFilter: "blur(20px)",
          borderColor: "oklch(1 0 0 / 0.15)",
        }}
      >
        {allNavItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              data-ocid={`bottom_nav.${item.labelEn.toLowerCase()}_link`}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-smooth ${
                isActive ? "text-white" : "text-white/50"
              }`}
            >
              <item.icon size={20} />
              <span
                className="text-[10px] leading-none"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                {item.labelBn}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <footer
        className="hidden lg:block text-center py-3 text-white/30 text-xs border-t"
        style={{ borderColor: "oklch(1 0 0 / 0.1)" }}
      >
        &copy; {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          className="underline hover:text-white/60 transition-smooth"
          target="_blank"
          rel="noreferrer"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
