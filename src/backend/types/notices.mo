import CommonTypes "common";

module {
  public type Notice = {
    id : Nat;
    title : Text;
    body : Text;
    postedBy : CommonTypes.UserId;
    postedAt : CommonTypes.Timestamp;
  };
};
