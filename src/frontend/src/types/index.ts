import type {
  FinancialRecord,
  Notice,
  PdfResource,
  QuizItem,
  StudentProfile,
  TeacherProfile,
  UserRole,
  VideoLecture,
} from "@/backend";
import type { Principal } from "@icp-sdk/core/principal";

export type {
  StudentProfile,
  TeacherProfile,
  Notice,
  VideoLecture,
  PdfResource,
  QuizItem,
  FinancialRecord,
  UserRole,
};
export type { Principal };

export type AppUserRole = "admin" | "teacher" | "student" | "guest";

export interface AuthState {
  isAuthenticated: boolean;
  isInitializing: boolean;
  isLoggingIn: boolean;
  userRole: AppUserRole;
  isAdmin: boolean;
  login: () => void;
  logout: () => void;
}
