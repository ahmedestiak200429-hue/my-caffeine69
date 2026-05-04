import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import FinancialTypes "../types/financials";
import FinancialsLib "../lib/financials";

mixin (
  accessControlState : AccessControl.AccessControlState,
  financialRecords : Map.Map<CommonTypes.UserId, FinancialTypes.FinancialRecord>,
) {
  public query ({ caller }) func getMyFinancialRecord() : async ?FinancialTypes.FinancialRecord {
    FinancialsLib.getRecord(financialRecords, caller);
  };

  public query ({ caller }) func getStudentFinancialRecord(studentId : CommonTypes.UserId) : async ?FinancialTypes.FinancialRecord {
    if (caller != studentId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view other students' financial records");
    };
    FinancialsLib.getRecord(financialRecords, studentId);
  };

  public query ({ caller }) func listAllFinancialRecords() : async [FinancialTypes.FinancialRecord] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list all financial records");
    };
    FinancialsLib.getAllRecords(financialRecords);
  };

  public shared ({ caller }) func upsertFinancialRecord(record : FinancialTypes.FinancialRecord) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update financial records");
    };
    FinancialsLib.upsertRecord(financialRecords, record);
  };
};
