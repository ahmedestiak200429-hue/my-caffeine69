import { createActor } from "@/backend";
import type { AttendanceRecord } from "@/backend";
import { AttendanceStatus } from "@/backend";
import { useAuth } from "@/hooks/useAuth";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  CalendarCheck,
  CalendarX,
  CheckCircle2,
  XCircle,
} from "lucide-react";

function useMyAttendanceRecords() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { isAuthenticated } = useAuth();
  return useQuery<AttendanceRecord[]>({
    queryKey: ["myAttendance"],
    queryFn: async () => {
      if (!actor) return [];
      const profile = await actor.getCallerStudentProfile();
      if (!profile) return [];
      return actor.getStudentAttendanceRecords(profile.id);
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
  });
}

function formatDateBn(timestamp: bigint): string {
  const ms =
    Number(timestamp) > 1e12
      ? Number(timestamp) / 1_000_000
      : Number(timestamp) * 1000;
  const d = new Date(ms);
  return d.toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function AttendanceSkeleton() {
  return (
    <div className="space-y-2 animate-pulse">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="flex items-center justify-between rounded-xl px-4 py-3"
          style={{ background: "oklch(1 0 0 / 0.06)" }}
        >
          <div
            className="h-4 w-28 rounded"
            style={{ background: "oklch(1 0 0 / 0.15)" }}
          />
          <div
            className="h-6 w-20 rounded-full"
            style={{ background: "oklch(1 0 0 / 0.15)" }}
          />
        </div>
      ))}
    </div>
  );
}

export default function AttendancePage() {
  const { isAuthenticated } = useAuth();
  const { data: records, isLoading, isError } = useMyAttendanceRecords();

  if (!isAuthenticated) {
    return (
      <div className="flex h-64 items-center justify-center pb-20 lg:pb-6">
        <div
          className="glass-card p-8 text-center max-w-xs"
          data-ocid="attendance.login_prompt"
        >
          <AlertCircle size={32} className="text-white/50 mx-auto mb-3" />
          <p
            className="text-white font-medium"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            উপস্থিতি দেখতে লগইন করুন
          </p>
        </div>
      </div>
    );
  }

  const totalPresent =
    records?.filter((r) => r.status === AttendanceStatus.present).length ?? 0;
  const totalAbsent =
    records?.filter((r) => r.status === AttendanceStatus.absent).length ?? 0;
  const totalDays = records?.length ?? 0;
  const attendancePct =
    totalDays > 0 ? Math.round((totalPresent / totalDays) * 100) : 0;

  const sorted = records
    ? [...records].sort((a, b) => Number(b.date) - Number(a.date))
    : [];

  return (
    <div className="pb-20 lg:pb-6 space-y-4 max-w-xl mx-auto">
      {/* Summary card */}
      <div
        className="glass-card p-5 animate-fade-in-up"
        data-ocid="attendance.summary_card"
      >
        <div className="flex items-center gap-2 mb-5">
          <CalendarCheck size={20} className="text-white/70" />
          <h2
            className="text-white font-bold text-xl"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            উপস্থিতির রেকর্ড
          </h2>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            {
              label: "উপস্থিত",
              value: totalPresent,
              icon: CheckCircle2,
              color: "oklch(0.45 0.18 155 / 0.25)",
              borderColor: "oklch(0.65 0.18 155 / 0.4)",
              textColor: "oklch(0.75 0.18 155)",
              ocid: "attendance.present_count",
            },
            {
              label: "অনুপস্থিত",
              value: totalAbsent,
              icon: XCircle,
              color: "oklch(0.5 0.18 25 / 0.25)",
              borderColor: "oklch(0.65 0.18 25 / 0.4)",
              textColor: "oklch(0.72 0.18 25)",
              ocid: "attendance.absent_count",
            },
            {
              label: "উপস্থিতি %",
              value: `${attendancePct}%`,
              icon: CalendarCheck,
              color: "oklch(0.35 0.09 268 / 0.3)",
              borderColor: "oklch(0.55 0.15 268 / 0.4)",
              textColor: "oklch(0.75 0.12 268)",
              ocid: "attendance.percentage",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              data-ocid={stat.ocid}
              className="rounded-xl p-3 text-center"
              style={{
                background: stat.color,
                border: `1px solid ${stat.borderColor}`,
              }}
            >
              <stat.icon
                size={18}
                className="mx-auto mb-1"
                style={{ color: stat.textColor }}
              />
              <p className="text-white font-bold text-lg leading-none">
                {stat.value}
              </p>
              <p
                className="text-white/60 text-xs mt-1"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Records list */}
        {isLoading ? (
          <AttendanceSkeleton />
        ) : isError ? (
          <div
            className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm"
            data-ocid="attendance.error_state"
            style={{
              background: "oklch(0.5 0.18 25 / 0.15)",
              border: "1px solid oklch(0.65 0.18 25 / 0.3)",
            }}
          >
            <AlertCircle size={16} className="text-red-300 flex-shrink-0" />
            <span
              className="text-white/80"
              style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
            >
              তথ্য লোড হয়নি। পুনরায় চেষ্টা করুন।
            </span>
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="flex flex-col items-center gap-2 py-8 text-center"
            data-ocid="attendance.empty_state"
          >
            <CalendarX size={32} className="text-white/30" />
            <p
              className="text-white/50 text-sm"
              style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
            >
              এখনো কোনো উপস্থিতি রেকর্ড নেই
            </p>
          </div>
        ) : (
          <div className="space-y-2" data-ocid="attendance.list">
            <div
              className="grid grid-cols-2 px-4 py-1.5 rounded-lg text-xs font-semibold text-white/40"
              style={{ background: "oklch(1 0 0 / 0.04)" }}
            >
              <span style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}>
                তারিখ
              </span>
              <span
                className="text-right"
                style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
              >
                উপস্থিতি
              </span>
            </div>
            {sorted.map((rec, i) => {
              const isPresent = rec.status === AttendanceStatus.present;
              return (
                <div
                  key={`${String(rec.studentId)}-${String(rec.date)}`}
                  data-ocid={`attendance.item.${i + 1}`}
                  className="grid grid-cols-2 items-center rounded-xl px-4 py-3 animate-fade-in"
                  style={{
                    background: "oklch(1 0 0 / 0.06)",
                    animationDelay: `${Math.min(i, 10) * 0.04}s`,
                  }}
                >
                  <span
                    className="text-white/80 text-sm"
                    style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
                  >
                    {formatDateBn(rec.date)}
                  </span>
                  <div className="flex items-center justify-end gap-1.5">
                    {isPresent ? (
                      <>
                        <CheckCircle2
                          size={15}
                          style={{ color: "oklch(0.75 0.18 155)" }}
                        />
                        <span
                          className="text-sm font-medium"
                          style={{
                            color: "oklch(0.75 0.18 155)",
                            fontFamily: "'Noto Sans Bengali', sans-serif",
                          }}
                        >
                          উপস্থিত
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle
                          size={15}
                          style={{ color: "oklch(0.72 0.18 25)" }}
                        />
                        <span
                          className="text-sm font-medium"
                          style={{
                            color: "oklch(0.72 0.18 25)",
                            fontFamily: "'Noto Sans Bengali', sans-serif",
                          }}
                        >
                          অনুপস্থিত
                        </span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
