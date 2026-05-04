import CommonTypes "common";

module {
  public type FinancialRecord = {
    studentId : CommonTypes.UserId;
    tuitionAmount : Nat;
    miscCharges : Nat;
    amountPaid : Nat;
    currency : Text; // BDT
    lastUpdated : CommonTypes.Timestamp;
  };
};
