import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import ProfileTypes "../types/profiles";
import ProfilesLib "../lib/profiles";

mixin (
  accessControlState : AccessControl.AccessControlState,
  students : Map.Map<CommonTypes.UserId, ProfileTypes.StudentProfile>,
  teachers : Map.Map<CommonTypes.UserId, ProfileTypes.TeacherProfile>,
) {
  // --- Student profile queries ---
  public query ({ caller }) func getCallerStudentProfile() : async ?ProfileTypes.StudentProfile {
    ProfilesLib.getStudentProfile(students, caller);
  };

  public query ({ caller }) func getStudentProfile(userId : CommonTypes.UserId) : async ?ProfileTypes.StudentProfile {
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view other student profiles");
    };
    ProfilesLib.getStudentProfile(students, userId);
  };

  public query ({ caller }) func listStudents() : async [ProfileTypes.StudentProfile] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list all students");
    };
    ProfilesLib.getAllStudents(students);
  };

  // --- Student profile updates (admin only) ---
  public shared ({ caller }) func upsertStudentProfile(profile : ProfileTypes.StudentProfile) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add or update student profiles");
    };
    ProfilesLib.upsertStudentProfile(students, profile);
  };

  public shared ({ caller }) func removeStudentProfile(userId : CommonTypes.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can remove student profiles");
    };
    ProfilesLib.removeStudentProfile(students, userId);
  };

  // --- Teacher profile queries ---
  public query ({ caller }) func getCallerTeacherProfile() : async ?ProfileTypes.TeacherProfile {
    ProfilesLib.getTeacherProfile(teachers, caller);
  };

  public query ({ caller }) func getTeacherProfile(userId : CommonTypes.UserId) : async ?ProfileTypes.TeacherProfile {
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view other teacher profiles");
    };
    ProfilesLib.getTeacherProfile(teachers, userId);
  };

  public query ({ caller }) func listTeachers() : async [ProfileTypes.TeacherProfile] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list all teachers");
    };
    ProfilesLib.getAllTeachers(teachers);
  };

  // --- Teacher profile updates (admin only) ---
  public shared ({ caller }) func upsertTeacherProfile(profile : ProfileTypes.TeacherProfile) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add or update teacher profiles");
    };
    ProfilesLib.upsertTeacherProfile(teachers, profile);
  };

  public shared ({ caller }) func removeTeacherProfile(userId : CommonTypes.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can remove teacher profiles");
    };
    ProfilesLib.removeTeacherProfile(teachers, userId);
  };
};
