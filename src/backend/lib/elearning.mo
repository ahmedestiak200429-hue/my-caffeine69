import List "mo:core/List";
import ELearningTypes "../types/elearning";

module {
  public func listVideos(
    videos : List.List<ELearningTypes.VideoLecture>
  ) : [ELearningTypes.VideoLecture] {
    videos.toArray();
  };

  public func addVideo(
    videos : List.List<ELearningTypes.VideoLecture>,
    video : ELearningTypes.VideoLecture,
  ) : () {
    videos.add(video);
  };

  public func removeVideo(
    videos : List.List<ELearningTypes.VideoLecture>,
    videoId : Nat,
  ) : () {
    let filtered = videos.filter(func(v) { v.id != videoId });
    videos.clear();
    videos.append(filtered);
  };

  public func listPdfs(
    pdfs : List.List<ELearningTypes.PdfResource>
  ) : [ELearningTypes.PdfResource] {
    pdfs.toArray();
  };

  public func addPdf(
    pdfs : List.List<ELearningTypes.PdfResource>,
    pdf : ELearningTypes.PdfResource,
  ) : () {
    pdfs.add(pdf);
  };

  public func removePdf(
    pdfs : List.List<ELearningTypes.PdfResource>,
    pdfId : Nat,
  ) : () {
    let filtered = pdfs.filter(func(p) { p.id != pdfId });
    pdfs.clear();
    pdfs.append(filtered);
  };

  public func listQuizzes(
    quizzes : List.List<ELearningTypes.QuizItem>
  ) : [ELearningTypes.QuizItem] {
    quizzes.toArray();
  };

  public func addQuiz(
    quizzes : List.List<ELearningTypes.QuizItem>,
    quiz : ELearningTypes.QuizItem,
  ) : () {
    quizzes.add(quiz);
  };

  public func removeQuiz(
    quizzes : List.List<ELearningTypes.QuizItem>,
    quizId : Nat,
  ) : () {
    let filtered = quizzes.filter(func(q) { q.id != quizId });
    quizzes.clear();
    quizzes.append(filtered);
  };
};
