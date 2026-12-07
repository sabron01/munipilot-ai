/**
 * Énums métier et techniques partagés (§4.3, §7.2, §11, §13, §14.1).
 */
export declare const USER_ROLES: readonly ["admin", "technical", "finance", "viewer"];
export type UserRole = (typeof USER_ROLES)[number];
export declare const UserRole: {
    readonly ADMIN: "admin";
    readonly TECHNICAL: "technical";
    readonly FINANCE: "finance";
    readonly VIEWER: "viewer";
};
export declare const OPERATIONAL_STATUSES: readonly ["not_started", "in_progress", "blocked", "completed", "cancelled"];
export type OperationalStatus = (typeof OPERATIONAL_STATUSES)[number];
export declare const OperationalStatus: {
    readonly NOT_STARTED: "not_started";
    readonly IN_PROGRESS: "in_progress";
    readonly BLOCKED: "blocked";
    readonly COMPLETED: "completed";
    readonly CANCELLED: "cancelled";
};
export declare const RESIDUAL_STATUSES: readonly ["reserved", "available", "partially_reallocated", "reallocated", "exhausted"];
export type ResidualStatus = (typeof RESIDUAL_STATUSES)[number];
export declare const ResidualStatus: {
    readonly RESERVED: "reserved";
    readonly AVAILABLE: "available";
    readonly PARTIALLY_REALLOCATED: "partially_reallocated";
    readonly REALLOCATED: "reallocated";
    readonly EXHAUSTED: "exhausted";
};
export declare const RESIDUAL_SOURCE_TYPES: readonly ["adjudication", "final"];
export type ResidualSourceType = (typeof RESIDUAL_SOURCE_TYPES)[number];
export declare const ResidualSourceType: {
    readonly ADJUDICATION: "adjudication";
    readonly FINAL: "final";
};
export declare const RESIDUAL_DECISIONS: readonly ["retain", "release"];
export type ResidualDecision = (typeof RESIDUAL_DECISIONS)[number];
export declare const ResidualDecision: {
    readonly RETAIN: "retain";
    readonly RELEASE: "release";
};
export declare const INVESTMENT_FAMILIES: readonly ["infrastructure", "embellishment", "material"];
export type InvestmentFamily = (typeof INVESTMENT_FAMILIES)[number];
export declare const InvestmentFamily: {
    readonly INFRASTRUCTURE: "infrastructure";
    readonly EMBELLISHMENT: "embellishment";
    readonly MATERIAL: "material";
};
export declare const INVESTMENT_CATEGORIES: readonly ["roads", "public_lighting", "sanitation", "drinking_water"];
export type InvestmentCategory = (typeof INVESTMENT_CATEGORIES)[number];
export declare const InvestmentCategory: {
    readonly ROADS: "roads";
    readonly PUBLIC_LIGHTING: "public_lighting";
    readonly SANITATION: "sanitation";
    readonly DRINKING_WATER: "drinking_water";
};
export declare const PROCEDURE_TYPES: readonly ["market", "consultation"];
export type ProcedureType = (typeof PROCEDURE_TYPES)[number];
export declare const ProcedureType: {
    readonly MARKET: "market";
    readonly CONSULTATION: "consultation";
};
export declare const OTHER_FUNDING_ORIGINS: readonly ["unknown", "transferred_fund", "other_non_transferred"];
export type OtherFundingOrigin = (typeof OTHER_FUNDING_ORIGINS)[number];
export declare const OtherFundingOrigin: {
    readonly UNKNOWN: "unknown";
    readonly TRANSFERRED_FUND: "transferred_fund";
    readonly OTHER_NON_TRANSFERRED: "other_non_transferred";
};
export declare const DOCUMENT_SECTIONS: readonly ["technical", "finance"];
export type DocumentSection = (typeof DOCUMENT_SECTIONS)[number];
export declare const DocumentSection: {
    readonly TECHNICAL: "technical";
    readonly FINANCE: "finance";
};
/** Les 11 rubriques de paramétrage (§14.1). */
export declare const SETTING_GROUPS: readonly ["project_category", "project_subcategory", "investment_family", "investment_category", "procedure_type", "technical_stage", "operational_status", "document_type_technical", "document_type_finance", "gis_symbol", "other_funding_origin"];
export type SettingGroup = (typeof SETTING_GROUPS)[number];
export declare const SettingGroup: {
    readonly PROJECT_CATEGORY: "project_category";
    readonly PROJECT_SUBCATEGORY: "project_subcategory";
    readonly INVESTMENT_FAMILY: "investment_family";
    readonly INVESTMENT_CATEGORY: "investment_category";
    readonly PROCEDURE_TYPE: "procedure_type";
    readonly TECHNICAL_STAGE: "technical_stage";
    readonly OPERATIONAL_STATUS: "operational_status";
    readonly DOCUMENT_TYPE_TECHNICAL: "document_type_technical";
    readonly DOCUMENT_TYPE_FINANCE: "document_type_finance";
    readonly GIS_SYMBOL: "gis_symbol";
    readonly OTHER_FUNDING_ORIGIN: "other_funding_origin";
};
export declare const GEOMETRY_TYPES: readonly ["Point", "LineString", "Polygon"];
export type GeometryType = (typeof GEOMETRY_TYPES)[number];
export declare const GeometryType: {
    readonly POINT: "Point";
    readonly LINE_STRING: "LineString";
    readonly POLYGON: "Polygon";
};
/** Rôles de responsabilité sur projet (§13.8, SP-FICH-10..12). */
export declare const ASSIGNABLE_RESPONSIBILITY_ROLES: readonly ["principal", "surveyor"];
export declare const RESPONSIBILITY_ROLES: readonly ["principal", "surveyor", "technical", "financial", "procurement", "gis"];
export type ResponsibilityRole = (typeof RESPONSIBILITY_ROLES)[number];
export declare const ResponsibilityRole: {
    readonly PRINCIPAL: "principal";
    readonly SURVEYOR: "surveyor";
    readonly TECHNICAL: "technical";
    readonly FINANCIAL: "financial";
    readonly PROCUREMENT: "procurement";
    readonly GIS: "gis";
};
//# sourceMappingURL=enums.d.ts.map