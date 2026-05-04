import Debug "mo:core/Debug";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import PaymentTypes "../types/payments";
import PaymentsLib "../lib/payments";

mixin (
  accessControlState : AccessControl.AccessControlState,
  transactions : List.List<PaymentTypes.PaymentTransaction>,
  nextPaymentId : { var value : Nat },
) {
  // Admin only: record a new payment transaction
  public shared ({ caller }) func addPaymentTransaction(tx : PaymentTypes.PaymentTransaction) : async PaymentTypes.PaymentTransaction {
    Debug.todo();
  };

  // Self: view own payment transactions
  public query ({ caller }) func getMyPaymentTransactions() : async [PaymentTypes.PaymentTransaction] {
    Debug.todo();
  };

  // Admin or self: view a specific student's transactions
  public query ({ caller }) func getStudentPaymentTransactions(studentId : CommonTypes.UserId) : async [PaymentTypes.PaymentTransaction] {
    Debug.todo();
  };

  // Admin only: list all transactions
  public query ({ caller }) func listAllPaymentTransactions() : async [PaymentTypes.PaymentTransaction] {
    Debug.todo();
  };
};
