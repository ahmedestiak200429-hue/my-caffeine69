import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import CommonTypes "types/common";
import ProfileTypes "types/profiles";
import ELearningTypes "types/elearning";
import FinancialTypes "types/financials";
import NoticeTypes "types/notices";
import ProfilesApiMixin "mixins/profiles-api";
import ElearningApiMixin "mixins/elearning-api";
import FinancialsApiMixin "mixins/financials-api";
import NoticesApiMixin "mixins/notices-api";
import AttendanceTypes "types/attendance";
import PaymentTypes "types/payments";
import AttendanceApiMixin "mixins/attendance-api";
import PaymentsApiMixin "mixins/payments-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // --- Profiles state ---
  let students = Map.empty<CommonTypes.UserId, ProfileTypes.StudentProfile>();
  let teachers = Map.empty<CommonTypes.UserId, ProfileTypes.TeacherProfile>();
  include ProfilesApiMixin(accessControlState, students, teachers);

  // --- E-Learning state ---
  let videos = List.empty<ELearningTypes.VideoLecture>();
  let pdfs = List.empty<ELearningTypes.PdfResource>();
  let quizzes = List.empty<ELearningTypes.QuizItem>();
  let nextElearningId = { var value : Nat = 1 };
  include ElearningApiMixin(accessControlState, videos, pdfs, quizzes, nextElearningId);

  // --- Financials state ---
  let financialRecords = Map.empty<CommonTypes.UserId, FinancialTypes.FinancialRecord>();
  include FinancialsApiMixin(accessControlState, financialRecords);

  // --- Notices state ---
  let notices = List.empty<NoticeTypes.Notice>();
  let nextNoticeId = { var value : Nat = 1 };
  include NoticesApiMixin(accessControlState, notices, nextNoticeId);
  // --- Attendance state ---
  let attendance = List.empty<AttendanceTypes.AttendanceRecord>();
  include AttendanceApiMixin(accessControlState, teachers, attendance);

  // --- Payments state ---
  let paymentTransactions = List.empty<PaymentTypes.PaymentTransaction>();
  let nextPaymentId = { var value : Nat = 1 };
  include PaymentsApiMixin(accessControlState, paymentTransactions, nextPaymentId);
};
