import CommonTypes "common";

module {
  public type VideoLecture = {
    id : Nat;
    title : Text;
    description : Text;
    youtubeUrl : Text;
    postedBy : CommonTypes.UserId;
    postedAt : CommonTypes.Timestamp;
  };

  public type PdfResource = {
    id : Nat;
    title : Text;
    pdfUrl : Text;
    postedBy : CommonTypes.UserId;
    postedAt : CommonTypes.Timestamp;
  };

  public type QuizItem = {
    id : Nat;
    title : Text;
    description : Text;
    quizUrl : Text;
    postedBy : CommonTypes.UserId;
    postedAt : CommonTypes.Timestamp;
  };
};
