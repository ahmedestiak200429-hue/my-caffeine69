import Map "mo:core/Map";
import Iter "mo:core/Iter";
import CommonTypes "../types/common";
import ProfileTypes "../types/profiles";

module {
  public func getStudentProfile(
    students : Map.Map<CommonTypes.UserId, ProfileTypes.StudentProfile>,
    userId : CommonTypes.UserId,
  ) : ?ProfileTypes.StudentProfile {
    students.get(userId);
  };

  public func getAllStudents(
    students : Map.Map<CommonTypes.UserId, ProfileTypes.StudentProfile>
  ) : [ProfileTypes.StudentProfile] {
    students.values().toArray();
  };

  public func upsertStudentProfile(
    students : Map.Map<CommonTypes.UserId, ProfileTypes.StudentProfile>,
    profile : ProfileTypes.StudentProfile,
  ) : () {
    students.add(profile.id, profile);
  };

  public func removeStudentProfile(
    students : Map.Map<CommonTypes.UserId, ProfileTypes.StudentProfile>,
    userId : CommonTypes.UserId,
  ) : () {
    students.remove(userId);
  };

  public func getTeacherProfile(
    teachers : Map.Map<CommonTypes.UserId, ProfileTypes.TeacherProfile>,
    userId : CommonTypes.UserId,
  ) : ?ProfileTypes.TeacherProfile {
    teachers.get(userId);
  };

  public func getAllTeachers(
    teachers : Map.Map<CommonTypes.UserId, ProfileTypes.TeacherProfile>
  ) : [ProfileTypes.TeacherProfile] {
    teachers.values().toArray();
  };

  public func upsertTeacherProfile(
    teachers : Map.Map<CommonTypes.UserId, ProfileTypes.TeacherProfile>,
    profile : ProfileTypes.TeacherProfile,
  ) : () {
    teachers.add(profile.id, profile);
  };

  public func removeTeacherProfile(
    teachers : Map.Map<CommonTypes.UserId, ProfileTypes.TeacherProfile>,
    userId : CommonTypes.UserId,
  ) : () {
    teachers.remove(userId);
  };
};
