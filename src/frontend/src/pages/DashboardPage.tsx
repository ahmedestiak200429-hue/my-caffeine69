import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { sampleFinancialRecord, sampleNotices } from "@/data/sampleData";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChevronRight,
  GraduationCap,
  Users,
  Wallet,
} from "lucide-react";

const roleLabels: Record<string, string> = {
  admin: "প্রশাসক",
  teacher: "শিক্ষক",
  student: "ছাত্র",
  guest: "অতিথি",
};

const roleColors: Record<string, string> = {
  admin: "oklch(0.75 0.2 25 / 0.9)",
  teacher: "oklch(0.65 0.18 145 / 0.9)",
  student: "oklch(0.65 0.15 268 / 0.9)",
  guest: "oklch(0.6 0.05 268 / 0.6)",
};

function formatDate(nanosTimestamp: bigint): string {
  const ms = Number(nanosTimestamp / BigInt(1_000_000));
  const d = new Date(ms);
  return d.toLocaleDateString("bn-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getPendingDues(record: typeof sampleFinancialRecord): bigint {
  const total = record.tuitionAmount + record.miscCharges;
  const paid = record.amountPaid;
  return total > paid ? total - paid : BigInt(0);
}

export default function DashboardPage() {
  const { isAuthenticated, isInitializing, userRole } = useAuth();
  const currentMonth = new Date().toLocaleDateString("bn-BD", {
    month: "long",
    year: "numeric",
  });
  const pendingDues = getPendingDues(sampleFinancialRecord);
  const roleBengali = roleLabels[userRole] ?? roleLabels.guest;

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      {/* School Hero Header */}
      <div
        data-ocid="dashboard.school_header"
        className="relative rounded-2xl overflow-hidden animate-fade-in-up"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.25 0.12 268 / 0.85) 0%, oklch(0.18 0.08 268 / 0.9) 100%)",
          backdropFilter: "blur(20px)",
          border: "1px solid oklch(1 0 0 / 0.2)",
        }}
      >
        <div
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10 pointer-events-none"
          style={{ background: "oklch(0.75 0.15 200)" }}
        />
        <div
          className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-10 pointer-events-none"
          style={{ background: "oklch(0.7 0.18 268)" }}
        />
        <div className="relative flex items-start sm:items-center justify-between px-5 py-6 gap-4">
          <div
            className="flex-shrink-0 w-14 h-14 rounded-xl items-center justify-center sm:flex hidden"
            style={{
              background: "oklch(1 0 0 / 0.12)",
              backdropFilter: "blur(8px)",
            }}
          >
            <GraduationCap className="text-white" size={30} />
          </div>
          <div className="flex-1 text-center min-w-0">
            <h1
              className="text-2xl sm:text-3xl font-bold text-white leading-tight"
              style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
            >
              ইয়াকুব আলী মডেল একাডেমি
            </h1>
            <p
              className="text-white/70 text-sm sm:text-base mt-1"
              style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
            >
              স্থাপিতঃ ২০০৯ ইং
            </p>
          </div>
          <div className="flex-shrink-0 text-right">
            <p
              className="text-white/75 text-sm sm:text-base italic leading-tight font-medium"
              style={{
                fontFamily: "'Noto Serif Bengali', 'Noto Sans Bengali', serif",
                maxWidth: "110px",
              }}
            >
              পড় তোমার
              <br />
              প্রভুর নামে
            </p>
          </div>
        </div>
      </div>

      {/* Welcome Card */}
      <div
        data-ocid="dashboard.welcome_card"
        className="glass-card p-5 animate-fade-in-up"
        style={{ animationDelay: "0.05s" }}
      >
        {isInitializing ? (
          <div className="flex items-center gap-4">
            <Skeleton className="h-12 w-12 rounded-full bg-white/10" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-40 bg-white/10" />
              <Skeleton className="h-4 w-28 bg-white/10" />
            </div>
          </div>
        ) : isAuthenticated ? (
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl"
              style={{ background: roleColors[userRole] ?? roleColors.guest }}
            >
              {roleBengali.charAt(0)}
            </div>
            <div className="min-w-0">
              <p
                className="text-white font-semibold text-lg leading-snug"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                স্বাগতম!
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="text-white/70 text-sm"
                  style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                >
                  ভূমিকা:
                </span>
                <span
                  className="text-white font-medium text-sm px-2.5 py-0.5 rounded-full"
                  style={{
                    background: roleColors[userRole] ?? roleColors.guest,
                  }}
                >
                  {roleBengali}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p
                className="text-white font-semibold text-lg"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                ইয়াকুব আলী মডেল একাডেমিতে স্বাগতম
              </p>
              <p
                className="text-white/60 text-sm mt-1"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                সম্পূর্ণ সুবিধা পেতে লগইন করুন
              </p>
            </div>
            <Badge variant="outline" className="border-white/30 text-white/70">
              অতিথি
            </Badge>
          </div>
        )}
      </div>

      {/* Quick Stats Row */}
      <div
        className="grid grid-cols-3 gap-3 animate-fade-in-up"
        style={{ animationDelay: "0.1s" }}
        data-ocid="dashboard.stats_row"
      >
        {[
          { icon: Users, label: "মোট শিক্ষার্থী", value: "২৪৫", sub: "জন" },
          { icon: GraduationCap, label: "মোট শিক্ষক", value: "১৮", sub: "জন" },
          {
            icon: CalendarDays,
            label: "চলতি মাস",
            value: currentMonth,
            sub: "",
          },
        ].map((stat, i) => (
          <div
            key={stat.label}
            data-ocid={`dashboard.stat_card.${i + 1}`}
            className="glass-card p-3 sm:p-4 flex flex-col items-center text-center gap-1"
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center mb-1"
              style={{ background: "oklch(1 0 0 / 0.12)" }}
            >
              <stat.icon className="text-white/80" size={18} />
            </div>
            <p
              className="text-white font-bold text-lg sm:text-xl leading-none"
              style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
            >
              {stat.value}
            </p>
            {stat.sub && (
              <span
                className="text-white/50 text-xs"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                {stat.sub}
              </span>
            )}
            <p
              className="text-white/60 text-xs leading-tight mt-0.5"
              style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Main grid: Notices + Financial */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Notices Board */}
        <div
          className="lg:col-span-3 glass-card p-5 animate-fade-in-up"
          style={{ animationDelay: "0.15s" }}
          data-ocid="dashboard.notices_section"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bell className="text-white/80" size={18} />
              <h2
                className="text-white font-bold text-lg"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                নোটিশ বোর্ড
              </h2>
            </div>
            <Badge
              variant="secondary"
              className="bg-white/10 text-white/70 border-none text-xs"
            >
              {sampleNotices.length}টি নোটিশ
            </Badge>
          </div>
          <div className="space-y-3">
            {sampleNotices.map((notice, idx) => (
              <div
                key={notice.id.toString()}
                data-ocid={`dashboard.notice_card.${idx + 1}`}
                className="rounded-xl p-4 transition-smooth hover:bg-white/5"
                style={{
                  background: "oklch(1 0 0 / 0.07)",
                  borderLeft: "3px solid oklch(0.65 0.18 268 / 0.8)",
                }}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3
                    className="text-white font-semibold text-sm leading-snug"
                    style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                  >
                    {notice.title}
                  </h3>
                  <span
                    className="text-white/40 text-xs flex-shrink-0"
                    style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                  >
                    {formatDate(notice.postedAt)}
                  </span>
                </div>
                <p
                  className="text-white/65 text-sm leading-relaxed line-clamp-2"
                  style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                >
                  {notice.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Card */}
        <div
          className="lg:col-span-2 glass-card p-5 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
          data-ocid="dashboard.financial_card"
        >
          <div className="flex items-center gap-2 mb-4">
            <Wallet className="text-white/80" size={18} />
            <h2
              className="text-white font-bold text-lg"
              style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
            >
              আর্থিক বিবরণী
            </h2>
          </div>
          <div className="space-y-3">
            <div
              className="rounded-xl p-4"
              style={{ background: "oklch(1 0 0 / 0.08)" }}
              data-ocid="dashboard.total_due"
            >
              <p
                className="text-white/60 text-xs mb-1"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                মোট বকেয়া
              </p>
              <p
                className="text-white font-bold text-2xl"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                ৳{" "}
                {Number(
                  sampleFinancialRecord.tuitionAmount +
                    sampleFinancialRecord.miscCharges,
                ).toLocaleString("bn-BD")}
              </p>
            </div>
            <div
              className="rounded-xl p-4"
              style={{ background: "oklch(1 0 0 / 0.08)" }}
              data-ocid="dashboard.amount_paid"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p
                    className="text-white/60 text-xs mb-1"
                    style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                  >
                    পরিশোধিত
                  </p>
                  <p
                    className="text-white font-bold text-xl"
                    style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                  >
                    ৳{" "}
                    {Number(sampleFinancialRecord.amountPaid).toLocaleString(
                      "bn-BD",
                    )}
                  </p>
                </div>
                <span
                  className="px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "oklch(0.65 0.18 145 / 0.3)",
                    color: "oklch(0.85 0.15 145)",
                  }}
                >
                  পরিশোধ
                </span>
              </div>
            </div>
            <div
              className="rounded-xl p-4"
              style={{ background: "oklch(1 0 0 / 0.08)" }}
              data-ocid="dashboard.pending_dues"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p
                    className="text-white/60 text-xs mb-1"
                    style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                  >
                    বাকি পরিমাণ
                  </p>
                  <p
                    className="font-bold text-xl"
                    style={{
                      fontFamily: "'Noto Sans Bengali', sans-serif",
                      color:
                        pendingDues > 0
                          ? "oklch(0.8 0.2 25)"
                          : "oklch(0.8 0.15 145)",
                    }}
                  >
                    ৳ {Number(pendingDues).toLocaleString("bn-BD")}
                  </p>
                </div>
                {pendingDues > 0 && (
                  <span
                    className="px-2.5 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: "oklch(0.55 0.22 25 / 0.3)",
                      color: "oklch(0.85 0.18 25)",
                    }}
                  >
                    বকেয়া
                  </span>
                )}
              </div>
            </div>
          </div>
          <Link to="/fees" data-ocid="dashboard.fees_link">
            <Button
              type="button"
              className="w-full mt-4 bg-white/15 hover:bg-white/25 text-white border-white/20 transition-smooth"
              variant="outline"
              size="sm"
            >
              <span style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}>
                বিস্তারিত দেখুন
              </span>
              <ChevronRight size={14} className="ml-1" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Quick Nav Cards */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in-up"
        style={{ animationDelay: "0.25s" }}
        data-ocid="dashboard.quick_nav"
      >
        <Link to="/elearning" data-ocid="dashboard.elearning_nav_card">
          <div
            className="glass-card p-5 flex items-center gap-4 transition-smooth hover:scale-[1.02] cursor-pointer"
            style={{ background: "oklch(0.35 0.1 268 / 0.4)" }}
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "oklch(0.5 0.15 268 / 0.5)" }}
            >
              <BookOpen className="text-white" size={26} />
            </div>
            <div className="min-w-0">
              <h3
                className="text-white font-bold text-base"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                ই-লার্নিং হাব
              </h3>
              <p
                className="text-white/60 text-sm mt-0.5"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                ভিডিও, PDF ও কুইজ
              </p>
            </div>
            <ChevronRight
              className="text-white/50 flex-shrink-0 ml-auto"
              size={20}
            />
          </div>
        </Link>
        <Link to="/fees" data-ocid="dashboard.fees_nav_card">
          <div
            className="glass-card p-5 flex items-center gap-4 transition-smooth hover:scale-[1.02] cursor-pointer"
            style={{ background: "oklch(0.35 0.1 145 / 0.3)" }}
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "oklch(0.5 0.15 145 / 0.4)" }}
            >
              <Wallet className="text-white" size={26} />
            </div>
            <div className="min-w-0">
              <h3
                className="text-white font-bold text-base"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                ফিস ব্যবস্থাপনা
              </h3>
              <p
                className="text-white/60 text-sm mt-0.5"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                বেতন ও পরিশোধ
              </p>
            </div>
            <ChevronRight
              className="text-white/50 flex-shrink-0 ml-auto"
              size={20}
            />
          </div>
        </Link>
      </div>
    </div>
  );
}
