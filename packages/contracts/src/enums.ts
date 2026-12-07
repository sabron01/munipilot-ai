/**
 * Énums métier et techniques partagés (§4.3, §7.2, §11, §13, §14.1).
 */

export const USER_ROLES = ["admin", "technical", "finance", "viewer"] as const;
export type UserRole = (typeof USER_ROLES)[number];
export const UserRole = {
  ADMIN: "admin",
  TECHNICAL: "technical",
  FINANCE: "finance",
  VIEWER: "viewer",
} as const satisfies Record<string, UserRole>;

export const OPERATIONAL_STATUSES = [
  "not_started",
  "in_progress",
  "blocked",
  "completed",
  "cancelled",
] as const;
export type OperationalStatus = (typeof OPERATIONAL_STATUSES)[number];
export const OperationalStatus = {
  NOT_STARTED: "not_started",
  IN_PROGRESS: "in_progress",
  BLOCKED: "blocked",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
} as const satisfies Record<string, OperationalStatus>;

export const RESIDUAL_STATUSES = [
  "reserved",
  "available",
  "partially_reallocated",
  "reallocated",
  "exhausted",
] as const;
export type ResidualStatus = (typeof RESIDUAL_STATUSES)[number];
export const ResidualStatus = {
  RESERVED: "reserved",
  AVAILABLE: "available",
  PARTIALLY_REALLOCATED: "partially_reallocated",
  REALLOCATED: "reallocated",
  EXHAUSTED: "exhausted",
} as const satisfies Record<string, ResidualStatus>;

export const RESIDUAL_SOURCE_TYPES = ["adjudication", "final"] as const;
export type ResidualSourceType = (typeof RESIDUAL_SOURCE_TYPES)[number];
export const ResidualSourceType = {
  ADJUDICATION: "adjudication",
  FINAL: "final",
} as const satisfies Record<string, ResidualSourceType>;

export const RESIDUAL_DECISIONS = ["retain", "release"] as const;
export type ResidualDecision = (typeof RESIDUAL_DECISIONS)[number];
export const ResidualDecision = {
  RETAIN: "retain",
  RELEASE: "release",
} as const satisfies Record<string, ResidualDecision>;

export const INVESTMENT_FAMILIES = [
  "infrastructure",
  "embellishment",
  "material",
] as const;
export type InvestmentFamily = (typeof INVESTMENT_FAMILIES)[number];
export const InvestmentFamily = {
  INFRASTRUCTURE: "infrastructure",
  EMBELLISHMENT: "embellishment",
  MATERIAL: "material",
} as const satisfies Record<string, InvestmentFamily>;

export const INVESTMENT_CATEGORIES = [
  "roads",
  "public_lighting",
  "sanitation",
  "drinking_water",
] as const;
export type InvestmentCategory = (typeof INVESTMENT_CATEGORIES)[number];
export const InvestmentCategory = {
  ROADS: "roads",
  PUBLIC_LIGHTING: "public_lighting",
  SANITATION: "sanitation",
  DRINKING_WATER: "drinking_water",
} as const satisfies Record<string, InvestmentCategory>;

export const PROCEDURE_TYPES = ["market", "consultation"] as const;
export type ProcedureType = (typeof PROCEDURE_TYPES)[number];
export const ProcedureType = {
  MARKET: "market",
  CONSULTATION: "consultation",
} as const satisfies Record<string, ProcedureType>;

export const OTHER_FUNDING_ORIGINS = [
  "unknown",
  "transferred_fund",
  "other_non_transferred",
] as const;
export type OtherFundingOrigin = (typeof OTHER_FUNDING_ORIGINS)[number];
export const OtherFundingOrigin = {
  UNKNOWN: "unknown",
  TRANSFERRED_FUND: "transferred_fund",
  OTHER_NON_TRANSFERRED: "other_non_transferred",
} as const satisfies Record<string, OtherFundingOrigin>;

export const DOCUMENT_SECTIONS = ["technical", "finance"] as const;
export type DocumentSection = (typeof DOCUMENT_SECTIONS)[number];
export const DocumentSection = {
  TECHNICAL: "technical",
  FINANCE: "finance",
} as const satisfies Record<string, DocumentSection>;

/** Les 11 rubriques de paramétrage (§14.1). */
export const SETTING_GROUPS = [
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
] as const;
export type SettingGroup = (typeof SETTING_GROUPS)[number];
export const SettingGroup = {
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
} as const satisfies Record<string, SettingGroup>;

export const GEOMETRY_TYPES = ["Point", "LineString", "Polygon"] as const;
export type GeometryType = (typeof GEOMETRY_TYPES)[number];
export const GeometryType = {
  POINT: "Point",
  LINE_STRING: "LineString",
  POLYGON: "Polygon",
} as const satisfies Record<string, GeometryType>;

/** Rôles de responsabilité sur projet (§13.8, SP-FICH-10..12). */
export const ASSIGNABLE_RESPONSIBILITY_ROLES = [
  "principal",
  "surveyor",
] as const;
export const RESPONSIBILITY_ROLES = [
  "principal",
  "surveyor",
  "technical",
  "financial",
  "procurement",
  "gis",
] as const;
export type ResponsibilityRole = (typeof RESPONSIBILITY_ROLES)[number];
export const ResponsibilityRole = {
  PRINCIPAL: "principal",
  SURVEYOR: "surveyor",
  TECHNICAL: "technical",
  FINANCIAL: "financial",
  PROCUREMENT: "procurement",
  GIS: "gis",
} as const satisfies Record<string, ResponsibilityRole>;
