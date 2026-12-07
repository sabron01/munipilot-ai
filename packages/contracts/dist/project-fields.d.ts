/**
 * Périmètre des champs modifiables de DTO-ProjectUpdate (§11.2, SP-PROJ-25..27).
 * Aucune logique de calcul métier dans ce paquet (§4.3).
 */
export declare const TECHNICAL_PROJECT_FIELDS: readonly ["category", "subcategory", "investmentFamily", "investmentCategory", "physicalProgress", "operationalStatus", "currentStage", "programmingDate", "startDate", "durationMonths", "blockedDate", "blockageReason", "correctiveAction", "plannedResumptionDate", "lastUpdateDate", "provisionalReceptionDate", "warrantyMonths", "definitiveReceptionDate"];
export type TechnicalProjectField = (typeof TECHNICAL_PROJECT_FIELDS)[number];
export declare const FINANCIAL_PROJECT_FIELDS: readonly ["initialCost", "awardedAmount", "adjudicationResidualUsed", "updatedCost", "selfFunding", "loan", "exceptionalAid", "unassignedAid", "assignedAid", "otherFunding", "otherFundingOrigin", "otherFundingProvider", "realizedResources", "finalPaymentDate", "closureDate"];
export type FinancialProjectField = (typeof FINANCIAL_PROJECT_FIELDS)[number];
export declare const ADMIN_PROJECT_FIELDS: readonly ["title", "procedureType"];
export type AdminProjectField = (typeof ADMIN_PROJECT_FIELDS)[number];
export type ProjectUpdateField = TechnicalProjectField | FinancialProjectField | AdminProjectField;
//# sourceMappingURL=project-fields.d.ts.map