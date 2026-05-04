import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface PaymentTransaction {
    id: bigint;
    method: PaymentMethod;
    studentId: UserId;
    date: Timestamp;
    recordedBy: UserId;
    notes: string;
    amount: bigint;
}
export interface FinancialRecord {
    studentId: UserId;
    miscCharges: bigint;
    lastUpdated: Timestamp;
    amountPaid: bigint;
    currency: string;
    tuitionAmount: bigint;
}
export interface TeacherProfile {
    id: UserId;
    subjects: Array<string>;
    joinDate: Timestamp;
    name: string;
    teacherId: string;
}
export type UserId = Principal;
export interface StudentProfile {
    id: UserId;
    studentId: string;
    joinDate: Timestamp;
    name: string;
    className: string;
}
export interface PdfResource {
    id: bigint;
    title: string;
    postedAt: Timestamp;
    postedBy: UserId;
    pdfUrl: string;
}
export interface Notice {
    id: bigint;
    title: string;
    postedAt: Timestamp;
    postedBy: UserId;
    body: string;
}
export interface QuizItem {
    id: bigint;
    title: string;
    postedAt: Timestamp;
    postedBy: UserId;
    description: string;
    quizUrl: string;
}
export interface VideoLecture {
    id: bigint;
    title: string;
    postedAt: Timestamp;
    postedBy: UserId;
    description: string;
    youtubeUrl: string;
}
export interface AttendanceRecord {
    status: AttendanceStatus;
    studentId: UserId;
    date: bigint;
    recordedAt: Timestamp;
    recordedBy: UserId;
}
export enum AttendanceStatus {
    present = "present",
    absent = "absent"
}
export enum PaymentMethod {
    bank = "bank",
    cash = "cash"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addPaymentTransaction(tx: PaymentTransaction): Promise<PaymentTransaction>;
    addPdfResource(title: string, pdfUrl: string): Promise<bigint>;
    addQuiz(title: string, description: string, quizUrl: string): Promise<bigint>;
    addVideoLecture(title: string, description: string, youtubeUrl: string): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerStudentProfile(): Promise<StudentProfile | null>;
    getCallerTeacherProfile(): Promise<TeacherProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyFinancialRecord(): Promise<FinancialRecord | null>;
    getMyPaymentTransactions(): Promise<Array<PaymentTransaction>>;
    getStudentAttendanceRecords(studentId: UserId): Promise<Array<AttendanceRecord>>;
    getStudentFinancialRecord(studentId: UserId): Promise<FinancialRecord | null>;
    getStudentPaymentTransactions(studentId: UserId): Promise<Array<PaymentTransaction>>;
    getStudentProfile(userId: UserId): Promise<StudentProfile | null>;
    getTeacherProfile(userId: UserId): Promise<TeacherProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listAllFinancialRecords(): Promise<Array<FinancialRecord>>;
    listAllPaymentTransactions(): Promise<Array<PaymentTransaction>>;
    listAttendanceByDate(date: bigint): Promise<Array<AttendanceRecord>>;
    listNotices(): Promise<Array<Notice>>;
    listPdfResources(): Promise<Array<PdfResource>>;
    listQuizzes(): Promise<Array<QuizItem>>;
    listStudents(): Promise<Array<StudentProfile>>;
    listTeachers(): Promise<Array<TeacherProfile>>;
    listVideoLectures(): Promise<Array<VideoLecture>>;
    postNotice(title: string, body: string): Promise<bigint>;
    recordAttendance(record: AttendanceRecord): Promise<void>;
    removeNotice(noticeId: bigint): Promise<void>;
    removePdfResource(pdfId: bigint): Promise<void>;
    removeQuiz(quizId: bigint): Promise<void>;
    removeStudentProfile(userId: UserId): Promise<void>;
    removeTeacherProfile(userId: UserId): Promise<void>;
    removeVideoLecture(videoId: bigint): Promise<void>;
    upsertFinancialRecord(record: FinancialRecord): Promise<void>;
    upsertStudentProfile(profile: StudentProfile): Promise<void>;
    upsertTeacherProfile(profile: TeacherProfile): Promise<void>;
}
