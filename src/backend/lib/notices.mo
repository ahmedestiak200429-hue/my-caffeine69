import List "mo:core/List";
import NoticeTypes "../types/notices";

module {
  public func listNotices(
    notices : List.List<NoticeTypes.Notice>
  ) : [NoticeTypes.Notice] {
    notices.toArray();
  };

  public func addNotice(
    notices : List.List<NoticeTypes.Notice>,
    notice : NoticeTypes.Notice,
  ) : () {
    notices.add(notice);
  };

  public func removeNotice(
    notices : List.List<NoticeTypes.Notice>,
    noticeId : Nat,
  ) : () {
    let filtered = notices.filter(func(n) { n.id != noticeId });
    notices.clear();
    notices.append(filtered);
  };
};
