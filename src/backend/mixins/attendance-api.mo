import Debug "mo:core/Debug";
import List "mo:core/List";
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import ProfileTypes "../types/profiles";
import AttendanceTypes "../types/attendance";
import AttendanceLib "../lib/attendance";

mixin (
  accessControlState : AccessControl.AccessControlState,
  teachers : Map.Map<CommonTypes.UserId, ProfileTypes.TeacherProfile>,
  attendance : List.List<AttendanceTypes.AttendanceRecord>,
) {
  // Admin or teacher (user with a TeacherProfile) can record attendance
  public shared ({ caller }) func recordAttendance(record : AttendanceTypes.AttendanceRecord) : async () {
    Debug.todo();
  };

  // Self, admin, or teacher can view a student's attendance
  public query ({ caller }) func getStudentAttendanceRecords(studentId : CommonTypes.UserId) : async [AttendanceTypes.AttendanceRecord] {
    Debug.todo();
  };

  // Admin or teacher can list all attendance for a given date
  public query ({ caller }) func listAttendanceByDate(date : Int) : async [AttendanceTypes.AttendanceRecord] {
    Debug.todo();
  };
};
