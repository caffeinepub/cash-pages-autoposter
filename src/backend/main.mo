import Nat "mo:core/Nat";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  type LinkId = Nat;

  // Internal persistent type with var field
  type CashPage = {
    id : LinkId;
    url : Text;
    pageLabel : Text;
    weight : Nat;
    var successCount : Nat;
  };

  // Immutable public view type
  type CashPageView = {
    id : LinkId;
    url : Text;
    pageLabel : Text;
    weight : Nat;
    successCount : Nat;
  };

  module CashPage {
    // Comparison for sorting by weight (descending)
    public func compareByWeight(a : CashPage, b : CashPage) : Order.Order {
      Nat.compare(b.weight, a.weight);
    };

    // Comparison for sorting by effectiveness
    public func compareByEffectiveness(a : CashPage, b : CashPage) : Order.Order {
      let successComparison = Nat.compare(b.successCount, a.successCount);
      switch (successComparison) {
        case (#equal) {
          let weightComparison = Nat.compare(b.weight, a.weight);
          switch (weightComparison) {
            case (#equal) {
              Nat.compare(a.id, b.id);
            };
            case (_) { weightComparison };
          };
        };
        case (_) { successComparison };
      };
    };
  };

  let cashPages = Map.empty<LinkId, CashPage>();
  var nextId = 0;

  func toCashPageView(cashPage : CashPage) : CashPageView {
    {
      id = cashPage.id;
      url = cashPage.url;
      pageLabel = cashPage.pageLabel;
      weight = cashPage.weight;
      successCount = cashPage.successCount;
    };
  };

  // Add a new cash page
  public shared ({ caller }) func addCashPage(url : Text, pageLabel : Text, weight : Nat) : async LinkId {
    if (url.size() == 0) {
      Runtime.trap("URL cannot be empty");
    };
    let id = nextId;
    cashPages.add(id, {
      id;
      url;
      pageLabel;
      weight;
      var successCount = 0;
    });
    nextId += 1;
    id;
  };

  // List all cash pages
  public query ({ caller }) func listCashPages() : async [CashPageView] {
    cashPages.values().toArray().map(func(page) { toCashPageView(page) });
  };

  // Update label
  public shared ({ caller }) func updatePageLabel(id : LinkId, newPageLabel : Text) : async () {
    let cashPage = switch (cashPages.get(id)) {
      case (null) { Runtime.trap("Cash page not found") };
      case (?cashPage) { cashPage };
    };
    cashPages.add(
      id,
      {
        id = cashPage.id;
        url = cashPage.url;
        pageLabel = newPageLabel;
        weight = cashPage.weight;
        var successCount = cashPage.successCount;
      },
    );
  };

  // Update weight
  public shared ({ caller }) func updateWeight(id : LinkId, newWeight : Nat) : async () {
    let cashPage = switch (cashPages.get(id)) {
      case (null) { Runtime.trap("Cash page not found") };
      case (?cashPage) { cashPage };
    };
    cashPages.add(
      id,
      {
        id = cashPage.id;
        url = cashPage.url;
        pageLabel = cashPage.pageLabel;
        weight = newWeight;
        var successCount = cashPage.successCount;
      },
    );
  };

  // Delete link
  public shared ({ caller }) func deleteCashPage(id : LinkId) : async () {
    if (not cashPages.containsKey(id)) {
      Runtime.trap("Link not found. ");
    };
    cashPages.remove(id);
  };

  // Increment success count and adjust weight
  public shared ({ caller }) func incrementSuccessCount(id : LinkId) : async CashPageView {
    let cashPage = switch (cashPages.get(id)) {
      case (null) { Runtime.trap("Cash page not found") };
      case (?cashPage) { cashPage };
    };

    cashPage.successCount += 1;
    let updatedCashPage = {
      id = cashPage.id;
      url = cashPage.url;
      pageLabel = cashPage.pageLabel;
      weight = cashPage.weight + cashPage.successCount; // Simple weight adjustment
      var successCount = cashPage.successCount;
    };

    cashPages.add(id, updatedCashPage);
    toCashPageView(updatedCashPage);
  };

  // Fetch a weighted random cash page
  public shared ({ caller }) func getWeightedRandomCashPage(index : Nat) : async CashPageView {
    if (cashPages.isEmpty()) { Runtime.trap("No cash pages found") };

    let sortedPages = cashPages.values().toArray().sort(CashPage.compareByWeight);
    if (index >= sortedPages.size()) { Runtime.trap("Invalid index") };

    toCashPageView(sortedPages[index]);
  };

  // Get most effective cash page
  public query ({ caller }) func getMostEffectiveCashPage() : async CashPageView {
    switch (cashPages.values().next()) {
      case (?_firstValue) {
        let sortedPages = cashPages.values().toArray().sort(CashPage.compareByEffectiveness);
        toCashPageView(sortedPages[0]);
      };
      case (null) { Runtime.trap("No cash pages found") };
    };
  };

  // Generate post draft (weighted random)
  public shared ({ caller }) func generatePostDraft(text : Text, index : Nat) : async Text {
    let cashPage = await getWeightedRandomCashPage(index);
    let separator = "\n";
    let draft = text.concat(separator).concat(cashPage.url);
    draft;
  };

  // Generate post draft (most effective)
  public shared ({ caller }) func generateMostEffectivePostDraft(text : Text) : async Text {
    let cashPage = await getMostEffectiveCashPage();
    let separator = "\n";
    let draft = text.concat(separator).concat(cashPage.url);
    draft;
  };

  public shared ({ caller }) func seedCashPages(urls : [(Text, Text)]) : async () {
    if (cashPages.size() > 0 or urls.isEmpty()) {
      return;
    };

    for ((url, pageLabel) in urls.values()) {
      ignore await addCashPage(url, pageLabel, 1);
    };
  };
};
