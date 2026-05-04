import Debug "mo:core/Debug";
import List "mo:core/List";
import CommonTypes "../types/common";
import PaymentTypes "../types/payments";

module {
  public func addPaymentTransaction(
    transactions : List.List<PaymentTypes.PaymentTransaction>,
    nextId : { var value : Nat },
    tx : PaymentTypes.PaymentTransaction,
  ) : PaymentTypes.PaymentTransaction {
    Debug.todo();
  };

  public func getStudentTransactions(
    transactions : List.List<PaymentTypes.PaymentTransaction>,
    studentId : CommonTypes.UserId,
  ) : [PaymentTypes.PaymentTransaction] {
    Debug.todo();
  };

  public func listAllTransactions(
    transactions : List.List<PaymentTypes.PaymentTransaction>
  ) : [PaymentTypes.PaymentTransaction] {
    Debug.todo();
  };
};
