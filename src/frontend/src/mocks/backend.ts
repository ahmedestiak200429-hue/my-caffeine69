import { AttendanceRecord, AttendanceStatus, PaymentMethod, PaymentTransaction } from "../backend";
import type { 
  FinancialRecord,
  Notice,
  PdfResource,
  QuizItem,
  StudentProfile,
  TeacherProfile,
  UserRole,
  VideoLecture,
  backendInterface,
 } from "../backend";
import { Principal } from "@icp-sdk/core/principal";

const mockPrincipal = Principal.fromText("2vxsx-fae");
const now = BigInt(Date.now()) * BigInt(1_000_000);

const mockStudentProfile: StudentProfile = {
  id: mockPrincipal,
  studentId: "STU-2024-001",
  joinDate: now,
  name: "মোহাম্মদ রাফি",
  className: "দশম শ্রেণি",
};

const mockTeacherProfile: TeacherProfile = {
  id: mockPrincipal,
  subjects: ["গণিত", "বিজ্ঞান"],
  joinDate: now,
  name: "মোহাম্মদ করিম",
  teacherId: "TCH-2024-001",
};

const mockFinancialRecord: FinancialRecord = {
  studentId: mockPrincipal,
  miscCharges: BigInt(500),
  lastUpdated: now,
  amountPaid: BigInt(3000),
  currency: "BDT",
  tuitionAmount: BigInt(5000),
};

const mockVideoLectures: VideoLecture[] = [
  {
    id: BigInt(1),
    title: "বাংলা ব্যাকরণ - পদ প্রকরণ",
    postedAt: now,
    postedBy: mockPrincipal,
    description: "বাংলা ব্যাকরণের মূল বিষয়বস্তু নিয়ে আলোচনা",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: BigInt(2),
    title: "গণিত - বীজগণিত পরিচিতি",
    postedAt: now,
    postedBy: mockPrincipal,
    description: "বীজগণিতের প্রাথমিক ধারণা ও সমস্যা সমাধান",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
];

const mockPdfResources: PdfResource[] = [
  {
    id: BigInt(1),
    title: "বিজ্ঞান পাঠ্যপুস্তক - দশম শ্রেণি",
    postedAt: now,
    postedBy: mockPrincipal,
    pdfUrl: "https://example.com/science-grade10.pdf",
  },
  {
    id: BigInt(2),
    title: "ইংরেজি গ্রামার নোটস",
    postedAt: now,
    postedBy: mockPrincipal,
    pdfUrl: "https://example.com/english-grammar.pdf",
  },
];

const mockQuizzes: QuizItem[] = [
  {
    id: BigInt(1),
    title: "বাংলা সাহিত্য কুইজ",
    postedAt: now,
    postedBy: mockPrincipal,
    description: "বাংলা সাহিত্যের উপর ১০ প্রশ্নের কুইজ",
    quizUrl: "https://forms.gle/example",
  },
  {
    id: BigInt(2),
    title: "গণিত অধ্যায় ৩ মূল্যায়ন",
    postedAt: now,
    postedBy: mockPrincipal,
    description: "তৃতীয় অধ্যায়ের উপর মূল্যায়ন পরীক্ষা",
    quizUrl: "https://forms.gle/example2",
  },
];

const mockNotices: Notice[] = [
  {
    id: BigInt(1),
    title: "বার্ষিক পরীক্ষার সময়সূচি",
    postedAt: now,
    postedBy: mockPrincipal,
    body: "আগামী ১৫ ডিসেম্বর থেকে বার্ষিক পরীক্ষা শুরু হবে। সকল শিক্ষার্থীদের প্রস্তুতি নিতে অনুরোধ করা হচ্ছে।",
  },
  {
    id: BigInt(2),
    title: "অভিভাবক সমাবেশ",
    postedAt: now,
    postedBy: mockPrincipal,
    body: "আগামী শুক্রবার বিদ্যালয়ে অভিভাবক সমাবেশ অনুষ্ঠিত হবে। সকল অভিভাবকদের উপস্থিত থাকার অনুরোধ।",
  },
];

const mockAttendanceRecords: AttendanceRecord[] = [
  {
    studentId: mockPrincipal,
    date: BigInt(Date.now()) * BigInt(1_000_000),
    status: AttendanceStatus.present,
    recordedAt: now,
    recordedBy: mockPrincipal,
  },
  {
    studentId: mockPrincipal,
    date: (BigInt(Date.now()) - BigInt(86_400_000)) * BigInt(1_000_000),
    status: AttendanceStatus.absent,
    recordedAt: now,
    recordedBy: mockPrincipal,
  },
  {
    studentId: mockPrincipal,
    date: (BigInt(Date.now()) - BigInt(2 * 86_400_000)) * BigInt(1_000_000),
    status: AttendanceStatus.present,
    recordedAt: now,
    recordedBy: mockPrincipal,
  },
];

const mockPaymentTransactions: PaymentTransaction[] = [
  {
    id: BigInt(1),
    studentId: mockPrincipal,
    amount: BigInt(3000),
    date: now,
    method: PaymentMethod.cash,
    recordedBy: mockPrincipal,
    notes: "মাসিক বেতন",
  },
  {
    id: BigInt(2),
    studentId: mockPrincipal,
    amount: BigInt(500),
    date: (BigInt(Date.now()) - BigInt(30 * 86_400_000)) * BigInt(1_000_000),
    method: PaymentMethod.bank,
    recordedBy: mockPrincipal,
    notes: "পরীক্ষার ফি",
  },
];

export const mockBackend: backendInterface = {
  addPaymentTransaction: async (_tx) => mockPaymentTransactions[0],
  addPdfResource: async (_title, _pdfUrl) => BigInt(3),
  addQuiz: async (_title, _desc, _url) => BigInt(3),
  addVideoLecture: async (_title, _desc, _url) => BigInt(3),
  assignCallerUserRole: async (_user, _role) => undefined,
  getCallerStudentProfile: async () => mockStudentProfile,
  getCallerTeacherProfile: async () => null,
  getCallerUserRole: async () => "admin" as unknown as UserRole,
  getMyFinancialRecord: async () => mockFinancialRecord,
  getMyPaymentTransactions: async () => mockPaymentTransactions,
  getStudentAttendanceRecords: async (_studentId) => mockAttendanceRecords,
  getStudentFinancialRecord: async (_studentId) => mockFinancialRecord,
  getStudentPaymentTransactions: async (_studentId) => mockPaymentTransactions,
  getStudentProfile: async (_userId) => mockStudentProfile,
  getTeacherProfile: async (_userId) => mockTeacherProfile,
  isCallerAdmin: async () => true,
  listAllFinancialRecords: async () => [mockFinancialRecord],
  listAllPaymentTransactions: async () => mockPaymentTransactions,
  listAttendanceByDate: async (_date) => mockAttendanceRecords,
  listNotices: async () => mockNotices,
  listPdfResources: async () => mockPdfResources,
  listQuizzes: async () => mockQuizzes,
  listStudents: async () => [mockStudentProfile],
  listTeachers: async () => [mockTeacherProfile],
  listVideoLectures: async () => mockVideoLectures,
  postNotice: async (_title, _body) => BigInt(3),
  removeNotice: async (_noticeId) => undefined,
  removePdfResource: async (_pdfId) => undefined,
  removeQuiz: async (_quizId) => undefined,
  removeStudentProfile: async (_userId) => undefined,
  removeTeacherProfile: async (_userId) => undefined,
  removeVideoLecture: async (_videoId) => undefined,
  upsertFinancialRecord: async (_record) => undefined,
  upsertStudentProfile: async (_profile) => undefined,
  upsertTeacherProfile: async (_profile) => undefined,
  recordAttendance: async (_record) => undefined,
  _initializeAccessControl: async () => undefined,
};
