import type { I18nDictionary } from "../types";

export const frDictionary: I18nDictionary = {
  nav: {
    dashboard: "Tableau de bord",
    projects: "Projets",
    documents: "Documents",
    map: "Cartographie",
    residuals: "Reliquats et réaffectations",
    meeting: "Mode réunion",
    reports: "Rapports",
    settings: "Paramétrage",
    users: "Comptes utilisateurs",
    audit: "Journal d'audit",
    logout: "Déconnexion",
  },
  roles: {
    admin: "Administrateur",
    technical: "Service technique",
    finance: "Service financier",
    viewer: "Consultation seule",
  },
  operationalStatus: {
    not_started: "Non démarré",
    in_progress: "En cours",
    blocked: "Bloqué",
    completed: "Achevé",
    cancelled: "Annulé",
  },
  errors: {
    AUTH_INVALID_CREDENTIALS: "Identifiant ou mot de passe incorrect.",
    AUTH_SESSION_EXPIRED: "Votre session a expiré. Veuillez vous reconnecter.",
    AUTH_ACCOUNT_DISABLED: "Ce compte utilisateur est désactivé.",
    AUTH_RATE_LIMITED:
      "Trop de tentatives de connexion. Veuillez patienter avant de réessayer.",
    FORBIDDEN_ROLE: "Votre profil n'autorise pas cette opération.",
    FORBIDDEN_SECTION: "Cette rubrique n'est pas accessible à votre profil.",
    FORBIDDEN_FIELD:
      "Un ou plusieurs champs dépassent le périmètre de votre profil.",

    PROJECT_NOT_FOUND: "Le projet demandé est introuvable.",
    PROJECT_TITLE_REQUIRED: "L'intitulé du projet est obligatoire.",
    PROJECT_BUDGET_CHAPTER_REQUIRED: "Le chapitre budgétaire est obligatoire.",
    PROJECT_BUDGET_CHAPTER_INVALID:
      "Le chapitre budgétaire sélectionné est inactif ou non reconnu.",
    PROJECT_BUDGET_PARAGRAPH_MISMATCH:
      "Le paragraphe budgétaire ne correspond pas au chapitre choisi.",
    PROJECT_FAMILY_REQUIRED: "La famille d'investissement est obligatoire.",
    PROJECT_FAMILY_INVALID:
      "La famille d'investissement sélectionnée est inactive ou inconnue.",
    PROJECT_CATEGORY_REQUIRED:
      "La catégorie d'investissement est obligatoire pour l'infrastructure.",
    PROJECT_CATEGORY_NOT_ALLOWED:
      "La catégorie d'investissement n'est pas autorisée hors infrastructure.",
    PROJECT_INITIAL_COST_INVALID:
      "Le montant initial doit être un nombre supérieur ou égal à zéro.",
    PROJECT_PRINCIPAL_REQUIRED:
      "Un responsable principal actif est obligatoire.",
    PROJECT_CODE_CONFLICT:
      "Conflit lors de la génération du code projet. Veuillez réessayer.",
    PROJECT_HAS_DEPENDENCIES:
      "La suppression est impossible car un reliquat ou une réaffectation référence ce projet.",

    FOLLOWUP_DATE_REQUIRED: "La date de suivi est obligatoire.",
    FOLLOWUP_ATTACHMENT_LIMIT:
      "Un envoi de suivi ne peut pas dépasser dix pièces jointes.",
    FILE_TOO_LARGE: "La pièce jointe dépasse la taille maximale de 20 Mo.",
    FILE_TYPE_NOT_ALLOWED: "Le format de cette pièce n'est pas autorisé.",
    FILE_CONTENT_MISMATCH:
      "Le contenu du fichier ne correspond pas au format annoncé.",

    PAYMENT_AMOUNT_INVALID:
      "Le montant du paiement doit être strictement positif.",
    PAYMENT_DATE_REQUIRED: "La date de paiement est obligatoire.",
    PAYMENT_NOT_FOUND: "Le paiement demandé est introuvable pour ce projet.",

    CLOSEOUT_NOT_CONSULTATION:
      "La clôture simplifiée est réservée aux projets de type consultation.",
    CLOSEOUT_DATE_REQUIRED: "La date de clôture est obligatoire.",
    CLOSEOUT_BEFORE_PAYMENT:
      "La date de clôture ne peut pas être antérieure au dernier paiement.",
    CLOSEOUT_PAYMENT_DATE_REQUIRED:
      "Aucune date de paiement disponible pour clôturer ce projet.",

    RESIDUAL_INITIAL_NOT_POSITIVE:
      "Le montant initial doit être strictement positif.",
    RESIDUAL_AWARDED_EXCEEDS_INITIAL:
      "Le montant adjugé ne peut pas dépasser le montant initial.",
    RESIDUAL_COMPLEMENT_EXCEEDS:
      "Le complément utilisé ne peut pas dépasser le reliquat disponible.",
    RESIDUAL_COMPLEMENT_NEGATIVE:
      "Le complément utilisé ne peut pas être négatif.",
    RESIDUAL_ORIGIN_LOCKED:
      "Ce reliquat est déjà réaffecté et son origine ne peut plus être modifiée.",
    RESIDUAL_PV_REQUIRED:
      "Les références du procès-verbal sont obligatoires pour une libération immédiate.",
    RESIDUAL_SOURCE_NOT_AVAILABLE:
      "Cette source de reliquat n'est pas disponible.",
    RESIDUAL_AVAILABLE_EXCEEDED:
      "Le montant demandé dépasse le disponible de la source.",
    RESIDUAL_SELF_BENEFICIARY:
      "Un projet ne peut pas bénéficier de son propre reliquat.",
    RESIDUAL_FUNDER_CONSENT_REQUIRED:
      "Le consentement complet du bailleur est obligatoire pour un fonds transféré.",
    BATCH_PV_REQUIRED:
      "La référence et la date du procès-verbal du lot sont obligatoires.",
    BATCH_ALLOCATION_REQUIRED:
      "Le lot doit comporter au moins une ligne d'affectation.",
    BATCH_ALLOCATION_INVALID:
      "Une ligne d'affectation est incomplète ou porte un montant non positif.",
    BATCH_NOT_FOUND: "Le lot de réaffectation demandé est introuvable.",

    DOCUMENT_TYPE_DUPLICATE:
      "Une pièce de ce type documentaire existe déjà pour ce projet.",
    DOCUMENT_TYPE_INVALID:
      "Le type documentaire est absent ou inactif dans le référentiel.",
    DOCUMENT_NOT_FOUND: "La pièce demandée est introuvable.",
    DOCUMENT_FILE_MISSING: "Le fichier associé est absent du stockage.",

    GEOMETRY_LABEL_REQUIRED:
      "Le libellé de l'objet cartographique est obligatoire et limité à 200 caractères.",
    GEOMETRY_INVALID:
      "La géométrie fournie est invalide ou incohérente avec son type.",

    SETTING_CODE_CONFLICT:
      "Ce code existe déjà dans cette rubrique de paramétrage.",
    SETTING_SYSTEM_PROTECTED: "Une valeur système ne peut pas être désactivée.",
    SETTING_PARENT_REQUIRED:
      "Un chapitre budgétaire parent actif est obligatoire.",
    SETTING_CHILD_ACTIVE:
      "Ce chapitre possède encore des paragraphes actifs et ne peut pas être désactivé.",
    SETTING_GROUP_INVALID: "La rubrique de paramétrage est inconnue.",
    USER_PASSWORD_TOO_SHORT:
      "Le mot de passe doit contenir au moins douze caractères.",
    USER_USERNAME_CONFLICT: "Cet identifiant de connexion est déjà utilisé.",
    USER_ROLE_INVALID: "Le profil utilisateur indiqué est inconnu.",

    VALIDATION_FAILED: "Les données transmises ne sont pas conformes.",
    RESOURCE_NOT_FOUND: "La ressource demandée est introuvable.",
    INTERNAL_ERROR:
      "Une erreur interne s'est produite. Veuillez communiquer l'identifiant d'incident.",
    DATABASE_UNAVAILABLE:
      "Le service de base de données est momentanément indisponible.",
  },
  auth: {
    loginTitle: "Connexion",
    username: "Identifiant",
    password: "Mot de passe",
    signIn: "Se connecter",
    signingIn: "Connexion en cours...",
    sessionExpired: "Votre session a expiré. Veuillez vous reconnecter.",
    loggedOut: "Vous avez été déconnecté.",
    invalidCredentials: "Identifiant ou mot de passe incorrect.",
    accountDisabled: "Ce compte utilisateur est désactivé.",
    rateLimited: "Trop de tentatives. Veuillez réessayer ultérieurement.",
    forbidden: "Accès non autorisé.",
  },
};
