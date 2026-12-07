/**
 * Périmètre des champs modifiables de DTO-ProjectUpdate (§11.2, SP-PROJ-25..27).
 * Aucune logique de calcul métier dans ce paquet (§4.3).
 */

export const TECHNICAL_PROJECT_FIELDS = [
  "category",
  "subcategory",
  "investmentFamily",
  "investmentCategory",
  "physicalProgress",
  "operationalStatus",
  "currentStage",
  "programmingDate",
  "startDate",
  "durationMonths",
  "blockedDate",
  "blockageReason",
  "correctiveAction",
  "plannedResumptionDate",
  "lastUpdateDate",
  "provisionalReceptionDate",
  "warrantyMonths",
  "definitiveReceptionDate",
] as const;

export type TechnicalProjectField = (typeof TECHNICAL_PROJECT_FIELDS)[number];

export const FINANCIAL_PROJECT_FIELDS = [
  "initialCost",
  "awardedAmount",
  "adjudicationResidualUsed",
  "updatedCost",
  "selfFunding",
  "loan",
  "exceptionalAid",
  "unassignedAid",
  "assignedAid",
  "otherFunding",
  "otherFundingOrigin",
  "otherFundingProvider",
  "realizedResources",
  "finalPaymentDate",
  "closureDate",
] as const;

export type FinancialProjectField = (typeof FINANCIAL_PROJECT_FIELDS)[number];

export const ADMIN_PROJECT_FIELDS = ["title", "procedureType"] as const;

export type AdminProjectField = (typeof ADMIN_PROJECT_FIELDS)[number];

export type ProjectUpdateField =
  TechnicalProjectField | FinancialProjectField | AdminProjectField;
