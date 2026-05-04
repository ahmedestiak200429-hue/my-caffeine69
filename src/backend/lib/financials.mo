import Map "mo:core/Map";
import Iter "mo:core/Iter";
import CommonTypes "../types/common";
import FinancialTypes "../types/financials";

module {
  public func getRecord(
    records : Map.Map<CommonTypes.UserId, FinancialTypes.FinancialRecord>,
    studentId : CommonTypes.UserId,
  ) : ?FinancialTypes.FinancialRecord {
    records.get(studentId);
  };

  public func getAllRecords(
    records : Map.Map<CommonTypes.UserId, FinancialTypes.FinancialRecord>
  ) : [FinancialTypes.FinancialRecord] {
    records.values().toArray();
  };

  public func upsertRecord(
    records : Map.Map<CommonTypes.UserId, FinancialTypes.FinancialRecord>,
    record : FinancialTypes.FinancialRecord,
  ) : () {
    records.add(record.studentId, record);
  };
};
