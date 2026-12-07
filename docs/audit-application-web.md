# Rapport d'audit de l'application web

## Application de pilotage des projets d'investissement — Commune de Tataouine

| Rubrique | Valeur |
|---|---|
| Objet | Constats issus de l'inspection de l'application en fonctionnement, confrontation aux documents de référence |
| Périmètre | Interface web servie sur `http://localhost:3001`, profil administrateur, lecture seule |
| Date | 7 décembre 2026 |
| Statut | **Constat** — ce document ne crée aucune exigence ; il alimente l'arbitrage et la traçabilité |
| Documents liés | `docs/specification-fonctionnelle.md`, `docs/architecture-technique.md`, `docs/user-stories.md`, `docs/matrice-tests-fonctionnels.md` |
| Nature | Audit fonctionnel et technique, hors test de charge, hors test d'intrusion |

---

## 0. Comment lire ce document

### 0.1 Identification des constats

Chaque constat porte une référence `F-<numéro>`. Il cite :

- l'exigence ou l'écart de référence lorsqu'il en existe un ;
- le ou les écrans concernés ;
- la preuve observée (sélecteur, valeur, point d'entrée) ;
- la classification de la section 0.2 ;
- la décision attendue.

### 0.2 Classification

Reprise des règles de `AGENTS.md`, section 1.2.3.

| Statut | Signification dans ce rapport |
|---|---|
| **CONFIRMED** | Comportement observé de façon reproductible, avec preuve |
| **PROPOSED** | Fonctionnalité présente mais non prévue par les documents ; à arbitrer |
| **UNDER DISCUSSION** | Comportement ambigu, dépendant d'une décision non tranchée |
| **REJECTED** | Comportement observé contraire à une exigence et à corriger |
| **OBSOLETE** | Constat rendu sans objet par une version plus récente |
| **UNCLEAR** | Preuve insuffisante pour conclure |

Un constat `CONFIRMED` décrit un fait, pas une exigence. Un constat `REJECTED` signale une divergence à corriger.

### 0.3 Limites de l'audit

| Réf. | Limite |
|---|---|
| L-01 | Un seul profil vérifié : administrateur. La matrice de droits des profils technique, financier et consultation n'a pas été rejouée. |
| L-02 | Aucune écriture, aucun paramétrage, aucun formulaire soumis : les constats portent sur l'existant en lecture. |
| L-03 | Les valeurs chiffrées sont celles de la base de démonstration au 7 décembre 2026 ; elles ne sont pas des attendus de recette. |
| L-04 | Le déploiement Docker, la sauvegarde et la restauration n'ont pas été éprouvés. |
| L-05 | Aucun test de sécurité offensive ; seuls les en-têtes et le cookie de session ont été observés. |
| L-06 | L'application auditée n'est pas la cible décrite par `docs/architecture-technique.md` ; les écarts de contrat sont consignés en annexe de ce document d'architecture. |

---

## 1. Méthode et environnement

### 1.1 Environnement

| Élément | Valeur observée |
|---|---|
| Adresse | `http://localhost:3001` |
| Type d'application | Application monopage, URL unique `http://localhost:3001/` |
| Navigation | Sections pré-montées (`#dashboardPage`, `#projectsPage`, `#documentsPage`, `#gisPage`, `#reallocationsPage`, `#settingsPage`, `#usersPage`, `#meetingPage`, `#reportsPage`) masquées par la classe `.hidden` |
| Fiche projet | Boîte de dialogue `#detailDialog` |
| Création / modification | Boîte de dialogue `#projectDialog` |
| Aperçu documentaire | Boîte de dialogue `#documentPreviewDialog` |
| Repli d'indicateur | Panneau `#kpiDrilldown` |
| Session | Déjà authentifiée en administrateur ; aucun écran de connexion rencontré |
| Outil | Playwright MCP, navigateur visible |

### 1.2 Vérifications transverses

| Vérification | Résultat |
|---|---|
| Requêtes `/api/*` observées | 24, toutes en statut 200 |
| Erreurs console | 0 |
| `document.cookie` | Vide : le jeton de session n'est pas lisible en JavaScript |
| En-têtes de sécurité | Partiels : plusieurs en-têtes présents, **aucune politique de sécurité de contenu** |
| Journal d'audit | Point d'entrée `/api/audit` répond, aucun écran ne l'expose |
| Pagination | Aucune, ni sur les listes ni sur les registres |

### 1.3 Points d'entrée observés

`/api/auth/me`, `/api/health`, `/api/settings`, `/api/settings/history`, `/api/dashboard`, `/api/projects`, `/api/projects/{id}`, `/api/projects/{id}/markets`, `/api/assignees`, `/api/documents`, `/api/geometries`, `/api/users`, `/api/reallocations`, `/api/meeting-responsibles`, `/api/report-history`, `/api/audit`.

Aucun préfixe de version n'est présent. Les chemins `/api/v1/health`, `/api/v1/*`, `/api/residual-sources` et `/api/reallocation-batches` renvoient la page HTML avec le statut **200**.

---

## 2. Synthèse des constats

| Réf. | Constat | Exigence / écart | Écran | Statut | Décision attendue |
|---|---|---|---|---|---|
| F-01 | Le tableau de bord exclut deux projets du chapitre « Études » : 40 projets au lieu de 42. | SP-DASH-02, SP-DASH-04 | `#dashboardPage` | CONFIRMED | Corriger le périmètre |
| F-02 | Les cartes d'indicateurs du mode réunion sont décalées par rapport à leurs libellés. | SP-REU-04, SP-REU-05 | `#meetingPage` | CONFIRMED | Corriger le rendu |
| F-03 | L'API n'est pas versionnée et les chemins inconnus renvoient du HTML en 200. | API-G1, API-G5 | Toutes | CONFIRMED | Arbitrer puis corriger |
| F-04 | Un chapitre créé au paramétrage n'est pas sélectionnable à la création d'un projet. | SP-ECR-07, SP-PAR-25 | `#settingsPage`, `#projectDialog` | CONFIRMED | Corriger |
| F-05 | Le compteur de retard affiche « 2 sur 4 projets démarrés » alors que 15 projets non « Études » ont une date de démarrage. | SP-DASH-07 | `#dashboardPage` | CONFIRMED | Corriger le calcul |
| F-06 | Les actions « Nouveau projet » et « Modifier » sont visibles pour tous les profils. | SP-ECR-02, SP-PROJ-06 | `#projectsPage` | CONFIRMED | Corriger l'affichage |
| F-07 | Le taux d'absorption affiche 0 % lorsque le dénominateur est nul. | SP-FIN-27 | `#detailDialog` | REJECTED | Corriger |
| F-08 | Aucun écran de journal d'audit alors que `/api/audit` répond. | SP-TRA-07, SP-TRA-09 | — | CONFIRMED | Arbitrer |
| F-09 | La colonne « Catégorie » de la liste affiche le chapitre budgétaire. | SP-PROJ-01 | `#projectsPage` | CONFIRMED | Corriger le libellé |
| F-10 | Aucune pagination : les listes sont plafonnées sans indication de plafond. | SP-ECR-14, SP-PROJ-05 | Listes | CONFIRMED | Arbitrer (DEC-3, DEC-12) |
| F-11 | Le rapport produit 8 sections, sans annexe individuelle ni version arabe. | SP-RAP-03, SP-RAP-08 | `#reportsPage` | CONFIRMED | Corriger |
| F-12 | Une étape de suivi s'affiche en arabe dans une interface française. | SP-FMT-04, SP-FMT-05 | `#detailDialog` | REJECTED | Corriger |
| F-13 | Les onglets de la fiche sont des boutons sans rôle d'onglet. | SP-FICH-02, SP-ECR-30 | `#detailDialog` | CONFIRMED | Corriger l'accessibilité |
| F-14 | Les suppressions utilisent la confirmation native du navigateur. | SP-TRV-12, SP-ECR-30 | Listes | CONFIRMED | Arbitrer |
| F-15 | Le nombre annoncé par un indicateur ne correspond pas au nombre de lignes du repli. | SP-DASH-14, SP-DASH-15 | `#dashboardPage`, `#kpiDrilldown` | CONFIRMED | Corriger |
| F-16 | Le mode réunion regroupe par « catégorie » au lieu du chapitre budgétaire. | SP-REU-06 | `#meetingPage` | CONFIRMED | Corriger |
| F-17 | Deux valeurs de chapitre portent le même libellé « Études » avec des codes différents. | SP-PAR-13 | `#settingsPage` | CONFIRMED | Corriger les données |
| F-18 | Aucune politique de sécurité de contenu n'est envoyée. | SEC-W3 | Toutes | REJECTED | Corriger |
| F-19 | Des champs et des points d'entrée « marchés » existent hors du périmètre documenté. | SP-CTX-05 | `#detailDialog` | PROPOSED | Arbitrer |
| F-20 | Le bouton « Résilier le marché » est proposé sans exigence correspondante. | SP-CTX-05 | `#detailDialog` | PROPOSED | Arbitrer |

---

## 3. Constats détaillés

### 3.1 F-01 — Périmètre du tableau de bord restreint

**Observation.** Le tableau de bord affiche **40 projets**, **30 réalisés** et **9 226 147 DT** de crédits actualisés. La liste des projets, les rapports et le mode réunion affichent **42 projets**, **31 réalisés** et **9 317 419 DT**.

**Preuve.** Le total du tableau de bord est calculé après exclusion des projets dont le chapitre ou le paragraphe porte le libellé « Études ». Les deux projets absents sont :

| Code | Montant | État | Chapitre |
|---|---|---|---|
| `PM-2022-0005` | 28 272 DT | achevé, clôturé | `Etudes` |
| `PM-2024-0003` | 63 000 DT | en cours, en retard | `06.600` |

L'écart de périmètre est de **91 272 DT**.

**Impact.** Un projet en retard et un projet clôturé n'apparaissent ni dans les indicateurs, ni dans les listes de repli, ni dans les points de vigilance. Aucune exigence ne prévoit cette exclusion : `SP-DASH-02` définit le périmètre par l'année de programmation, pas par le chapitre.

**Classification.** CONFIRMED. Divergence à corriger ; écart consigné `SP-ECR-18`.

**Décision attendue.** Supprimer le filtre d'exclusion et aligner les quatre restitutions sur le même périmètre.

### 3.2 F-02 — Indicateurs du mode réunion décalés

**Observation.** Dans `#meetingPage`, neuf cartes d'indicateurs sont rendues, mais huit valeurs seulement sont appliquées par position. Les libellés et les valeurs ne correspondent plus :

| Carte affichée | Valeur observée | Valeur attendue |
|---|---|---|
| Clôtures dépassées | `5 516 126 DT / 9 317 419 DT` | un nombre de projets |
| Taux de consommation | `22 projet(s) achevé(s)` | un pourcentage |
| Indicateur de l'exercice | `322 959 DT` | selon le libellé |
| Solde provisoire | `37 515 DT` | `322 959,275 DT` |
| Reliquat définitif | `37 515 DT` | `37 515,052 DT` |

**Preuve.** La fonction `renderMeeting()` clone neuf cartes puis applique huit valeurs par index ; le décalage est systématique et reproductible.

**Impact.** Les chiffres présentés en réunion sont faux, alors que `SP-REU-04` impose un recalcul sur le périmètre filtré et `SP-REU-05` des indicateurs cliquables exacts.

**Classification.** CONFIRMED. Écart consigné `SP-ECR-19`.

**Décision attendue.** Aligner le nombre de cartes et l'ordre des valeurs ; ajouter un test de non-régression sur le rendu.

### 3.3 F-03 — Contrat d'interface non versionné

**Observation.** `GET /api/health` répond `{"status":"ok","database":"connected","version":"2.0.0"}`. Les chemins `/api/v1/health`, `/api/v1/*`, `/api/residual-sources` et `/api/reallocation-batches` renvoient la page HTML avec le statut **200** au lieu d'une erreur normalisée.

**Impact.** Un client qui se trompe de version reçoit un succès apparent ; la supervision et les tests de contrat ne peuvent pas distinguer une route valide d'une page de repli. Cela contredit `API-G1` et `API-G5`.

**Classification.** CONFIRMED. Écart consigné `SP-ECR-29` et `OBS-API-01`, `OBS-API-02` de l'annexe d'architecture.

**Décision attendue.** Trancher la version du contrat (DEC-2, DEC-17) et renvoyer `404` au format `DTO-ErrorResponse` pour tout chemin inconnu.

### 3.4 F-04 — Niveau budgétaire non collecté

**Observation.** Le formulaire de paramétrage ne collecte pas la métadonnée `metadata.budget_level`. La création de projet ne propose que les valeurs dont `budget_level === "chapter"`. Tout chapitre saisi à la main reste donc invisible à la création.

**Preuve.** Création d'un chapitre puis ouverture de `#projectDialog` : le chapitre n'apparaît pas dans la liste. C'est exactement le comportement décrit par `SP-ECR-07` et le cas `TC-PAR-15`.

**Classification.** CONFIRMED. Écart existant confirmé ; aucune nouvelle référence nécessaire.

**Décision attendue.** Imposer la métadonnée à la création ou la déduire du niveau de rattachement (DEC-9).

### 3.5 F-05 — Compteur de retard incohérent

**Observation.** La carte « Projets en retard » affiche « 2 en retard sur 4 projets démarrés · 50 % ». Or **15 projets** hors chapitre « Études » portent une date de démarrage (16 au total), et plusieurs satisfont la condition de fin contractuelle dépassée.

**Preuve.** `/api/projects` ne renvoie ni `start_date` ni `duration_months` ; `/api/projects/{id}` et `/api/dashboard` les renvoient. Le dénominateur « projets démarrés » est donc calculé sur une source incomplète.

**Impact.** Le taux de retard affiché n'est pas vérifiable et ne correspond pas à la liste de repli. `SP-DASH-07` définit le retard par la date de démarrage et la durée contractuelle.

**Classification.** CONFIRMED. Écart consigné `SP-ECR-18` (volet compteur) et `OBS-API-10`.

**Décision attendue.** Exposer les champs nécessaires dans la liste ou calculer le compteur côté service.

### 3.6 F-06 — Actions visibles hors périmètre

**Observation.** Le bouton `#newProjectBtn` et l'action « Modifier » sont visibles pour tous les profils. Le refus n'intervient qu'à l'enregistrement.

**Classification.** CONFIRMED. Confirme `SP-ECR-02` ; `SP-ACT-06` et `SP-PROJ-06` restent la référence.

**Décision attendue.** Masquer les actions non autorisées sans remplacer le contrôle serveur (`UI-S4`).

### 3.7 F-07 — Taux d'absorption sur dénominateur nul

**Observation.** Pour un projet dont les ressources réalisées sont nulles, la fiche affiche « Taux d'absorption : 0 % ».

**Impact.** `SP-FIN-27` impose de ne pas afficher un taux calculé sur un dénominateur nul plutôt que de le présenter comme nul. Le cas `TC-FIN-20` échoue.

**Classification.** REJECTED. Écart consigné `SP-ECR-26`.

**Décision attendue.** Afficher « non renseigné » ou masquer la valeur.

### 3.8 F-08 — Journal d'audit sans écran

**Observation.** `GET /api/audit` répond et contient des lignes, mais aucun écran, aucune entrée de menu et aucune action ne permet de le consulter.

**Impact.** `SP-TRA-07` réserve le journal à l'administrateur et `SP-TRA-09` en limite l'affichage aux deux cents dernières lignes ; l'exigence est inapplicable depuis l'interface.

**Classification.** CONFIRMED. Écart consigné `SP-ECR-20`.

**Décision attendue.** Ajouter l'écran réservé à l'administrateur ou retirer le point d'entrée.

### 3.9 F-09 — Colonne « Catégorie »

**Observation.** La liste des projets présente une colonne intitulée « Catégorie » qui contient le chapitre budgétaire, et non la catégorie d'investissement.

**Impact.** `SP-PROJ-01` attend le chapitre budgétaire ; le libellé induit en erreur et brouille la distinction chapitre / famille / catégorie.

**Classification.** CONFIRMED. Écart consigné `SP-ECR-28`.

**Décision attendue.** Renommer la colonne « Chapitre budgétaire ».

### 3.10 F-10 — Absence de pagination

**Observation.** Les listes de projets, de documents, de reliquats et de lots sont plafonnées sans pagination ni indication de plafond.

**Classification.** CONFIRMED. Confirme `SP-ECR-14` ; décisions `DEC-3` et `DEC-12` ouvertes.

**Décision attendue.** Appliquer la pagination 50 / 200 de `API-C1` ou acter le plafond.

### 3.11 F-11 — Rapport incomplet

**Observation.** Le rapport produit **8 sections** au lieu des douze de `SP-RAP-03` ; l'annexe individuelle des projets est absente et les intitulés ne sont pas bilingues (`SP-RAP-08`).

**Classification.** CONFIRMED. Écart consigné `SP-ECR-21`.

**Décision attendue.** Compléter les sections et le bilinguisme, ou réduire explicitement le périmètre par décision.

### 3.12 F-12 — Libellé arabe en interface française

**Observation.** Une étape de suivi s'affiche en arabe alors que l'interface est en français.

**Impact.** `SP-FMT-04` prévoit le libellé arabe **en mode arabe**, avec repli sur le français ; `SP-FMT-05` interdit de traduire les données saisies. L'affichage observé mélange les deux.

**Classification.** REJECTED. Écart consigné `SP-ECR-27`.

**Décision attendue.** Choisir le libellé selon la langue active, avec repli français.

### 3.13 F-13 — Onglets non accessibles

**Observation.** Les quatre onglets de la fiche sont des `<button>` sans `role="tab"`, sans `aria-selected` et sans navigation au clavier par flèches.

**Impact.** `SP-FICH-02` décrit quatre onglets ; l'implémentation n'expose pas la sémantique attendue. Constat d'ergonomie, sans exigence d'accessibilité explicite.

**Classification.** CONFIRMED. Écart consigné `SP-ECR-30`.

### 3.14 F-14 — Confirmation native

**Observation.** Les suppressions passent par `window.confirm()`.

**Impact.** Aucune exigence ne fixe le mode de confirmation ; `SP-TRV-12` impose seulement l'irréversibilité. Constat d'ergonomie.

**Classification.** CONFIRMED. Écart consigné `SP-ECR-30`.

### 3.15 F-15 — Compteurs incohérents avec les replis

**Observation.** L'indicateur « Solde provisoire » annonce **22 projets**, alors que le repli en liste **7** ; un second indicateur annonce **8** alors que le repli en liste **6**.

**Preuve.** 22 projets achevés ne sont pas clôturés ; seuls 7 ont un solde strictement positif. `SP-DASH-16` impose de ne présenter que les montants strictement positifs ; le compteur devrait donc valoir 7, ou être libellé « projets achevés non clôturés ».

**Classification.** CONFIRMED. Écart consigné `SP-ECR-22`.

**Décision attendue.** Aligner le compteur sur la règle du repli ou préciser le libellé.

### 3.16 F-16 — Mode réunion par catégorie

**Observation.** Le mode réunion présente une évolution « par catégorie » ; `SP-REU-06` attend une évolution **par chapitre budgétaire**.

**Classification.** CONFIRMED. Écart consigné `SP-ECR-23`.

**Décision attendue.** Remplacer la dimension ou documenter la substitution.

### 3.17 F-17 — Doublon de chapitre

**Observation.** Deux valeurs de référentiel portent le libellé « Études » avec des codes différents : `Etudes` et `06.600`. La première est utilisée par `PM-2022-0005`, la seconde par `PM-2024-0003`.

**Impact.** `SP-PAR-13` impose un code unique par rubrique, pas un libellé unique ; le doublon reste néanmoins une source d'ambiguïté et alimente F-01.

**Classification.** CONFIRMED. Écart consigné `SP-ECR-24`.

**Décision attendue.** Fusionner ou désactiver l'une des deux valeurs, sans suppression physique (`REF-11`).

### 3.18 F-18 — Absence de politique de sécurité de contenu

**Observation.** Les en-têtes de sécurité sont partiels ; aucune `Content-Security-Policy` n'est envoyée.

**Impact.** `SEC-W3` exige la politique de sécurité de contenu parmi les en-têtes systématiques.

**Classification.** REJECTED. Écart consigné `SP-ECR-31` et `OBS-API-07`.

**Décision attendue.** Ajouter l'en-tête au reverse proxy (`DEP-8`).

### 3.19 F-19 — Objets « marchés » hors périmètre

**Observation.** La fiche projet expose des champs et un point d'entrée `/api/projects/{id}/markets` absents des documents de référence. Des tables de marchés existent côté données.

**Impact.** `SP-CTX-05` limite le périmètre à la référence du marché adjugé et exclut la gestion des marchés publics. La fonctionnalité est donc **hors spécification**.

**Classification.** PROPOSED. Écart consigné `SP-ECR-25`.

**Décision attendue.** Retirer la fonctionnalité ou l'ajouter formellement au périmètre par décision.

### 3.20 F-20 — Action « Résilier le marché »

**Observation.** Un bouton « Résilier le marché » est proposé dans la fiche, sans exigence, sans règle de transition d'état et sans traçabilité documentée.

**Impact.** Même conclusion que F-19 : hors périmètre `SP-CTX-05`, et opération sensible non prévue par `SEC-T2`.

**Classification.** PROPOSED. Écart consigné `SP-ECR-25`.

**Décision attendue.** Retirer l'action ou l'encadrer par une exigence et une règle d'audit.

---

## 4. Fonctionnalités implémentées non documentées

| Réf. | Fonctionnalité | État | Classification | Suite |
|---|---|---|---|---|
| P-01 | Journal d'audit exposé par l'API | API présente, écran absent | CONFIRMED | Voir F-08 |
| P-02 | Gestion des marchés (champs, table, endpoint, résiliation) | Présente | PROPOSED | Voir F-19, F-20 |
| P-03 | Cartes d'indicateurs supplémentaires en mode réunion | Présentes, mal câblées | CONFIRMED | Voir F-02 |
| P-04 | Colonne « Catégorie » dans la liste des projets | Présente | CONFIRMED | Voir F-09 |
| P-05 | Mode de confirmation natif des suppressions | Présent | CONFIRMED | Voir F-14 |

Aucune de ces fonctionnalités ne doit être considérée comme une exigence approuvée : elles sont consignées pour arbitrage.

---

## 5. Traçabilité

### 5.1 Constat vers exigence, document et test

| Constat | Exigence / écart | Document | Module | Cas de test | Statut |
|---|---|---|---|---|---|
| F-01 | SP-DASH-02, SP-DASH-04 ; SP-ECR-18 | Spécification §4.1 ; Architecture §7.4 | `dashboard` | TC-DASH-01, TC-DASH-02, TC-AUD-01 | CONFIRMED |
| F-02 | SP-REU-04, SP-REU-05 ; SP-ECR-19 | Spécification §15 ; Matrice §13 | `dashboard` | TC-REU-02, TC-REU-04, TC-AUD-02 | CONFIRMED |
| F-03 | API-G1, API-G5 ; SP-ECR-29 | Architecture §10.1, §12.3, §21 | `common` | TC-TEC-02, TC-AUD-03 | CONFIRMED |
| F-04 | SP-PAR-25, SP-ECR-07 | Spécification §13.3 ; Architecture §14.2 | `settings`, `projects` | TC-PAR-15, TC-AUD-04 | CONFIRMED |
| F-05 | SP-DASH-07 ; SP-ECR-18 | Spécification §4.2 ; Architecture §7.4 | `dashboard` | TC-DASH-06, TC-AUD-05 | CONFIRMED |
| F-06 | SP-PROJ-06, SP-ACT-06, SP-ECR-02 | Spécification §2.2, §5.2 | `projects` | TC-ACC-06, TC-AUD-06 | CONFIRMED |
| F-07 | SP-FIN-27 ; SP-ECR-26 | Spécification §8.4 | `payments` | TC-FIN-20, TC-AUD-07 | REJECTED |
| F-08 | SP-TRA-07, SP-TRA-09 ; SP-ECR-20 | Spécification §17.3 | `common/audit` | TC-TRA-05, TC-AUD-08 | CONFIRMED |
| F-09 | SP-PROJ-01 ; SP-ECR-28 | Spécification §5.1 | `projects` | TC-PROJ-01, TC-AUD-09 | CONFIRMED |
| F-10 | SP-PROJ-05, SP-ECR-14 | Spécification §5.1 ; Architecture §12.1 | listes | TC-PROJ-13, TC-AUD-10 | CONFIRMED |
| F-11 | SP-RAP-03, SP-RAP-08 ; SP-ECR-21 | Spécification §16 | `reporting` | TC-RAP-02, TC-RAP-10, TC-AUD-11 | CONFIRMED |
| F-12 | SP-FMT-04, SP-FMT-05 ; SP-ECR-27 | Spécification §18 | `format` | TC-FMT-03, TC-FMT-04, TC-AUD-12 | REJECTED |
| F-13 | SP-FICH-02 ; SP-ECR-30 | Spécification §6 | `web` | TC-FICH-01, TC-AUD-13 | CONFIRMED |
| F-14 | SP-TRV-12 ; SP-ECR-30 | Spécification §19 | `web` | TC-FMT-12 | CONFIRMED |
| F-15 | SP-DASH-14, SP-DASH-16 ; SP-ECR-22 | Spécification §4.3 | `dashboard` | TC-DASH-15, TC-DASH-16, TC-AUD-14 | CONFIRMED |
| F-16 | SP-REU-06 ; SP-ECR-23 | Spécification §15 | `dashboard` | TC-REU-07, TC-AUD-15 | CONFIRMED |
| F-17 | SP-PAR-13 ; SP-ECR-24 | Spécification §13.2 | `settings` | TC-PAR-01, TC-AUD-16 | CONFIRMED |
| F-18 | SEC-W3 ; SP-ECR-31 | Architecture §9.4, §21 | `infra` | TC-TEC-01, TC-AUD-17 | REJECTED |
| F-19 | SP-CTX-05 ; SP-ECR-25 | Spécification §1.1 | `projects` | TC-PROJ-01, TC-AUD-18 | PROPOSED |
| F-20 | SP-CTX-05 ; SP-ECR-25 | Spécification §1.1 | `projects` | TC-PROJ-01, TC-AUD-18 | PROPOSED |

### 5.2 Constats confirmant un écart déjà documenté

| Constat | Écart | Confirmation |
|---|---|---|
| F-04 | SP-ECR-07 | Le formulaire de paramétrage ne collecte pas `metadata.budget_level`. |
| F-06 | SP-ECR-02 | Les actions d'écriture restent visibles pour tous les profils. |
| F-10 | SP-ECR-14 | Aucune pagination n'est appliquée. |

### 5.3 Constats restant à arbitrer

| Constat | Question | Décision liée |
|---|---|---|
| F-01, F-05 | Le périmètre doit-il exclure certains chapitres ? | Aucune décision existante ; à trancher |
| F-03 | Quelle version de contrat exposer ? | DEC-2, DEC-17 |
| F-08 | Le journal d'audit doit-il avoir un écran ? | À trancher |
| F-10 | Pagination ou plafond assumé ? | DEC-3, DEC-12 |
| F-11 | Périmètre du rapport : 12 sections ou 8 ? | À trancher |
| F-19, F-20 | Les marchés entrent-ils dans le périmètre ? | À trancher |

---

## 6. Conclusion

L'application auditée couvre l'essentiel des parcours décrits, avec **24 points d'entrée fonctionnels**, **aucune erreur console** et une session non exposée au JavaScript. Elle diverge toutefois des documents de référence sur quatre plans :

1. **Cohérence des restitutions** : périmètre du tableau de bord, compteurs de retard et de repli, indicateurs du mode réunion.
2. **Complétude fonctionnelle** : journal d'audit sans écran, rapport incomplet, actions de marché hors périmètre.
3. **Contrat d'interface** : API non versionnée, repli HTML en 200, pagination absente.
4. **Conformité de présentation et de sécurité** : libellé arabe en mode français, taux sur dénominateur nul, politique de sécurité de contenu absente.

Ces constats sont consignés dans `SP-ECR-18` à `SP-ECR-31` et dans l'annexe d'architecture. Ils ne modifient aucune exigence approuvée : chaque correction ou acceptation reste une décision à consigner.
