import CommonTypes "common";

module {
  public type AttendanceStatus = { #present; #absent };

  public type AttendanceRecord = {
    studentId : CommonTypes.UserId;
    date : Int;
    status : AttendanceStatus;
    recordedBy : CommonTypes.UserId;
    recordedAt : CommonTypes.Timestamp;
  };
};
