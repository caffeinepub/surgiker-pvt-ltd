import Array "mo:core/Array";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  type Inquiry = {
    name : Text;
    email : Text;
    phone : Text;
    country : Text;
    message : Text;
    productInterest : Text;
  };

  type CatalogueRequest = {
    name : Text;
    email : Text;
    company : Text;
    phone : Text;
    country : Text;
  };

  type CompanyStats = {
    yearsInBusiness : Nat;
    countriesServed : Nat;
    productsCount : Nat;
  };

  let inquiries = List.empty<Inquiry>();
  let catalogueRequests = List.empty<CatalogueRequest>();
  var companyStats : CompanyStats = {
    yearsInBusiness = 10;
    countriesServed = 20;
    productsCount = 100;
  };

  public shared ({ caller }) func submitInquiry(
    name : Text,
    email : Text,
    phone : Text,
    country : Text,
    message : Text,
    productInterest : Text,
  ) : async () {
    let inquiry : Inquiry = {
      name;
      email;
      phone;
      country;
      message;
      productInterest;
    };
    inquiries.add(inquiry);
  };

  public shared ({ caller }) func requestCatalogue(
    name : Text,
    email : Text,
    company : Text,
    phone : Text,
    country : Text,
  ) : async () {
    let request : CatalogueRequest = {
      name;
      email;
      company;
      phone;
      country;
    };
    catalogueRequests.add(request);
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.toArray();
  };

  public query ({ caller }) func getAllCatalogueRequests() : async [CatalogueRequest] {
    catalogueRequests.toArray();
  };

  public query ({ caller }) func getCompanyStats() : async CompanyStats {
    companyStats;
  };

  public shared ({ caller }) func updateCompanyStats(
    years : Nat,
    countries : Nat,
    products : Nat,
  ) : async () {
    companyStats := {
      yearsInBusiness = years;
      countriesServed = countries;
      productsCount = products;
    };
  };
};
