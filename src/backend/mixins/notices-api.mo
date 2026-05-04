import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import NoticeTypes "../types/notices";
import NoticesLib "../lib/notices";

mixin (
  accessControlState : AccessControl.AccessControlState,
  notices : List.List<NoticeTypes.Notice>,
  nextNoticeId : { var value : Nat },
) {
  public query func listNotices() : async [NoticeTypes.Notice] {
    NoticesLib.listNotices(notices);
  };

  public shared ({ caller }) func postNotice(title : Text, body : Text) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can post notices");
    };
    let id = nextNoticeId.value;
    nextNoticeId.value += 1;
    NoticesLib.addNotice(notices, { id; title; body; postedBy = caller; postedAt = Time.now() });
    id;
  };

  public shared ({ caller }) func removeNotice(noticeId : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can remove notices");
    };
    NoticesLib.removeNotice(notices, noticeId);
  };
};
