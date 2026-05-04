import type {
  FinancialRecord,
  Notice,
  PdfResource,
  QuizItem,
  VideoLecture,
} from "@/types";
import type { Principal } from "@icp-sdk/core/principal";

const dummyPrincipal = { toString: () => "aaaaa-aa" } as Principal;
const now = BigInt(Date.now()) * BigInt(1_000_000);

export const sampleNotices: Notice[] = [
  {
    id: BigInt(1),
    title: "বার্ষিক পরীক্ষার সময়সূচি প্রকাশ",
    body: "২০২৫ সালের বার্ষিক পরীক্ষা আগামী ১৫ নভেম্বর থেকে শুরু হবে। সকল শিক্ষার্থীদের প্রস্তুতি নেওয়ার আহ্বান জানানো হচ্ছে।",
    postedBy: dummyPrincipal,
    postedAt: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
  },
  {
    id: BigInt(2),
    title: "অভিভাবক সমাবেশের নোটিশ",
    body: "আগামী শুক্রবার সকাল ১০টায় বিদ্যালয়ে অভিভাবক সমাবেশ অনুষ্ঠিত হবে। সকল অভিভাবকদের উপস্থিত থাকার জন্য অনুরোধ করা হচ্ছে।",
    postedBy: dummyPrincipal,
    postedAt: now - BigInt(5 * 24 * 60 * 60 * 1_000_000_000),
  },
  {
    id: BigInt(3),
    title: "বিজ্ঞান মেলা ২০২৫",
    body: "আন্তর্জাতিক বিজ্ঞান মেলায় অংশগ্রহণের জন্য ৬ষ্ঠ থেকে ১০ম শ্রেণির শিক্ষার্থীরা প্রকল্প জমা দিতে পারবে। শেষ তারিখ ৩০ অক্টোবর।",
    postedBy: dummyPrincipal,
    postedAt: now - BigInt(7 * 24 * 60 * 60 * 1_000_000_000),
  },
];

export const sampleVideoLectures: VideoLecture[] = [
  {
    id: BigInt(1),
    title: "গণিত - বীজগণিতের মূল সূত্র",
    description: "৯ম-১০ম শ্রেণির জন্য বীজগণিতের গুরুত্বপূর্ণ সূত্র ও সমাধান পদ্ধতি।",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    postedBy: dummyPrincipal,
    postedAt: now - BigInt(3 * 24 * 60 * 60 * 1_000_000_000),
  },
  {
    id: BigInt(2),
    title: "বাংলা সাহিত্য - রবীন্দ্রনাথ ঠাকুর",
    description: "রবীন্দ্রনাথ ঠাকুরের জীবন ও সাহিত্যকর্মের উপর বিস্তারিত আলোচনা।",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    postedBy: dummyPrincipal,
    postedAt: now - BigInt(6 * 24 * 60 * 60 * 1_000_000_000),
  },
  {
    id: BigInt(3),
    title: "বিজ্ঞান - পর্যায় সারণি ব্যাখ্যা",
    description: "রসায়নের পর্যায় সারণি এবং মৌলের ধর্ম সম্পর্কে সহজ ব্যাখ্যা।",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    postedBy: dummyPrincipal,
    postedAt: now - BigInt(9 * 24 * 60 * 60 * 1_000_000_000),
  },
];

export const samplePdfResources: PdfResource[] = [
  {
    id: BigInt(1),
    title: "গণিত প্র্যাকটিস শিট - ৮ম শ্রেণি",
    pdfUrl: "https://example.com/math-practice-8.pdf",
    postedBy: dummyPrincipal,
    postedAt: now - BigInt(4 * 24 * 60 * 60 * 1_000_000_000),
  },
  {
    id: BigInt(2),
    title: "ইংরেজি গ্রামার গাইড - ৬ষ্ঠ থেকে ১০ম",
    pdfUrl: "https://example.com/english-grammar.pdf",
    postedBy: dummyPrincipal,
    postedAt: now - BigInt(8 * 24 * 60 * 60 * 1_000_000_000),
  },
];

export const sampleQuizItems: QuizItem[] = [
  {
    id: BigInt(1),
    title: "সাপ্তাহিক কুইজ - বিজ্ঞান (৭ম শ্রেণি)",
    description: "বিজ্ঞানের বিভিন্ন অধ্যায়ের উপর ১০টি প্রশ্ন। সময়সীমা ২০ মিনিট।",
    quizUrl: "https://example.com/quiz/science-7",
    postedBy: dummyPrincipal,
    postedAt: now - BigInt(1 * 24 * 60 * 60 * 1_000_000_000),
  },
];

export const sampleFinancialRecord: FinancialRecord = {
  studentId: dummyPrincipal,
  tuitionAmount: BigInt(5000),
  miscCharges: BigInt(500),
  amountPaid: BigInt(3500),
  currency: "BDT",
  lastUpdated: now - BigInt(10 * 24 * 60 * 60 * 1_000_000_000),
};
