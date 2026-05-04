import CommonTypes "common";

module {
  public type StudentProfile = {
    id : CommonTypes.UserId;
    name : Text;
    studentId : Text;
    className : Text;
    joinDate : CommonTypes.Timestamp;
  };

  public type TeacherProfile = {
    id : CommonTypes.UserId;
    name : Text;
    teacherId : Text;
    subjects : [Text];
    joinDate : CommonTypes.Timestamp;
  };
};
