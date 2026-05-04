import Debug "mo:core/Debug";
import Map "mo:core/Map";
import List "mo:core/List";
import CommonTypes "../types/common";
import AttendanceTypes "../types/attendance";

module {
  // Storage key: (studentId, date) encoded as a composite key via a Map<Principal, Map<Int, AttendanceRecord>>
  // For simplicity, attendance is stored in a flat List and filtered on read.

  public func getAttendanceForDate(
    attendance : List.List<AttendanceTypes.AttendanceRecord>,
    studentId : CommonTypes.UserId,
    date : Int,
  ) : ?AttendanceTypes.AttendanceRecord {
    Debug.todo();
  };

  public func getStudentAttendance(
    attendance : List.List<AttendanceTypes.AttendanceRecord>,
    studentId : CommonTypes.UserId,
  ) : [AttendanceTypes.AttendanceRecord] {
    Debug.todo();
  };

  public func upsertAttendance(
    attendance : List.List<AttendanceTypes.AttendanceRecord>,
    record : AttendanceTypes.AttendanceRecord,
  ) : () {
    Debug.todo();
  };

  public func listAttendanceByDate(
    attendance : List.List<AttendanceTypes.AttendanceRecord>,
    date : Int,
  ) : [AttendanceTypes.AttendanceRecord] {
    Debug.todo();
  };
};
