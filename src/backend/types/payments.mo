import CommonTypes "common";

module {
  public type PaymentMethod = { #cash; #bank };

  public type PaymentTransaction = {
    id : Nat;
    studentId : CommonTypes.UserId;
    amount : Nat;
    date : CommonTypes.Timestamp;
    method : PaymentMethod;
    recordedBy : CommonTypes.UserId;
    notes : Text;
  };
};
