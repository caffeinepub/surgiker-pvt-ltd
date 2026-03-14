import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CatalogueRequest {
    country: string;
    name: string;
    email: string;
    company: string;
    phone: string;
}
export interface Inquiry {
    country: string;
    name: string;
    email: string;
    message: string;
    productInterest: string;
    phone: string;
}
export interface CompanyStats {
    productsCount: bigint;
    countriesServed: bigint;
    yearsInBusiness: bigint;
}
export interface backendInterface {
    getAllCatalogueRequests(): Promise<Array<CatalogueRequest>>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getCompanyStats(): Promise<CompanyStats>;
    requestCatalogue(name: string, email: string, company: string, phone: string, country: string): Promise<void>;
    submitInquiry(name: string, email: string, phone: string, country: string, message: string, productInterest: string): Promise<void>;
    updateCompanyStats(years: bigint, countries: bigint, products: bigint): Promise<void>;
}
