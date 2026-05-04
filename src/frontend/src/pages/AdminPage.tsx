import { createActor } from "@/backend";
import { AttendanceTab } from "@/components/admin/AttendanceTab";
import { PaymentTab } from "@/components/admin/PaymentTab";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import type {
  Notice,
  PdfResource,
  StudentProfile,
  TeacherProfile,
  VideoLecture,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  BanknoteIcon,
  BookOpen,
  CalendarDays,
  FileText,
  Loader2,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
  Video,
} from "lucide-react";
import { useState } from "react";

type AdminTab = "members" | "content" | "notices" | "attendance" | "payment";

const GLASS_INPUT =
  "bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-white/50 focus:ring-0 font-body rounded-lg";
const GLASS_SECTION = "rounded-2xl p-5 mb-5 space-y-4" as const;
const GLASS_SECTION_STYLE = {
  background: "oklch(1 0 0 / 0.06)",
  border: "1px solid oklch(1 0 0 / 0.14)",
};
const ROW_STYLE = {
  background: "oklch(1 0 0 / 0.08)",
  border: "1px solid oklch(1 0 0 / 0.12)",
};

function SectionTitle({
  icon,
  label,
}: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-amber-300">{icon}</span>
      <h3 className="text-white font-semibold text-base font-body">{label}</h3>
    </div>
  );
}

function NotAdminBanner() {
  return (
    <div
      className="flex items-start gap-3 rounded-2xl p-4 mb-5"
      style={{
        background: "oklch(0.55 0.22 25 / 0.18)",
        border: "1px solid oklch(0.65 0.22 25 / 0.4)",
      }}
      data-ocid="admin.not_admin_banner"
    >
      <AlertTriangle
        size={20}
        className="shrink-0 mt-0.5"
        style={{ color: "oklch(0.72 0.18 25)" }}
      />
      <div>
        <p
          className="font-semibold font-body text-sm"
          style={{ color: "oklch(0.85 0.12 25)" }}
        >
          অ্যাক্সেস সীমাবদ্ধ
        </p>
        <p
          className="font-body text-xs mt-0.5"
          style={{ color: "oklch(0.75 0.10 25)" }}
        >
          এই পেইজটি শুধুমাত্র অ্যাডমিনদের জন্য। আপনার অ্যাডমিন সুবিধা নেই।
        </p>
      </div>
    </div>
  );
}

// ─── Members tab ─────────────────────────────────────────────────────────────
function MembersTab() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  const [name, setName] = useState("");
  const [memberId, setMemberId] = useState("");
  const [classSubject, setClassSubject] = useState("");
  const [principalText, setPrincipalText] = useState("");
  const [role, setRole] = useState<"student" | "teacher">("student");
  const [formError, setFormError] = useState("");

  const { data: students = [], isLoading: studentsLoading } = useQuery<
    StudentProfile[]
  >({
    queryKey: ["adminStudents"],
    queryFn: async () => (actor ? actor.listStudents() : []),
    enabled: !!actor,
  });

  const { data: teachers = [], isLoading: teachersLoading } = useQuery<
    TeacherProfile[]
  >({
    queryKey: ["adminTeachers"],
    queryFn: async () => (actor ? actor.listTeachers() : []),
    enabled: !!actor,
  });

  const addStudentMutation = useMutation({
    mutationFn: async (profile: StudentProfile) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.upsertStudentProfile(profile);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminStudents"] }),
  });

  const addTeacherMutation = useMutation({
    mutationFn: async (profile: TeacherProfile) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.upsertTeacherProfile(profile);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminTeachers"] }),
  });

  const removeStudentMutation = useMutation({
    mutationFn: async (userId: import("@icp-sdk/core/principal").Principal) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removeStudentProfile(userId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminStudents"] }),
  });

  const removeTeacherMutation = useMutation({
    mutationFn: async (userId: import("@icp-sdk/core/principal").Principal) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removeTeacherProfile(userId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminTeachers"] }),
  });

  const handleAdd = () => {
    setFormError("");
    if (!name.trim() || !memberId.trim() || !principalText.trim()) return;
    let principal: Principal;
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
          joinDate: BigInt(Date.now()) * 1_000_000n,
        },
        {
          onSuccess: () => {
            setName("");
            setMemberId("");
            setClassSubject("");
            setPrincipalText("");
          },
        },
      );
    } else {
      addTeacherMutation.mutate(
        {
          id: principal,
          name: name.trim(),
          teacherId: memberId.trim(),
          subjects: classSubject.trim() ? [classSubject.trim()] : [],
          joinDate: BigInt(Date.now()) * 1_000_000n,
        },
        {
          onSuccess: () => {
            setName("");
            setMemberId("");
            setClassSubject("");
            setPrincipalText("");
          },
        },
      );
    }
  };

  const isPending =
    addStudentMutation.isPending || addTeacherMutation.isPending;

  return (
    <div className="space-y-5 animate-fade-in">
      <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
        <SectionTitle icon={<Users size={16} />} label="নতুন সদস্য যোগ করুন" />
        <div className="flex gap-2 mb-1" data-ocid="admin.role_selector">
          {(["student", "teacher"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              data-ocid={`admin.role.${r}`}
              className="flex-1 rounded-lg py-2 text-sm font-semibold font-body transition-smooth"
              style={{
                background:
                  role === r
                    ? "oklch(0.35 0.09 268 / 0.9)"
                    : "oklch(1 0 0 / 0.08)",
                border:
                  role === r
                    ? "1px solid oklch(0.65 0.12 268 / 0.6)"
                    : "1px solid oklch(1 0 0 / 0.1)",
                color: "white",
              }}
            >
              {r === "student" ? "ছাত্র" : "শিক্ষক"}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              ইন্টারনেট আইডি (Principal)
            </Label>
            <Input
              className={GLASS_INPUT}
              placeholder="যেমন: aaaaa-bbbbb-ccccc-..."
              value={principalText}
              onChange={(e) => setPrincipalText(e.target.value)}
              data-ocid="admin.member_principal_input"
            />
          </div>
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              নাম
            </Label>
            <Input
              className={GLASS_INPUT}
              placeholder="নাম লিখুন"
              value={name}
              onChange={(e) => setName(e.target.value)}
              data-ocid="admin.member_name_input"
            />
          </div>
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              {role === "student" ? "রোল / আইডি" : "শিক্ষক আইডি"}
            </Label>
            <Input
              className={GLASS_INPUT}
              placeholder={role === "student" ? "রোল নম্বর" : "শিক্ষক আইডি"}
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
              data-ocid="admin.member_id_input"
            />
          </div>
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              {role === "student" ? "শ্রেণী" : "বিষয়"}
            </Label>
            <Input
              className={GLASS_INPUT}
              placeholder={
                role === "student" ? "শ্রেণী (যেমনঃ ৬ষ্ঠ)" : "বিষয় (যেমনঃ গণিত)"
              }
              value={classSubject}
              onChange={(e) => setClassSubject(e.target.value)}
              data-ocid="admin.member_class_input"
            />
          </div>
        </div>
        {formError && (
          <p
            className="text-xs"
            style={{ color: "oklch(0.72 0.18 25)" }}
            data-ocid="admin.member_form.error_state"
          >
            {formError}
          </p>
        )}
        <Button
          type="button"
          onClick={handleAdd}
          disabled={
            !name.trim() ||
            !memberId.trim() ||
            !principalText.trim() ||
            isPending
          }
          data-ocid="admin.add_member_button"
          className="w-full mt-1 font-body font-semibold text-white rounded-xl transition-smooth"
          style={{
            background: "oklch(0.35 0.09 268 / 0.95)",
            border: "1px solid oklch(0.55 0.12 268 / 0.5)",
          }}
        >
          {isPending ? (
            <Loader2 size={16} className="mr-2 animate-spin" />
          ) : (
            <Plus size={16} className="mr-2" />
          )}
          {role === "student" ? "ছাত্র যোগ করুন" : "শিক্ষক যোগ করুন"}
        </Button>
      </div>

      {studentsLoading ? (
        <div className="flex justify-center py-4">
          <Loader2 size={20} className="animate-spin text-white/50" />
        </div>
      ) : (
        students.length > 0 && (
          <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
            <SectionTitle
              icon={<BookOpen size={16} />}
              label={`ছাত্র তালিকা (${students.length})`}
            />
            <ul className="space-y-2" data-ocid="admin.student_list">
              {students.map((s, i) => (
                <li
                  key={s.id.toText()}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5"
                  style={ROW_STYLE}
                  data-ocid={`admin.student.item.${i + 1}`}
                >
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm font-body truncate">
                      {s.name}
                    </p>
                    <p className="text-white/50 text-xs font-body">
                      আইডি: {s.studentId}
                      {s.className ? ` · শ্রেণী: ${s.className}` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeStudentMutation.mutate(s.id)}
                    data-ocid={`admin.student.delete_button.${i + 1}`}
                    className="ml-3 shrink-0 transition-colors"
                    style={{ color: "oklch(0.72 0.18 25 / 0.6)" }}
                    aria-label="মুছে ফেলুন"
                  >
                    <Trash2 size={15} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )
      )}

      {teachersLoading ? (
        <div className="flex justify-center py-4">
          <Loader2 size={20} className="animate-spin text-white/50" />
        </div>
      ) : (
        teachers.length > 0 && (
          <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
            <SectionTitle
              icon={<Users size={16} />}
              label={`শিক্ষক তালিকা (${teachers.length})`}
            />
            <ul className="space-y-2" data-ocid="admin.teacher_list">
              {teachers.map((t, i) => (
                <li
                  key={t.id.toText()}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5"
                  style={ROW_STYLE}
                  data-ocid={`admin.teacher.item.${i + 1}`}
                >
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm font-body truncate">
                      {t.name}
                    </p>
                    <p className="text-white/50 text-xs font-body">
                      আইডি: {t.teacherId}
                      {t.subjects.length > 0
                        ? ` · বিষয়: ${t.subjects.join(", ")}`
                        : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeTeacherMutation.mutate(t.id)}
                    data-ocid={`admin.teacher.delete_button.${i + 1}`}
                    className="ml-3 shrink-0 transition-colors"
                    style={{ color: "oklch(0.72 0.18 25 / 0.6)" }}
                    aria-label="মুছে ফেলুন"
                  >
                    <Trash2 size={15} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )
      )}

      {!studentsLoading &&
        !teachersLoading &&
        students.length === 0 &&
        teachers.length === 0 && (
          <div
            className="text-center py-8 rounded-2xl"
            style={GLASS_SECTION_STYLE}
            data-ocid="admin.members_empty_state"
          >
            <Users size={32} className="text-white/20 mx-auto mb-2" />
            <p className="text-white/40 text-sm font-body">
              এখনো কোনো সদস্য যোগ করা হয়নি
            </p>
          </div>
        )}
    </div>
  );
}

// ─── Content tab ──────────────────────────────────────────────────────────────
function ContentTab() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  const [videoTitle, setVideoTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoDesc, setVideoDesc] = useState("");
  const [pdfTitle, setPdfTitle] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");

  const { data: videos = [], isLoading: videosLoading } = useQuery<
    VideoLecture[]
  >({
    queryKey: ["adminVideos"],
    queryFn: async () => (actor ? actor.listVideoLectures() : []),
    enabled: !!actor,
  });

  const { data: pdfs = [], isLoading: pdfsLoading } = useQuery<PdfResource[]>({
    queryKey: ["adminPdfs"],
    queryFn: async () => (actor ? actor.listPdfResources() : []),
    enabled: !!actor,
  });

  const addVideoMutation = useMutation({
    mutationFn: async (data: {
      title: string;
      description: string;
      youtubeUrl: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addVideoLecture(
        data.title,
        data.description,
        data.youtubeUrl,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminVideos"] }),
  });

  const removeVideoMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removeVideoLecture(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminVideos"] }),
  });

  const addPdfMutation = useMutation({
    mutationFn: async (data: { title: string; pdfUrl: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addPdfResource(data.title, data.pdfUrl);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminPdfs"] }),
  });

  const removePdfMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removePdfResource(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminPdfs"] }),
  });

  const addVideo = () => {
    if (!videoTitle.trim() || !videoUrl.trim()) return;
    addVideoMutation.mutate(
      {
        title: videoTitle.trim(),
        description: videoDesc.trim(),
        youtubeUrl: videoUrl.trim(),
      },
      {
        onSuccess: () => {
          setVideoTitle("");
          setVideoUrl("");
          setVideoDesc("");
        },
      },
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
        },
      },
    );
  };

  const extractYtId = (url: string) => {
    const m = url.match(/(?:v=|youtu\.be\/|embed\/)([-\w]{11})/);
    return m ? m[1] : null;
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
        <SectionTitle icon={<Video size={16} />} label="ভিডিও লেকচার যোগ করুন" />
        <div className="space-y-3">
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              শিরোনাম
            </Label>
            <Input
              className={GLASS_INPUT}
              placeholder="ভিডিওর শিরোনাম লিখুন"
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              data-ocid="admin.video_title_input"
            />
          </div>
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              YouTube URL
            </Label>
            <Input
              className={GLASS_INPUT}
              placeholder="https://youtube.com/watch?v=..."
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              data-ocid="admin.video_url_input"
            />
          </div>
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              বিবরণ
            </Label>
            <Textarea
              className={`${GLASS_INPUT} resize-none`}
              placeholder="ভিডিওর সংক্ষিপ্ত বিবরণ"
              rows={2}
              value={videoDesc}
              onChange={(e) => setVideoDesc(e.target.value)}
              data-ocid="admin.video_desc_input"
            />
          </div>
        </div>
        <Button
          type="button"
          onClick={addVideo}
          disabled={
            !videoTitle.trim() || !videoUrl.trim() || addVideoMutation.isPending
          }
          data-ocid="admin.add_video_button"
          className="w-full font-body font-semibold text-white rounded-xl transition-smooth"
          style={{
            background: "oklch(0.35 0.09 268 / 0.95)",
            border: "1px solid oklch(0.55 0.12 268 / 0.5)",
          }}
        >
          {addVideoMutation.isPending ? (
            <Loader2 size={15} className="mr-2 animate-spin" />
          ) : (
            <Video size={15} className="mr-2" />
          )}
          ভিডিও যোগ করুন
        </Button>
        {addVideoMutation.isError && (
          <p
            className="text-xs mt-1"
            style={{ color: "oklch(0.72 0.18 25)" }}
            data-ocid="admin.video.error_state"
          >
            ভিডিও যোগ করতে সমস্যা হয়েছে।
          </p>
        )}
      </div>

      {videosLoading ? (
        <div className="flex justify-center py-4">
          <Loader2 size={20} className="animate-spin text-white/50" />
        </div>
      ) : (
        videos.length > 0 && (
          <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
            <SectionTitle
              icon={<Video size={16} />}
              label={`যোগ করা ভিডিও (${videos.length})`}
            />
            <ul className="space-y-3" data-ocid="admin.video_list">
              {videos.map((v, i) => {
                const ytId = extractYtId(v.youtubeUrl);
                return (
                  <li
                    key={v.id.toString()}
                    className="flex gap-3 rounded-xl p-3"
                    style={ROW_STYLE}
                    data-ocid={`admin.video.item.${i + 1}`}
                  >
                    {ytId && (
                      <img
                        src={`https://img.youtube.com/vi/${ytId}/mqdefault.jpg`}
                        alt={v.title}
                        className="w-20 h-14 rounded-lg object-cover shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold text-sm font-body truncate">
                        {v.title}
                      </p>
                      {v.description && (
                        <p className="text-white/50 text-xs font-body line-clamp-2 mt-0.5">
                          {v.description}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeVideoMutation.mutate(v.id)}
                      data-ocid={`admin.video.delete_button.${i + 1}`}
                      className="shrink-0 transition-colors"
                      style={{ color: "oklch(0.72 0.18 25 / 0.6)" }}
                      aria-label="মুছে ফেলুন"
                    >
                      <Trash2 size={15} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )
      )}

      <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
        <SectionTitle
          icon={<FileText size={16} />}
          label="PDF রিসোর্স যোগ করুন"
        />
        <div className="space-y-3">
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              শিরোনাম
            </Label>
            <Input
              className={GLASS_INPUT}
              placeholder="PDF এর শিরোনাম"
              value={pdfTitle}
              onChange={(e) => setPdfTitle(e.target.value)}
              data-ocid="admin.pdf_title_input"
            />
          </div>
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              PDF URL
            </Label>
            <Input
              className={GLASS_INPUT}
              placeholder="https://example.com/document.pdf"
              value={pdfUrl}
              onChange={(e) => setPdfUrl(e.target.value)}
              data-ocid="admin.pdf_url_input"
            />
          </div>
        </div>
        <Button
          type="button"
          onClick={addPdf}
          disabled={
            !pdfTitle.trim() || !pdfUrl.trim() || addPdfMutation.isPending
          }
          data-ocid="admin.add_pdf_button"
          className="w-full font-body font-semibold text-white rounded-xl transition-smooth"
          style={{
            background: "oklch(0.35 0.09 268 / 0.95)",
            border: "1px solid oklch(0.55 0.12 268 / 0.5)",
          }}
        >
          {addPdfMutation.isPending ? (
            <Loader2 size={15} className="mr-2 animate-spin" />
          ) : (
            <FileText size={15} className="mr-2" />
          )}
          PDF যোগ করুন
        </Button>
        {addPdfMutation.isError && (
          <p
            className="text-xs mt-1"
            style={{ color: "oklch(0.72 0.18 25)" }}
            data-ocid="admin.pdf.error_state"
          >
            PDF যোগ করতে সমস্যা হয়েছে।
          </p>
        )}
      </div>

      {pdfsLoading ? (
        <div className="flex justify-center py-4">
          <Loader2 size={20} className="animate-spin text-white/50" />
        </div>
      ) : (
        pdfs.length > 0 && (
          <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
            <SectionTitle
              icon={<FileText size={16} />}
              label={`যোগ করা PDF (${pdfs.length})`}
            />
            <ul className="space-y-2" data-ocid="admin.pdf_list">
              {pdfs.map((p, i) => (
                <li
                  key={p.id.toString()}
                  className="flex items-center gap-3 rounded-xl px-4 py-2.5"
                  style={ROW_STYLE}
                  data-ocid={`admin.pdf.item.${i + 1}`}
                >
                  <FileText size={18} className="text-amber-300 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-body truncate">
                      {p.title}
                    </p>
                    <p className="text-white/40 text-xs font-body truncate">
                      {p.pdfUrl}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removePdfMutation.mutate(p.id)}
                    data-ocid={`admin.pdf.delete_button.${i + 1}`}
                    className="shrink-0 transition-colors"
                    style={{ color: "oklch(0.72 0.18 25 / 0.6)" }}
                    aria-label="মুছে ফেলুন"
                  >
                    <Trash2 size={15} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )
      )}
    </div>
  );
}

// ─── Notices tab ──────────────────────────────────────────────────────────────
function NoticesTab() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const { data: notices = [], isLoading } = useQuery<Notice[]>({
    queryKey: ["adminNotices"],
    queryFn: async () => (actor ? actor.listNotices() : []),
    enabled: !!actor,
  });

  const publishMutation = useMutation({
    mutationFn: async (data: { title: string; body: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.postNotice(data.title, data.body);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminNotices"] }),
  });

  const removeMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removeNotice(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminNotices"] }),
  });

  const publish = () => {
    if (!title.trim() || !body.trim()) return;
    publishMutation.mutate(
      { title: title.trim(), body: body.trim() },
      {
        onSuccess: () => {
          setTitle("");
          setBody("");
        },
      },
    );
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className={GLASS_SECTION} style={GLASS_SECTION_STYLE}>
        <SectionTitle icon={<Send size={16} />} label="নতুন নোটিশ প্রকাশ করুন" />
        <div className="space-y-3">
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              শিরোনাম
            </Label>
            <Input
              className={GLASS_INPUT}
              placeholder="নোটিশের শিরোনাম"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              data-ocid="admin.notice_title_input"
            />
          </div>
          <div>
            <Label className="text-white/70 text-xs font-body mb-1 block">
              নোটিশের বিষয়বস্তু
            </Label>
            <Textarea
              className={`${GLASS_INPUT} resize-none`}
              placeholder="নোটিশের বিস্তারিত বিবরণ লিখুন..."
              rows={5}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              data-ocid="admin.notice_body_input"
            />
          </div>
        </div>
        <Button
          type="button"
          onClick={publish}
          disabled={!title.trim() || !body.trim() || publishMutation.isPending}
          data-ocid="admin.publish_notice_button"
          className="w-full font-body font-semibold text-white rounded-xl transition-smooth"
          style={{
            background: "oklch(0.45 0.16 150 / 0.85)",
            border: "1px solid oklch(0.6 0.16 150 / 0.5)",
          }}
        >
          {publishMutation.isPending ? (
            <Loader2 size={15} className="mr-2 animate-spin" />
          ) : (
            <Send size={15} className="mr-2" />
          )}
          প্রকাশ করুন
        </Button>
        {publishMutation.isError && (
          <p
            className="text-xs mt-1"
            style={{ color: "oklch(0.72 0.18 25)" }}
            data-ocid="admin.notice.error_state"
          >
            নোটিশ প্রকাশ করতে সমস্যা হয়েছে।
          </p>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-4">
          <Loader2 size={20} className="animate-spin text-white/50" />
        </div>
      ) : notices.length > 0 ? (
        <div className="space-y-3" data-ocid="admin.notice_list">
          <p className="text-white/60 text-xs font-body px-1">
            প্রকাশিত নোটিশ ({notices.length})
          </p>
          {notices.map((n, i) => (
            <div
              key={n.id.toString()}
              className="rounded-2xl p-4"
              style={ROW_STYLE}
              data-ocid={`admin.notice.item.${i + 1}`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <p className="text-white font-semibold text-sm font-body leading-snug">
                  {n.title}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge
                    className="text-xs font-body shrink-0"
                    style={{
                      background: "oklch(0.45 0.16 150 / 0.3)",
                      border: "1px solid oklch(0.6 0.16 150 / 0.4)",
                      color: "oklch(0.85 0.12 150)",
                    }}
                  >
                    প্রকাশিত
                  </Badge>
                  <button
                    type="button"
                    onClick={() => removeMutation.mutate(n.id)}
                    data-ocid={`admin.notice.delete_button.${i + 1}`}
                    className="transition-colors"
                    style={{ color: "oklch(0.72 0.18 25 / 0.6)" }}
                    aria-label="মুছে ফেলুন"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <p className="text-white/60 text-xs font-body leading-relaxed line-clamp-3">
                {n.body}
              </p>
              <p className="text-white/30 text-xs font-body mt-2">
                {new Date(Number(n.postedAt) / 1_000_000).toLocaleDateString(
                  "bn-BD",
                  {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  },
                )}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="text-center py-8 rounded-2xl"
          style={GLASS_SECTION_STYLE}
          data-ocid="admin.notices_empty_state"
        >
          <Send size={32} className="text-white/20 mx-auto mb-2" />
          <p className="text-white/40 text-sm font-body">
            এখনো কোনো নোটিশ প্রকাশিত হয়নি
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Main AdminPage ────────────────────────────────────────────────────────────
export default function AdminPage() {
  const { isAdmin, isTeacher, isInitializing } = useAuth();
  const canAccessAttendance = isAdmin || isTeacher;
  const defaultTab: AdminTab = isAdmin ? "members" : "attendance";
  const [activeTab, setActiveTab] = useState<AdminTab>(defaultTab);

  const TABS: {
    id: AdminTab;
    labelBn: string;
    icon: React.ReactNode;
    adminOnly?: boolean;
  }[] = [
    {
      id: "members",
      labelBn: "ছাত্র/শিক্ষক",
      icon: <Users size={16} />,
      adminOnly: true,
    },
    { id: "attendance", labelBn: "উপস্থিতি", icon: <CalendarDays size={16} /> },
    {
      id: "payment",
      labelBn: "পেমেন্ট",
      icon: <BanknoteIcon size={16} />,
      adminOnly: true,
    },
    {
      id: "content",
      labelBn: "কনটেন্ট",
      icon: <Upload size={16} />,
      adminOnly: true,
    },
    {
      id: "notices",
      labelBn: "নোটিশ",
      icon: <Send size={16} />,
      adminOnly: true,
    },
  ];

  const visibleTabs = TABS.filter((t) => !t.adminOnly || isAdmin);

  if (isInitializing) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-white/20 border-t-white" />
      </div>
    );
  }

  return (
    <div className="pb-24 lg:pb-8 max-w-2xl mx-auto w-full px-1">
      <div
        className="glass-card p-5 mb-5 animate-fade-in-up"
        data-ocid="admin.panel"
      >
        <div className="flex items-center gap-3">
          <div
            className="p-2 rounded-xl"
            style={{ background: "oklch(0.35 0.09 268 / 0.6)" }}
          >
            <ShieldCheck size={22} className="text-amber-300" />
          </div>
          <div>
            <h2 className="text-white font-bold text-xl font-display leading-tight">
              {isTeacher && !isAdmin ? "শিক্ষক প্যানেল" : "অ্যাডমিন কন্ট্রোল সেন্টার"}
            </h2>
            <p className="text-white/50 text-xs font-body mt-0.5">
              ইয়াকুব আলী মডেল একাডেমি
            </p>
          </div>
          {isAdmin && (
            <Badge
              className="ml-auto shrink-0 font-body text-xs"
              style={{
                background: "oklch(0.45 0.16 150 / 0.3)",
                border: "1px solid oklch(0.6 0.16 150 / 0.4)",
                color: "oklch(0.85 0.12 150)",
              }}
            >
              অ্যাডমিন
            </Badge>
          )}
          {isTeacher && !isAdmin && (
            <Badge
              className="ml-auto shrink-0 font-body text-xs"
              style={{
                background: "oklch(0.45 0.12 268 / 0.3)",
                border: "1px solid oklch(0.6 0.12 268 / 0.4)",
                color: "oklch(0.85 0.10 268)",
              }}
            >
              শিক্ষক
            </Badge>
          )}
        </div>
      </div>

      {!canAccessAttendance && <NotAdminBanner />}

      <div
        className="flex rounded-2xl p-1 mb-5 gap-1 overflow-x-auto no-scrollbar"
        style={{
          background: "oklch(1 0 0 / 0.06)",
          border: "1px solid oklch(1 0 0 / 0.12)",
        }}
        role="tablist"
        data-ocid="admin.tab_bar"
      >
        {visibleTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            data-ocid={`admin.tab.${tab.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold font-body whitespace-nowrap transition-smooth min-w-0"
            style={{
              background:
                activeTab === tab.id
                  ? "oklch(0.35 0.09 268 / 0.9)"
                  : "transparent",
              color: activeTab === tab.id ? "white" : "oklch(1 0 0 / 0.5)",
              border:
                activeTab === tab.id
                  ? "1px solid oklch(0.55 0.12 268 / 0.4)"
                  : "1px solid transparent",
            }}
          >
            <span className="shrink-0">{tab.icon}</span>
            <span className="truncate">{tab.labelBn}</span>
          </button>
        ))}
      </div>

      {activeTab === "members" && isAdmin && <MembersTab />}
      {activeTab === "attendance" && canAccessAttendance && <AttendanceTab />}
      {activeTab === "payment" && isAdmin && <PaymentTab />}
      {activeTab === "content" && isAdmin && <ContentTab />}
      {activeTab === "notices" && isAdmin && <NoticesTab />}
    </div>
  );
}
