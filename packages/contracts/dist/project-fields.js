"use strict";
/**
 * Périmètre des champs modifiables de DTO-ProjectUpdate (§11.2, SP-PROJ-25..27).
 * Aucune logique de calcul métier dans ce paquet (§4.3).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADMIN_PROJECT_FIELDS = exports.FINANCIAL_PROJECT_FIELDS = exports.TECHNICAL_PROJECT_FIELDS = void 0;
exports.TECHNICAL_PROJECT_FIELDS = [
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
];
exports.FINANCIAL_PROJECT_FIELDS = [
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
];
exports.ADMIN_PROJECT_FIELDS = ["title", "procedureType"];
//# sourceMappingURL=project-fields.js.map