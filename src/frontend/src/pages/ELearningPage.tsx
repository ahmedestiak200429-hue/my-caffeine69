import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  samplePdfResources,
  sampleQuizItems,
  sampleVideoLectures,
} from "@/data/sampleData";
import type { PdfResource, QuizItem, VideoLecture } from "@/types";
import {
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  HelpCircle,
  Play,
  Timer,
} from "lucide-react";
import { useState } from "react";

type TabKey = "videos" | "pdfs" | "quizzes";

const tabs: { key: TabKey; labelBn: string; icon: typeof Play }[] = [
  { key: "videos", labelBn: "ভিডিও লেকচার", icon: Play },
  { key: "pdfs", labelBn: "পিডিএফ রিসোর্স", icon: FileText },
  { key: "quizzes", labelBn: "অনলাইন কুইজ", icon: HelpCircle },
];

function extractYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/,
  );
  return match ? match[1] : null;
}

function VideoCard({
  lecture,
  index,
}: { lecture: VideoLecture; index: number }) {
  const videoId = extractYouTubeId(lecture.youtubeUrl);
  const thumbnailUrl = videoId
    ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    : null;

  return (
    <div
      className="group rounded-2xl overflow-hidden animate-fade-in-up flex flex-col"
      data-ocid={`elearning.video.item.${index + 1}`}
      style={{
        background: "oklch(0.18 0.06 268 / 0.65)",
        border: "1px solid oklch(1 0 0 / 0.14)",
        backdropFilter: "blur(12px)",
        animationDelay: `${index * 0.08}s`,
      }}
    >
      {/* Thumbnail */}
      <div className="relative h-40 overflow-hidden bg-[oklch(0.14_0.08_268)]">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={lecture.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Play size={32} className="text-white/40" />
          </div>
        )}
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 transition-smooth">
          <div className="h-12 w-12 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
            <Play size={18} className="text-white ml-0.5" fill="white" />
          </div>
        </div>
        <Badge
          className="absolute top-2 right-2 text-[10px] px-2 py-0.5"
          style={{
            background: "oklch(0.35 0.09 268 / 0.85)",
            color: "white",
            border: "none",
          }}
        >
          ভিডিও
        </Badge>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <p
          className="text-white font-semibold text-sm leading-snug line-clamp-2"
          style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
        >
          {lecture.title}
        </p>
        <p
          className="text-white/55 text-xs line-clamp-2 flex-1"
          style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
        >
          {lecture.description}
        </p>
        <a
          href={lecture.youtubeUrl}
          target="_blank"
          rel="noreferrer"
          data-ocid={`elearning.video.watch_button.${index + 1}`}
          className="mt-1"
        >
          <Button
            type="button"
            size="sm"
            className="w-full gap-1.5 text-xs font-semibold transition-smooth"
            style={{
              background: "oklch(0.35 0.09 268)",
              color: "white",
              border: "1px solid oklch(1 0 0 / 0.2)",
              fontFamily: "'Noto Sans Bengali', sans-serif",
            }}
          >
            <Play size={12} fill="white" />
            দেখুন
          </Button>
        </a>
      </div>
    </div>
  );
}

function PdfCard({
  resource,
  index,
}: { resource: PdfResource; index: number }) {
  return (
    <div
      className="group rounded-2xl p-4 animate-fade-in-up flex flex-col gap-3"
      data-ocid={`elearning.pdf.item.${index + 1}`}
      style={{
        background: "oklch(0.18 0.06 268 / 0.65)",
        border: "1px solid oklch(1 0 0 / 0.14)",
        backdropFilter: "blur(12px)",
        animationDelay: `${index * 0.08}s`,
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: "oklch(0.65 0.18 22 / 0.25)",
            border: "1px solid oklch(0.65 0.18 22 / 0.3)",
          }}
        >
          <FileText size={22} style={{ color: "oklch(0.78 0.15 22)" }} />
        </div>
        <div className="min-w-0 flex-1">
          <p
            className="text-white font-semibold text-sm leading-snug"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            {resource.title}
          </p>
          <span
            className="text-white/45 text-xs mt-0.5 flex items-center gap-1"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            <BookOpen size={10} /> পিডিএফ ডকুমেন্ট
          </span>
        </div>
      </div>
      <a
        href={resource.pdfUrl}
        target="_blank"
        rel="noreferrer"
        data-ocid={`elearning.pdf.view_button.${index + 1}`}
      >
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="w-full gap-1.5 text-xs font-semibold transition-smooth"
          style={{
            background: "oklch(1 0 0 / 0.08)",
            color: "white",
            border: "1px solid oklch(1 0 0 / 0.2)",
            fontFamily: "'Noto Sans Bengali', sans-serif",
          }}
        >
          <Download size={12} />
          দেখুন
        </Button>
      </a>
    </div>
  );
}

function QuizCard({ quiz, index }: { quiz: QuizItem; index: number }) {
  return (
    <div
      className="group rounded-2xl p-4 animate-fade-in-up flex flex-col gap-3"
      data-ocid={`elearning.quiz.item.${index + 1}`}
      style={{
        background: "oklch(0.18 0.06 268 / 0.65)",
        border: "1px solid oklch(1 0 0 / 0.14)",
        backdropFilter: "blur(12px)",
        animationDelay: `${index * 0.08}s`,
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: "oklch(0.55 0.18 162 / 0.25)",
            border: "1px solid oklch(0.55 0.18 162 / 0.3)",
          }}
        >
          <HelpCircle size={22} style={{ color: "oklch(0.72 0.18 162)" }} />
        </div>
        <div className="min-w-0 flex-1">
          <p
            className="text-white font-semibold text-sm leading-snug"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            {quiz.title}
          </p>
          <span
            className="text-white/45 text-xs mt-0.5 flex items-center gap-1"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            <Timer size={10} /> অনলাইন কুইজ
          </span>
        </div>
      </div>
      {quiz.description && (
        <p
          className="text-white/55 text-xs line-clamp-2"
          style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
        >
          {quiz.description}
        </p>
      )}
      <a
        href={quiz.quizUrl}
        target="_blank"
        rel="noreferrer"
        data-ocid={`elearning.quiz.start_button.${index + 1}`}
      >
        <Button
          type="button"
          size="sm"
          className="w-full gap-1.5 text-xs font-semibold transition-smooth"
          style={{
            background: "oklch(0.5 0.18 162)",
            color: "white",
            border: "1px solid oklch(1 0 0 / 0.2)",
            fontFamily: "'Noto Sans Bengali', sans-serif",
          }}
        >
          <ExternalLink size={12} />
          শুরু করুন
        </Button>
      </a>
    </div>
  );
}

export default function ELearningPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("videos");

  return (
    <div className="pb-20 lg:pb-6 space-y-4">
      <div className="glass-card p-4 sm:p-6 animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div
            className="h-9 w-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: "oklch(0.65 0.15 268 / 0.3)",
              border: "1px solid oklch(1 0 0 / 0.2)",
            }}
          >
            <BookOpen size={18} className="text-white" />
          </div>
          <h2
            className="text-white font-bold text-xl"
            style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
          >
            ই-লার্নিং হাব
          </h2>
        </div>

        {/* Glassmorphic Tab Bar */}
        <div
          className="flex gap-1.5 mb-6 p-1 rounded-2xl flex-wrap"
          role="tablist"
          data-ocid="elearning.tabs"
          style={{
            background: "oklch(0.12 0.05 268 / 0.5)",
            border: "1px solid oklch(1 0 0 / 0.1)",
          }}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-ocid={`elearning.${tab.key}_tab`}
                onClick={() => setActiveTab(tab.key)}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-smooth flex-1 justify-center min-w-[100px]"
                style={{
                  background: isActive ? "oklch(0.3 0.09 268)" : "transparent",
                  color: isActive ? "white" : "oklch(1 0 0 / 0.5)",
                  border: isActive
                    ? "1px solid oklch(1 0 0 / 0.2)"
                    : "1px solid transparent",
                  boxShadow: isActive
                    ? "0 2px 12px oklch(0.2 0.09 268 / 0.6)"
                    : "none",
                  fontFamily: "'Noto Sans Bengali', sans-serif",
                }}
              >
                <Icon size={14} />
                {tab.labelBn}
              </button>
            );
          })}
        </div>

        {/* Videos Tab */}
        {activeTab === "videos" && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            role="tabpanel"
            aria-label="ভিডিও লেকচার"
          >
            {sampleVideoLectures.map((v, i) => (
              <VideoCard key={v.id.toString()} lecture={v} index={i} />
            ))}
          </div>
        )}

        {/* PDFs Tab */}
        {activeTab === "pdfs" && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            role="tabpanel"
            aria-label="পিডিএফ রিসোর্স"
          >
            {samplePdfResources.map((pdf, i) => (
              <PdfCard key={pdf.id.toString()} resource={pdf} index={i} />
            ))}
          </div>
        )}

        {/* Quizzes Tab */}
        {activeTab === "quizzes" && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            role="tabpanel"
            aria-label="অনলাইন কুইজ"
          >
            {sampleQuizItems.map((quiz, i) => (
              <QuizCard key={quiz.id.toString()} quiz={quiz} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
