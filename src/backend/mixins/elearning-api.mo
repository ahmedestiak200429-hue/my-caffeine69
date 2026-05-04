import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import ELearningTypes "../types/elearning";
import ELearningLib "../lib/elearning";

mixin (
  accessControlState : AccessControl.AccessControlState,
  videos : List.List<ELearningTypes.VideoLecture>,
  pdfs : List.List<ELearningTypes.PdfResource>,
  quizzes : List.List<ELearningTypes.QuizItem>,
  nextElearningId : { var value : Nat },
) {
  // --- Video lectures ---
  public query func listVideoLectures() : async [ELearningTypes.VideoLecture] {
    ELearningLib.listVideos(videos);
  };

  public shared ({ caller }) func addVideoLecture(title : Text, description : Text, youtubeUrl : Text) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add video lectures");
    };
    let id = nextElearningId.value;
    nextElearningId.value += 1;
    ELearningLib.addVideo(videos, { id; title; description; youtubeUrl; postedBy = caller; postedAt = Time.now() });
    id;
  };

  public shared ({ caller }) func removeVideoLecture(videoId : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can remove video lectures");
    };
    ELearningLib.removeVideo(videos, videoId);
  };

  // --- PDF resources ---
  public query func listPdfResources() : async [ELearningTypes.PdfResource] {
    ELearningLib.listPdfs(pdfs);
  };

  public shared ({ caller }) func addPdfResource(title : Text, pdfUrl : Text) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add PDF resources");
    };
    let id = nextElearningId.value;
    nextElearningId.value += 1;
    ELearningLib.addPdf(pdfs, { id; title; pdfUrl; postedBy = caller; postedAt = Time.now() });
    id;
  };

  public shared ({ caller }) func removePdfResource(pdfId : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can remove PDF resources");
    };
    ELearningLib.removePdf(pdfs, pdfId);
  };

  // --- Quizzes ---
  public query func listQuizzes() : async [ELearningTypes.QuizItem] {
    ELearningLib.listQuizzes(quizzes);
  };

  public shared ({ caller }) func addQuiz(title : Text, description : Text, quizUrl : Text) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add quizzes");
    };
    let id = nextElearningId.value;
    nextElearningId.value += 1;
    ELearningLib.addQuiz(quizzes, { id; title; description; quizUrl; postedBy = caller; postedAt = Time.now() });
    id;
  };

  public shared ({ caller }) func removeQuiz(quizId : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can remove quizzes");
    };
    ELearningLib.removeQuiz(quizzes, quizId);
  };
};
