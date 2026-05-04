import { createActor } from "@/backend";
import type {
  AttendanceRecord,
  AttendanceStatus,
  StudentProfile,
} from "@/backend";
import { AttendanceStatus as AttendanceStatusEnum } from "@/backend";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarDays, CheckCircle2, Loader2, XCircle } from "lucide-react";
import { useEffect, useState } from "react";

const GLASS_SECTION = "rounded-2xl p-5 mb-5 space-y-4" as const;
const GLASS_SECTION_STYLE = {
  background: "oklch(1 0 0 / 0.06)",
  border: "1px solid oklch(1 0 0 / 0.14)",
};
const GLASS_INPUT =
  "bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-white/50 focus:ring-0 font-body rounded-lg";

function todayDateString() {
  return new Date().toISOString().split("T")[0];
}

function dateStringToMs(ds: string): bigint {
  return BigInt(new Date(ds).getTime()) * 1_000_000n;
}

export function AttendanceTab() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  const [date, setDate] = useState(todayDateString);
  const [statuses, setStatuses] = useState<Record<string, AttendanceStatus>>(
    {},
  );
  const [saved, setSaved] = useState(false);

  const dateMs = dateStringToMs(date);

  const { data: students = [], isLoading: studentsLoading } = useQuery<
    StudentProfile[]
  >({
    queryKey: ["attendanceStudents"],
    queryFn: async () => (actor ? actor.listStudents() : []),
    enabled: !!actor,
  });

  const { data: existing = [], isLoading: existingLoading } = useQuery<
    AttendanceRecord[]
  >({
    queryKey: ["attendanceByDate", date],
    queryFn: async () => (actor ? actor.listAttendanceByDate(dateMs) : []),
    enabled: !!actor,
  });

  useEffect(() => {
    const map: Record<string, AttendanceStatus> = {};
    for (const r of existing) map[r.studentId.toText()] = r.status;
    setStatuses(map);
  }, [existing]);

  const recordMutation = useMutation({
    mutationFn: async (records: AttendanceRecord[]) => {
      if (!actor) throw new Error("Actor not ready");
      for (const r of records) await actor.recordAttendance(r);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["attendanceByDate", date] });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    },
  });

  const toggle = (id: Principal) => {
    const key = id.toText();
    setStatuses((prev) => ({
      ...prev,
      [key]:
        prev[key] === AttendanceStatusEnum.present
          ? AttendanceStatusEnum.absent
          : AttendanceStatusEnum.present,
    }));
  };

  const handleRecord = () => {
    if (!students.length) return;
    const records: AttendanceRecord[] = students.map((s) => ({
      studentId: s.id,
      date: dateMs,
      status: statuses[s.id.toText()] ?? AttendanceStatusEnum.absent,
      recordedBy: s.id, // placeholder — backend uses caller principal
      recordedAt: BigInt(Date.now()) * 1_000_000n,
    }));
    recordMutation.mutate(records);
  };

  const isLoading = studentsLoading || existingLoading;

  return (
    <div className="space-y-5 animate-fade-in">
      <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
        <div className="flex items-center gap-2 mb-3">
          <CalendarDays size={16} className="text-amber-300" />
          <h3 className="text-white font-semibold text-base font-body">
            উপস্থিতি রেকর্ড
          </h3>
        </div>
        <div>
          <Label className="text-white/70 text-xs font-body mb-1 block">
            তারিখ
          </Label>
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setStatuses({});
            }}
            data-ocid="attendance.date_input"
            className={`w-full px-3 py-2 ${GLASS_INPUT}`}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-4">
          <Loader2 size={20} className="animate-spin text-white/50" />
        </div>
      ) : students.length === 0 ? (
        <div
          className="text-center py-8 rounded-2xl"
          style={GLASS_SECTION_STYLE}
          data-ocid="attendance.empty_state"
        >
          <CalendarDays size={32} className="text-white/20 mx-auto mb-2" />
          <p className="text-white/40 text-sm font-body">
            কোনো ছাত্র নিবন্ধিত নেই
          </p>
        </div>
      ) : (
        <>
          <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
            <p className="text-white/60 text-xs font-body">
              মোট ছাত্র: {students.length} · উপস্থিত:{" "}
              {
                Object.values(statuses).filter(
                  (s) => s === AttendanceStatusEnum.present,
                ).length
              }
            </p>
            <ul className="space-y-2" data-ocid="attendance.student_list">
              {students.map((s, i) => {
                const key = s.id.toText();
                const status = statuses[key] ?? AttendanceStatusEnum.absent;
                const isPresent = status === AttendanceStatusEnum.present;
                return (
                  <li
                    key={key}
                    className="flex items-center justify-between rounded-xl px-4 py-3"
                    style={{
                      background: isPresent
                        ? "oklch(0.45 0.16 150 / 0.15)"
                        : "oklch(0.55 0.22 25 / 0.12)",
                      border: `1px solid ${
                        isPresent
                          ? "oklch(0.6 0.16 150 / 0.4)"
                          : "oklch(0.65 0.22 25 / 0.3)"
                      }`,
                    }}
                    data-ocid={`attendance.student.item.${i + 1}`}
                  >
                    <div className="min-w-0">
                      <p className="text-white font-semibold text-sm font-body truncate">
                        {s.name}
                      </p>
                      <p className="text-white/50 text-xs font-body">
                        রোল: {s.studentId}
                        {s.className ? ` · শ্রেণী: ${s.className}` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggle(s.id)}
                      data-ocid={`attendance.toggle.${i + 1}`}
                      className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold font-body transition-smooth shrink-0 ml-3"
                      style={{
                        background: isPresent
                          ? "oklch(0.45 0.16 150 / 0.3)"
                          : "oklch(0.55 0.22 25 / 0.25)",
                        border: `1px solid ${
                          isPresent
                            ? "oklch(0.6 0.16 150 / 0.5)"
                            : "oklch(0.65 0.22 25 / 0.4)"
                        }`,
                        color: isPresent
                          ? "oklch(0.85 0.12 150)"
                          : "oklch(0.85 0.12 25)",
                      }}
                    >
                      {isPresent ? (
                        <CheckCircle2 size={13} />
                      ) : (
                        <XCircle size={13} />
                      )}
                      {isPresent ? "উপস্থিত" : "অনুপস্থিত"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <Button
            type="button"
            onClick={handleRecord}
            disabled={recordMutation.isPending || students.length === 0}
            data-ocid="attendance.record_button"
            className="w-full font-body font-semibold text-white rounded-xl transition-smooth"
            style={{
              background: saved
                ? "oklch(0.45 0.16 150 / 0.85)"
                : "oklch(0.35 0.09 268 / 0.95)",
              border: saved
                ? "1px solid oklch(0.6 0.16 150 / 0.5)"
                : "1px solid oklch(0.55 0.12 268 / 0.5)",
            }}
          >
            {recordMutation.isPending ? (
              <Loader2 size={16} className="mr-2 animate-spin" />
            ) : saved ? (
              <CheckCircle2 size={16} className="mr-2" />
            ) : (
              <CalendarDays size={16} className="mr-2" />
            )}
            {saved ? "সফলভাবে রেকর্ড হয়েছে" : "রেকর্ড করুন"}
          </Button>
          {recordMutation.isError && (
            <p
              className="text-xs mt-1"
              style={{ color: "oklch(0.72 0.18 25)" }}
              data-ocid="attendance.error_state"
            >
              রেকর্ড করতে সমস্যা হয়েছে।
            </p>
          )}
        </>
      )}
    </div>
  );
}
