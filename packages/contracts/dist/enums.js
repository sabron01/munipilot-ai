"use strict";
/**
 * Énums métier et techniques partagés (§4.3, §7.2, §11, §13, §14.1).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponsibilityRole = exports.RESPONSIBILITY_ROLES = exports.ASSIGNABLE_RESPONSIBILITY_ROLES = exports.GeometryType = exports.GEOMETRY_TYPES = exports.SettingGroup = exports.SETTING_GROUPS = exports.DocumentSection = exports.DOCUMENT_SECTIONS = exports.OtherFundingOrigin = exports.OTHER_FUNDING_ORIGINS = exports.ProcedureType = exports.PROCEDURE_TYPES = exports.InvestmentCategory = exports.INVESTMENT_CATEGORIES = exports.InvestmentFamily = exports.INVESTMENT_FAMILIES = exports.ResidualDecision = exports.RESIDUAL_DECISIONS = exports.ResidualSourceType = exports.RESIDUAL_SOURCE_TYPES = exports.ResidualStatus = exports.RESIDUAL_STATUSES = exports.OperationalStatus = exports.OPERATIONAL_STATUSES = exports.UserRole = exports.USER_ROLES = void 0;
exports.USER_ROLES = ["admin", "technical", "finance", "viewer"];
exports.UserRole = {
    ADMIN: "admin",
    TECHNICAL: "technical",
    FINANCE: "finance",
    VIEWER: "viewer",
};
exports.OPERATIONAL_STATUSES = [
    "not_started",
    "in_progress",
    "blocked",
    "completed",
    "cancelled",
];
exports.OperationalStatus = {
    NOT_STARTED: "not_started",
    IN_PROGRESS: "in_progress",
    BLOCKED: "blocked",
    COMPLETED: "completed",
    CANCELLED: "cancelled",
};
exports.RESIDUAL_STATUSES = [
    "reserved",
    "available",
    "partially_reallocated",
    "reallocated",
    "exhausted",
];
exports.ResidualStatus = {
    RESERVED: "reserved",
    AVAILABLE: "available",
    PARTIALLY_REALLOCATED: "partially_reallocated",
    REALLOCATED: "reallocated",
    EXHAUSTED: "exhausted",
};
exports.RESIDUAL_SOURCE_TYPES = ["adjudication", "final"];
exports.ResidualSourceType = {
    ADJUDICATION: "adjudication",
    FINAL: "final",
};
exports.RESIDUAL_DECISIONS = ["retain", "release"];
exports.ResidualDecision = {
    RETAIN: "retain",
    RELEASE: "release",
};
exports.INVESTMENT_FAMILIES = [
    "infrastructure",
    "embellishment",
    "material",
];
exports.InvestmentFamily = {
    INFRASTRUCTURE: "infrastructure",
    EMBELLISHMENT: "embellishment",
    MATERIAL: "material",
};
exports.INVESTMENT_CATEGORIES = [
    "roads",
    "public_lighting",
    "sanitation",
    "drinking_water",
];
exports.InvestmentCategory = {
    ROADS: "roads",
    PUBLIC_LIGHTING: "public_lighting",
    SANITATION: "sanitation",
    DRINKING_WATER: "drinking_water",
};
exports.PROCEDURE_TYPES = ["market", "consultation"];
exports.ProcedureType = {
    MARKET: "market",
    CONSULTATION: "consultation",
};
exports.OTHER_FUNDING_ORIGINS = [
    "unknown",
    "transferred_fund",
    "other_non_transferred",
];
exports.OtherFundingOrigin = {
    UNKNOWN: "unknown",
    TRANSFERRED_FUND: "transferred_fund",
    OTHER_NON_TRANSFERRED: "other_non_transferred",
};
exports.DOCUMENT_SECTIONS = ["technical", "finance"];
exports.DocumentSection = {
    TECHNICAL: "technical",
    FINANCE: "finance",
};
/** Les 11 rubriques de paramétrage (§14.1). */
exports.SETTING_GROUPS = [
    "project_category",
    "project_subcategory",
    "investment_family",
    "investment_category",
    "procedure_type",
    "technical_stage",
    "operational_status",
    "document_type_technical",
    "document_type_finance",
    "gis_symbol",
    "other_funding_origin",
];
exports.SettingGroup = {
    PROJECT_CATEGORY: "project_category",
    PROJECT_SUBCATEGORY: "project_subcategory",
    INVESTMENT_FAMILY: "investment_family",
    INVESTMENT_CATEGORY: "investment_category",
    PROCEDURE_TYPE: "procedure_type",
    TECHNICAL_STAGE: "technical_stage",
    OPERATIONAL_STATUS: "operational_status",
    DOCUMENT_TYPE_TECHNICAL: "document_type_technical",
    DOCUMENT_TYPE_FINANCE: "document_type_finance",
    GIS_SYMBOL: "gis_symbol",
    OTHER_FUNDING_ORIGIN: "other_funding_origin",
};
exports.GEOMETRY_TYPES = ["Point", "LineString", "Polygon"];
exports.GeometryType = {
    POINT: "Point",
    LINE_STRING: "LineString",
    POLYGON: "Polygon",
};
/** Rôles de responsabilité sur projet (§13.8, SP-FICH-10..12). */
exports.ASSIGNABLE_RESPONSIBILITY_ROLES = [
    "principal",
    "surveyor",
];
exports.RESPONSIBILITY_ROLES = [
    "principal",
    "surveyor",
    "technical",
    "financial",
    "procurement",
    "gis",
];
exports.ResponsibilityRole = {
    PRINCIPAL: "principal",
    SURVEYOR: "surveyor",
    TECHNICAL: "technical",
    FINANCIAL: "financial",
    PROCUREMENT: "procurement",
    GIS: "gis",
};
//# sourceMappingURL=enums.js.map