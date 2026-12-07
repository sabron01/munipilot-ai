# Spécification fonctionnelle

## Application de pilotage des projets d'investissement — Commune de Tataouine

| Rubrique | Valeur |
|---|---|
| Objet | Description formelle du comportement attendu de l'application |
| Périmètre | Gestion du portefeuille des projets d'investissement, de la programmation à la clôture financière, y compris les reliquats et réaffectations |
| Public visé | Maîtrise d'ouvrage, services technique et financier, assistance à maîtrise d'ouvrage, équipe de réalisation, équipe de recette |
| Documents liés | `docs/user-stories.md`, `docs/matrice-tests-fonctionnels.md`, `docs/architecture-technique.md` |
| Statut | Version de référence pour la recette fonctionnelle |
| Date | 1er décembre 2026 |

---

## 0. Comment lire ce document

### 0.1 Conventions d'identification

Chaque exigence porte une référence `SP-<domaine>-<numéro>`. Les domaines sont :

| Code | Domaine |
|---|---|
| CTX | Contexte et périmètre |
| ACT | Acteurs et droits |
| NAV | Navigation |
| DASH | Tableau de bord |
| PROJ | Portefeuille de projets |
| FICH | Fiche projet |
| SUIV | Suivi technique |
| FIN | Financement |
| CLOT | Clôture financière |
| REL | Reliquats et réaffectations |
| DOC | Documents |
| SIG | Cartographie |
| PAR | Paramétrage |
| CPT | Comptes utilisateurs |
| REU | Mode réunion |
| RAP | Rapports |
| TRA | Traçabilité |
| FMT | Bilinguisme et formats |
| TRV | Règles transverses |
| TEC | Exigences de plateforme |
| ECR | Écarts constatés |

### 0.2 Natures d'exigence

| Nature | Signification |
|---|---|
| **Obligation** | Le comportement doit exister tel que décrit |
| **Règle** | Calcul, formule ou enchaînement à respecter |
| **Contrainte** | Refus, blocage ou validation à appliquer |
| **Exception** | Cas particulier qui déroge à la règle générale |
| **Information** | Précision de présentation ou de libellé |

### 0.3 Règle de lecture des écarts

Les comportements qui **divergent de l'intention métier** ne sont pas des exigences. Ils sont regroupés au chapitre `SP-ECR` et étiquetés « écart constaté ». Une exigence ne doit jamais être déduite d'un écart.

---

## 1. SP-CTX — Contexte et périmètre

### 1.1 Finalité

| Réf. | Exigence | Nature |
|---|---|---|
| SP-CTX-01 | L'application constitue l'outil unique de pilotage du portefeuille des projets d'investissement de la Commune de Tataouine. | Obligation |
| SP-CTX-02 | Le périmètre couvre le cycle complet : programmation, exécution technique, exécution financière, réception, clôture, traitement des reliquats et réaffectations. | Obligation |
| SP-CTX-03 | Le périmètre est limité à une seule collectivité. La gestion simultanée de plusieurs communes n'est pas couverte. | Contrainte |
| SP-CTX-04 | L'application ne produit ni écritures comptables, ni mandats, ni ordres de paiement : elle enregistre et restitue des données de pilotage. | Contrainte |
| SP-CTX-05 | L'application ne gère ni marchés publics, ni appels d'offres, ni suivi des fournisseurs au-delà de la référence du marché adjugé. | Contrainte |

### 1.2 Glossaire métier

| Terme | Définition retenue |
|---|---|
| **Projet** | Opération d'investissement identifiée par un code, un intitulé, une année de programmation et un financement. |
| **Chapitre budgétaire** | Premier niveau de la nomenclature budgétaire, obligatoire pour tout projet. |
| **Paragraphe budgétaire** | Second niveau de la nomenclature, rattaché à un chapitre unique et facultatif. |
| **Famille d'investissement** | Classement métier du projet : infrastructure, embellissement, acquisition de matériel de propreté. |
| **Catégorie d'infrastructure** | Subdivision de la seule famille « infrastructure » : routes et pistes, éclairage public, assainissement, eau potable. |
| **Montant initial programmé** | Montant inscrit au budget lors de la programmation du projet. |
| **Montant du marché adjugé** | Montant effectivement attribué à l'entreprise après adjudication. |
| **Reliquat après adjudication** | Écart entre le montant initial programmé et le montant du marché adjugé. |
| **Complément du projet utilisé** | Part du reliquat après adjudication réemployée par le projet d'origine. |
| **Réception provisoire** | Date de réception des travaux avant la période de garantie. |
| **Réception définitive** | Date de réception prononcée à l'issue de la période de garantie. |
| **Solde provisoire** | Coût actualisé diminué des paiements, pour un projet achevé non encore clôturé. |
| **Reliquat définitif** | Ressources réalisées diminuées des paiements, pour un projet achevé et clôturé financièrement. |
| **Réaffectation** | Transfert d'un reliquat disponible vers un autre projet, décidé par le conseil et justifié par un procès-verbal. |
| **Lot de réaffectation** | Ensemble d'affectations approuvées par un même procès-verbal du conseil. |
| **Fonds transféré** | Financement versé par un bailleur extérieur, dont le réemploi exige son consentement. |
| **Autres sources** | Financement complémentaire distinct de l'autofinancement, de l'emprunt et des aides. |

---

## 2. SP-ACT — Acteurs et droits

### 2.1 Profils

| Réf. | Exigence | Nature |
|---|---|---|
| SP-ACT-01 | Quatre profils existent : administrateur, service technique, service financier, consultation seule. | Obligation |
| SP-ACT-02 | Tout accès aux données exige une authentification préalable par identifiant et mot de passe. | Contrainte |
| SP-ACT-03 | La session ouvre une durée de validité de huit heures. Au-delà, toute action exige une nouvelle authentification. | Contrainte |
| SP-ACT-04 | Un compte désactivé ne peut plus s'authentifier, même avec un mot de passe correct. | Contrainte |
| SP-ACT-05 | La déconnexion met fin immédiatement à la session. | Obligation |

### 2.2 Matrice de droits

Légende : ✔ autorisé · — refusé.

| Capacité | Administrateur | Technique | Financier | Consultation |
|---|:---:|:---:|:---:|:---:|
| Consulter le tableau de bord | ✔ | ✔ | ✔ | ✔ |
| Consulter la liste et la fiche des projets | ✔ | ✔ | ✔ | ✔ |
| Créer un projet | ✔ | — | — | — |
| Supprimer un projet | ✔ | — | — | — |
| Modifier l'intitulé | ✔ | — | — | — |
| Modifier le type de procédure | ✔ | — | — | — |
| Modifier les données techniques | ✔ | ✔ | — | — |
| Modifier les données financières | ✔ | — | ✔ | — |
| Affecter le responsable principal et le surveillant | ✔ | — | — | — |
| Enregistrer un suivi technique | ✔ | ✔ | — | — |
| Joindre un PV ou des photos à un suivi | ✔ | ✔ | — | — |
| Consulter les pièces d'un suivi | ✔ | ✔ | — | ✔ |
| Ajouter un paiement | ✔ | — | ✔ | — |
| Supprimer un paiement | ✔ | — | ✔ | — |
| Joindre un justificatif à un paiement | ✔ | — | ✔ | — |
| Consulter les justificatifs de paiement | ✔ | — | ✔ | ✔ |
| Déposer une pièce technique | ✔ | ✔ | — | — |
| Déposer une pièce financière | ✔ | — | ✔ | — |
| Consulter les pièces techniques | ✔ | ✔ | — | ✔ |
| Consulter les pièces financières | ✔ | — | ✔ | ✔ |
| Clôturer financièrement une consultation | ✔ | — | ✔ | — |
| Consulter le registre des reliquats | ✔ | ✔ | ✔ | ✔ |
| Enregistrer un reliquat après adjudication | ✔ | — | ✔ | — |
| Actualiser les reliquats définitifs | ✔ | — | ✔ | — |
| Créer un lot de réaffectation | ✔ | — | ✔ | — |
| Joindre le PV d'un lot | ✔ | — | ✔ | — |
| Télécharger le PV d'un lot | ✔ | ✔ | ✔ | ✔ |
| Dessiner, modifier ou supprimer un objet cartographique | ✔ | ✔ | — | — |
| Paramétrer les référentiels | ✔ | — | — | — |
| Gérer les comptes utilisateurs | ✔ | — | — | — |
| Consulter le journal d'audit global | ✔ | — | — | — |
| Consulter l'historique du paramétrage | ✔ | — | — | — |

| Réf. | Exigence | Nature |
|---|---|---|
| SP-ACT-06 | Les droits sont vérifiés à chaque opération, indépendamment de la visibilité des boutons dans l'interface. | Contrainte |
| SP-ACT-07 | Toute tentative d'opération non autorisée est refusée et n'altère aucune donnée. | Contrainte |
| SP-ACT-08 | Le profil « consultation seule » ne peut enregistrer aucune modification, quel que soit l'écran. | Contrainte |
| SP-ACT-09 | Les entrées de menu « Comptes utilisateurs » et « Paramétrage » ne sont proposées qu'à l'administrateur. | Information |

### 2.3 Onglets de la fiche projet par profil

| Profil | Vue générale | Fiche technique | Fiche financière | Historique |
|---|:---:|:---:|:---:|:---:|
| Administrateur | ✔ | ✔ | ✔ | ✔ |
| Technique | ✔ | ✔ | — | ✔ |
| Financier | ✔ | — | ✔ | ✔ |
| Consultation | ✔ | ✔ | ✔ | ✔ |

---

## 3. SP-NAV — Navigation

| Réf. | Exigence | Nature |
|---|---|---|
| SP-NAV-01 | Les entrées principales sont : tableau de bord, projets, documents, cartographie, reliquats et réaffectations. | Obligation |
| SP-NAV-02 | Le mode réunion est accessible depuis le tableau de bord. | Obligation |
| SP-NAV-03 | Une entrée « Rapports » est présente dans le menu principal. | Obligation |
| SP-NAV-04 | Les entrées « Comptes utilisateurs » et « Paramétrage » ne sont visibles que pour l'administrateur. | Information |
| SP-NAV-05 | Le nom de l'utilisateur connecté et son profil sont affichés en permanence. | Information |
| SP-NAV-06 | Le changement de langue est accessible depuis toutes les pages authentifiées. | Obligation |
| SP-NAV-07 | La déconnexion est accessible depuis toutes les pages authentifiées. | Obligation |

---

## 4. SP-DASH — Tableau de bord

### 4.1 Périmètre du filtre global

| Réf. | Exigence | Nature |
|---|---|---|
| SP-DASH-01 | Un sélecteur « année de programmation » restreint le périmètre analysé ; la valeur par défaut couvre toutes les années. | Obligation |
| SP-DASH-02 | Le filtre global s'applique aux indicateurs, au graphique des sources de financement, au graphique des états opérationnels, à la liste des projets récemment actualisés et à la liste des points de vigilance. | Règle |
| SP-DASH-03 | Le filtre global ne s'applique pas à la répartition annuelle, à l'évolution annuelle par famille d'investissement, ni au graphique des crédits alloués et consommés, qui disposent de filtres propres. | Exception |

### 4.2 Indicateurs

| Réf. | Indicateur | Définition | Nature |
|---|---|---|---|
| SP-DASH-04 | Nombre total de projets | Nombre de projets du périmètre. | Règle |
| SP-DASH-05 | Projets réalisés | Nombre de projets dont l'état opérationnel est « achevé ». | Règle |
| SP-DASH-06 | Taux de réalisation | Projets réalisés divisé par le nombre total de projets du périmètre, exprimé en pourcentage. | Règle |
| SP-DASH-07 | Projets en retard | Projets non achevés et non annulés dont la fin contractuelle est dépassée. La fin contractuelle est la date de démarrage augmentée de la durée contractuelle. | Règle |
| SP-DASH-08 | Projets bloqués | Projets dont l'état opérationnel est « bloqué ». | Règle |
| SP-DASH-09 | Clôtures dépassées | Projets achevés dont le délai de clôture est dépassé. | Règle |
| SP-DASH-10 | Taux de consommation | Crédits consommés divisé par le coût actualisé du périmètre, borné entre 0 et 100 % pour l'affichage. | Règle |
| SP-DASH-11 | Solde provisoire | Somme, sur les projets achevés non clôturés financièrement, du coût actualisé diminué des paiements. | Règle |
| SP-DASH-12 | Reliquat définitif | Somme, sur les projets achevés et clôturés financièrement, des ressources réalisées diminuées des paiements. | Règle |
| SP-DASH-13 | - | Un projet sans date de démarrage ou sans durée contractuelle n'est jamais compté en retard. | Exception |

### 4.3 Zones de repli (indicateurs cliquables)

| Réf. | Exigence | Nature |
|---|---|---|
| SP-DASH-14 | Les indicateurs « en retard », « bloqués », « clôtures dépassées », « solde provisoire » et « reliquat définitif » ouvrent la liste des projets concernés. | Obligation |
| SP-DASH-15 | La liste ouverte affiche, pour chaque projet, le code, l'intitulé et le montant concerné. | Obligation |
| SP-DASH-16 | Pour les soldes et reliquats, seuls les montants strictement positifs sont présentés. | Règle |
| SP-DASH-17 | Chaque ligne de la liste permet d'ouvrir directement la fiche du projet. | Obligation |
| SP-DASH-18 | La liste se referme sans quitter le tableau de bord. | Obligation |

### 4.4 Graphiques

| Réf. | Exigence | Nature |
|---|---|---|
| SP-DASH-19 | Répartition par année : colonnes du nombre de projets et courbe de l'avancement physique moyen. | Obligation |
| SP-DASH-20 | Un clic sur une année de ce graphique applique le filtre global correspondant. | Obligation |
| SP-DASH-21 | Sources de financement : anneau couvrant autofinancement, emprunt, aides exceptionnelles, aides non affectées, aides affectées et autres sources. | Obligation |
| SP-DASH-22 | Un clic sur une part du graphique des sources affiche les projets dont le montant correspondant est strictement positif. | Obligation |
| SP-DASH-23 | États opérationnels : anneau couvrant non démarré, en cours, bloqué, achevé et annulé. | Obligation |
| SP-DASH-24 | Un clic sur un état affiche les projets correspondants. | Obligation |
| SP-DASH-25 | Évolution annuelle des crédits actualisés par famille d'investissement : trois familles, l'infrastructure étant détaillée en quatre catégories. | Obligation |
| SP-DASH-26 | Chaque famille et chaque catégorie dispose d'une carte de synthèse indiquant le montant, la part relative et le nombre de projets. | Obligation |
| SP-DASH-27 | Les courbes annuelles de ce graphique ne sont pas cumulées. | Règle |
| SP-DASH-28 | Un clic sur une famille, une catégorie ou la mention « projets sans classification » ouvre la liste correspondante. | Obligation |
| SP-DASH-29 | Crédits alloués, consommés et taux de consommation par année : colonnes pour les montants et courbe pour le taux. | Obligation |
| SP-DASH-30 | Ce graphique dispose de son propre filtre annuel, indépendant du filtre global. | Exception |
| SP-DASH-31 | Un clic sur une année de ce graphique affiche les projets non clôturés dont le taux de consommation est inférieur ou égal à 25 %. | Règle |

### 4.5 Reclassification des projets hérités

| Réf. | Exigence | Nature |
|---|---|---|
| SP-DASH-32 | Lorsqu'un projet ne porte pas de famille d'investissement, l'application déduit sa famille et sa catégorie du chapitre et du paragraphe budgétaires. | Règle |
| SP-DASH-33 | Les correspondances reconnues sont : éclairage public, eau potable, assainissement, routes et pistes, embellissement, acquisition de matériel de propreté. | Règle |
| SP-DASH-34 | Les projets non classables sont regroupés sous la mention « projets sans classification », avec leur nombre et leurs crédits actualisés. | Information |
| SP-DASH-35 | La déduction n'écrit aucune valeur sur la fiche projet : elle ne vaut que pour les restitutions. | Contrainte |

### 4.6 Listes de synthèse

| Réf. | Exigence | Nature |
|---|---|---|
| SP-DASH-36 | « Projets récemment actualisés » présente les sept derniers projets selon la date de dernier suivi. | Obligation |
| SP-DASH-37 | « Points de vigilance » signale les projets bloqués avec motif, les échéances contractuelles dépassées avec fin prévue et les projets en cours sans suivi enregistré. | Obligation |
| SP-DASH-38 | Quatorze signaux au maximum sont affichés. | Contrainte |

---

## 5. SP-PROJ — Portefeuille de projets

### 5.1 Liste

| Réf. | Exigence | Nature |
|---|---|---|
| SP-PROJ-01 | La liste présente le code, l'intitulé, l'année de programmation, le chapitre budgétaire, le coût actualisé, l'avancement, l'état et les actions. | Obligation |
| SP-PROJ-02 | Une recherche libre porte sur le code, l'intitulé et le chapitre budgétaire. | Obligation |
| SP-PROJ-03 | Trois filtres sont proposés : année de programmation, état opérationnel, chapitre budgétaire. | Obligation |
| SP-PROJ-04 | Les actions proposées sont : consulter, localiser sur la carte, modifier, supprimer. | Obligation |
| SP-PROJ-05 | La liste est plafonnée à mille projets, sans pagination. | Contrainte |

### 5.2 Création

| Réf. | Exigence | Nature |
|---|---|---|
| SP-PROJ-06 | La création est réservée à l'administrateur. | Contrainte |
| SP-PROJ-07 | Champs obligatoires : intitulé, chapitre budgétaire, famille d'investissement, responsable principal. | Contrainte |
| SP-PROJ-08 | Champs facultatifs : paragraphe budgétaire, coût actualisé, étape initiale, observations. | Information |
| SP-PROJ-09 | L'année de programmation vaut l'année courante si elle n'est pas renseignée. | Règle |
| SP-PROJ-10 | Le montant initial programmé doit être positif ou nul ; une valeur négative ou non numérique est refusée. | Contrainte |
| SP-PROJ-11 | Le chapitre doit être une valeur active reconnue comme chapitre budgétaire. | Contrainte |
| SP-PROJ-12 | Le paragraphe, s'il est renseigné, doit être actif, reconnu comme paragraphe et rattaché au chapitre choisi. | Contrainte |
| SP-PROJ-13 | La famille doit être une valeur active du référentiel des familles d'investissement. | Contrainte |
| SP-PROJ-14 | Pour la famille « infrastructure », une catégorie active est obligatoire. | Contrainte |
| SP-PROJ-15 | Pour les familles « embellissement » et « acquisition de matériel de propreté », aucune catégorie détaillée n'est acceptée. | Contrainte |
| SP-PROJ-16 | Le responsable principal doit correspondre à un compte actif ; à défaut, la création est refusée. | Contrainte |
| SP-PROJ-17 | Le code projet est attribué automatiquement au format `PM-AAAA-NNNN`, séquentiel par année, sans doublon possible même en cas de créations simultanées. | Règle |
| SP-PROJ-18 | L'état opérationnel initial vaut « non démarré » à défaut de choix explicite. | Règle |
| SP-PROJ-19 | La création d'un projet est tracée dans l'historique du projet et dans le journal d'audit. | Obligation |

### 5.3 Suppression

| Réf. | Exigence | Nature |
|---|---|---|
| SP-PROJ-20 | La suppression est réservée à l'administrateur. | Contrainte |
| SP-PROJ-21 | La suppression retire le projet, ses suivis, ses paiements, ses responsabilités et son historique de projet. | Règle |
| SP-PROJ-22 | Les pièces numériques rattachées sont retirées du stockage après validation de la suppression. | Règle |
| SP-PROJ-23 | Si un reliquat ou une réaffectation référence le projet, la suppression est refusée. | Contrainte |
| SP-PROJ-24 | La suppression est tracée dans le journal d'audit avec le code et l'intitulé du projet. | Obligation |

### 5.4 Modification

| Réf. | Exigence | Nature |
|---|---|---|
| SP-PROJ-25 | L'intitulé et le type de procédure ne sont modifiables que par l'administrateur. | Contrainte |
| SP-PROJ-26 | Le service technique ne peut modifier que les données techniques ; le service financier, que les données financières. | Contrainte |
| SP-PROJ-27 | Toute tentative de modification d'un champ hors périmètre du profil est refusée et nomme les champs refusés. | Contrainte |
| SP-PROJ-28 | Seules les valeurs réellement modifiées sont historisées, avec l'ancienne et la nouvelle valeur. | Règle |
| SP-PROJ-29 | Un enregistrement sans aucune valeur modifiée reste tracé comme modification sans changement. | Information |

---

## 6. SP-FICH — Fiche projet

| Réf. | Exigence | Nature |
|---|---|---|
| SP-FICH-01 | L'en-tête affiche l'intitulé, le code, l'année de programmation et l'état opérationnel. | Obligation |
| SP-FICH-02 | La fiche comporte quatre onglets : vue générale, fiche technique, fiche financière, historique. | Obligation |
| SP-FICH-03 | L'onglet affiché par défaut est la vue générale. | Information |
| SP-FICH-04 | Les onglets non autorisés pour le profil sont masqués. | Contrainte |
| SP-FICH-05 | La vue générale présente l'identification, la programmation, l'année de réalisation, le chapitre et le paragraphe, les responsables, l'état, l'étape, le résumé technique et financier, le statut de clôture, la fin de garantie, l'échéance de clôture et l'accès à la carte. | Obligation |
| SP-FICH-06 | L'année de réalisation est calculée à partir de l'année de démarrage et de l'année de réception provisoire ; elle n'est pas saisissable. | Règle |
| SP-FICH-07 | La fin de garantie est calculée comme la réception provisoire augmentée de la durée de garantie. | Règle |
| SP-FICH-08 | L'échéance de clôture est calculée comme la réception définitive augmentée de trois mois. | Règle |
| SP-FICH-09 | Le statut de clôture affiché est celui défini au chapitre `SP-CLOT`. | Règle |
| SP-FICH-10 | Les responsables affectables depuis la fiche sont le responsable principal et le surveillant. | Obligation |
| SP-FICH-11 | Chaque affectation est historisée avec l'ancien et le nouveau responsable. | Obligation |
| SP-FICH-12 | Les rôles de responsable technique, financier, des marchés et cartographique existent dans le modèle mais ne sont pas proposés à l'affectation. | Information |
| SP-FICH-13 | Un projet peut recevoir plusieurs objets cartographiques, accessibles depuis la fiche. | Information |

---

## 7. SP-SUIV — Suivi technique

### 7.1 Données techniques de la fiche

| Réf. | Exigence | Nature |
|---|---|---|
| SP-SUIV-01 | La fiche technique porte : chapitre et paragraphe budgétaires, famille et catégorie d'investissement, avancement physique, état opérationnel, étape actuelle. | Obligation |
| SP-SUIV-02 | Elle porte également les dates de programmation, de démarrage, de blocage, de reprise prévue, de réception provisoire et de réception définitive, ainsi que la durée contractuelle et la durée de garantie. | Obligation |
| SP-SUIV-03 | Elle porte le motif de blocage, l'action corrective et le type de procédure. | Obligation |
| SP-SUIV-04 | L'avancement physique est exprimé en pourcentage. | Information |
| SP-SUIV-05 | Le type de procédure détermine la logique de clôture applicable ; il est modifiable par le seul administrateur. | Contrainte |

### 7.2 Enregistrement d'un suivi

| Réf. | Exigence | Nature |
|---|---|---|
| SP-SUIV-06 | L'enregistrement d'un suivi est réservé à l'administrateur et au service technique. | Contrainte |
| SP-SUIV-07 | La date du suivi est obligatoire ; en son absence, l'enregistrement est refusé. | Contrainte |
| SP-SUIV-08 | Un suivi comporte : date, avancement physique, étape, état opérationnel, date et motif de blocage, action corrective, date de reprise prévue, observations. | Obligation |
| SP-SUIV-09 | Un suivi comporte également un champ « crédits consommés » conservé pour mémoire. | Information |
| SP-SUIV-10 | L'enregistrement reporte sur le projet l'avancement physique, l'étape, l'état opérationnel, la date et le motif de blocage, l'action corrective et la date de reprise prévue. | Règle |
| SP-SUIV-11 | Seules les valeurs renseignées sont reportées ; un champ laissé vide ne vide pas la valeur déjà présente sur le projet. | Exception |
| SP-SUIV-12 | La date de dernière mise à jour du projet prend la valeur de la date du suivi. | Règle |
| SP-SUIV-13 | Le suivi et la mise à jour du projet sont enregistrés ensemble : en cas d'échec, aucune des deux opérations n'est conservée. | Contrainte |
| SP-SUIV-14 | L'ajout d'un suivi est tracé dans l'historique du projet avec l'avancement, l'étape et l'état. | Obligation |
| SP-SUIV-15 | L'historique des suivis est affiché du plus récent au plus ancien. | Information |

### 7.3 Pièces jointes d'un suivi

| Réf. | Exigence | Nature |
|---|---|---|
| SP-SUIV-16 | Un envoi peut contenir jusqu'à dix pièces numériques. | Contrainte |
| SP-SUIV-17 | Chaque pièce est limitée à vingt mégaoctets. | Contrainte |
| SP-SUIV-18 | Les formats acceptés sont le PDF, le JPG, le PNG et le WEBP. | Contrainte |
| SP-SUIV-19 | Le contenu de chaque pièce est contrôlé : un fichier dont le contenu ne correspond pas au format annoncé est refusé. | Contrainte |
| SP-SUIV-20 | Les images sont présentées en vignettes ; les PDF sont présentés sous forme de liens. | Information |
| SP-SUIV-21 | Les pièces d'un suivi sont consultables par l'administrateur, le service technique et la consultation seule. | Contrainte |
| SP-SUIV-22 | Aucune suppression individuelle d'une pièce de suivi n'est proposée. | Contrainte |
| SP-SUIV-23 | Si l'enregistrement du suivi réussit mais que l'envoi des pièces échoue, le suivi reste enregistré et un message le signale. | Exception |
| SP-SUIV-24 | En cas de refus d'une pièce pendant l'envoi, les pièces déjà reçues au cours du même envoi sont écartées. | Contrainte |

---

## 8. SP-FIN — Financement

### 8.1 Données financières

| Réf. | Exigence | Nature |
|---|---|---|
| SP-FIN-01 | La fiche financière porte : montant initial programmé, montant du marché adjugé, complément du projet utilisé, coût actualisé. | Obligation |
| SP-FIN-02 | Elle porte le plan de financement : autofinancement, emprunt, aide exceptionnelle, aide non affectée, aide affectée, autres sources. | Obligation |
| SP-FIN-03 | Elle porte l'origine des autres sources, le nom du bailleur ou de l'organisme financeur, les ressources réalisées. | Obligation |
| SP-FIN-04 | Elle porte la date du dernier paiement ou du règlement définitif et la date de clôture effective. | Obligation |
| SP-FIN-05 | La modification des données financières est réservée à l'administrateur et au service financier. | Contrainte |

### 8.2 Origine des autres sources

| Réf. | Exigence | Nature |
|---|---|---|
| SP-FIN-06 | L'origine des autres sources prend l'une des valeurs du référentiel : à qualifier, fonds transféré, autre source non transférée. | Contrainte |
| SP-FIN-07 | La valeur par défaut est « à qualifier ». | Règle |
| SP-FIN-08 | L'origine doit correspondre à une valeur active du référentiel ; toute autre valeur est refusée. | Contrainte |
| SP-FIN-09 | Si les autres sources sont strictement positives et que l'origine est « fonds transféré », le nom du bailleur est obligatoire. | Contrainte |
| SP-FIN-10 | Le nom du bailleur est limité à deux cents caractères. | Contrainte |
| SP-FIN-11 | L'origine et le bailleur conditionnent la réaffectation du reliquat du projet (voir `SP-REL`). | Règle |

### 8.3 Paiements

| Réf. | Exigence | Nature |
|---|---|---|
| SP-FIN-12 | L'ajout d'un paiement est réservé à l'administrateur et au service financier. | Contrainte |
| SP-FIN-13 | Un paiement comporte une date obligatoire et un montant strictement positif obligatoire. | Contrainte |
| SP-FIN-14 | Un paiement comporte une référence, un type de document et une observation facultatives. | Information |
| SP-FIN-15 | Un paiement peut recevoir plusieurs justificatifs numériques. | Obligation |
| SP-FIN-16 | La suppression d'un paiement est réservée à l'administrateur et au service financier ; elle est historisée avec le montant, la date et la référence. | Contrainte |
| SP-FIN-17 | La suppression d'un paiement retire ses justificatifs. | Règle |
| SP-FIN-18 | Un paiement ne peut être supprimé que s'il appartient au projet consulté. | Contrainte |

### 8.4 Calculs financiers

| Réf. | Exigence | Nature |
|---|---|---|
| SP-FIN-19 | Les crédits consommés d'un projet sont la somme de ses paiements détaillés. | Règle |
| SP-FIN-20 | À défaut de tout paiement détaillé, les crédits consommés reprennent le cumul historique importé de l'ancienne gestion. | Exception |
| SP-FIN-21 | Dès qu'un premier paiement détaillé existe, le cumul des paiements remplace le cumul historique ; les deux ne s'additionnent jamais. | Règle |
| SP-FIN-22 | Le taux de consommation est le rapport des crédits consommés au coût actualisé. | Règle |
| SP-FIN-23 | Le taux d'absorption est le rapport des crédits consommés aux ressources réalisées. | Règle |
| SP-FIN-24 | Le solde provisoire est le coût actualisé diminué des crédits consommés, pour un projet achevé non clôturé financièrement. | Règle |
| SP-FIN-25 | Le reliquat définitif est la différence entre les ressources réalisées et les crédits consommés, pour un projet achevé et clôturé financièrement. | Règle |
| SP-FIN-26 | Le solde provisoire et le reliquat définitif valent zéro pour un projet non achevé. | Exception |
| SP-FIN-27 | Un taux calculé sur un dénominateur nul n'est pas affiché plutôt que d'être présenté comme nul. | Exception |

### 8.5 Justificatifs de paiement

| Réf. | Exigence | Nature |
|---|---|---|
| SP-FIN-28 | Les justificatifs acceptent les formats PDF, JPG et PNG, dans la limite de vingt mégaoctets par pièce. | Contrainte |
| SP-FIN-29 | Le contenu de chaque justificatif est contrôlé au regard du format annoncé. | Contrainte |
| SP-FIN-30 | Les justificatifs sont consultables par l'administrateur, le service financier et la consultation seule. | Contrainte |
| SP-FIN-31 | Un justificatif ne peut être rattaché qu'à un paiement du projet consulté. | Contrainte |

### 8.6 Saisie à la création

| Réf. | Exigence | Nature |
|---|---|---|
| SP-FIN-32 | Le formulaire de création ne saisit que le montant initial programmé et, facultativement, le coût actualisé. | Information |
| SP-FIN-33 | Le plan de financement, le montant adjugé et les ressources réalisées sont renseignés après création, depuis la fiche financière. | Règle |

---

## 9. SP-CLOT — Clôture financière

### 9.1 Principes

| Réf. | Exigence | Nature |
|---|---|---|
| SP-CLOT-01 | La logique de clôture dépend du type de procédure : consultation ou marché. | Règle |
| SP-CLOT-02 | Un projet dont le type de procédure n'est pas reconnu affiche « Procédure non renseignée » ou « Type de procédure à vérifier » et n'est jamais considéré comme clôturé. | Exception |
| SP-CLOT-03 | Un projet est considéré financièrement clôturé uniquement lorsque son statut de clôture est « clôturé définitivement ». | Règle |
| SP-CLOT-04 | La durée de garantie par défaut est de douze mois pour un marché et de zéro mois pour une consultation. | Règle |
| SP-CLOT-05 | Une durée de garantie saisie prévaut sur la valeur par défaut ; une valeur négative est ramenée à zéro. | Exception |
| SP-CLOT-06 | La fin de garantie est la réception provisoire augmentée de la durée de garantie ; elle est nulle si la durée est nulle. | Règle |
| SP-CLOT-07 | L'échéance de clôture est la réception définitive augmentée de trois mois. | Règle |

### 9.2 Consultation

| Réf. | Exigence | Nature |
|---|---|---|
| SP-CLOT-08 | Le règlement retenu est la date du dernier paiement détaillé, à défaut la date de règlement définitif enregistrée. | Règle |
| SP-CLOT-09 | Le projet est « clôturé définitivement » lorsque le règlement et la clôture existent et que la clôture est égale ou postérieure au règlement. | Règle |
| SP-CLOT-10 | Si un seul des deux éléments existe, le statut est « clôture financière incomplète ». | Règle |
| SP-CLOT-11 | Si aucun des deux n'existe, le statut est « règlement et clôture à renseigner ». | Règle |

### 9.3 Marché

| Réf. | Exigence | Nature |
|---|---|---|
| SP-CLOT-12 | Sans réception provisoire, le statut est « réception provisoire à renseigner ». | Règle |
| SP-CLOT-13 | Avec réception provisoire mais sans réception définitive, le statut est « en période de garantie » tant que la fin de garantie n'est pas atteinte. | Règle |
| SP-CLOT-14 | Passé la fin de garantie et sans réception définitive, le statut est « réception définitive à enregistrer ». | Règle |
| SP-CLOT-15 | Une réception définitive antérieure à la fin de garantie produit le statut « réception définitive antérieure à la fin de garantie » ; le projet n'est pas clôturé. | Contrainte |
| SP-CLOT-16 | Le projet est « clôturé définitivement » lorsque la clôture et le règlement existent et que la clôture est postérieure ou égale à la réception définitive **et** au règlement. | Règle |
| SP-CLOT-17 | À défaut de clôture, une échéance dépassée produit le statut « délai de clôture dépassé ». | Règle |
| SP-CLOT-18 | Si la clôture ou le règlement existe sans que les conditions de clôture soient réunies, le statut est « clôture incomplète ». | Règle |
| SP-CLOT-19 | En l'absence de tout élément, le statut est « à clôturer ». | Règle |

### 9.4 Clôture simplifiée d'une consultation

| Réf. | Exigence | Nature |
|---|---|---|
| SP-CLOT-20 | La clôture simplifiée est réservée à l'administrateur et au service financier. | Contrainte |
| SP-CLOT-21 | Elle n'est proposée que pour un projet de type consultation ; sur un marché, elle est refusée. | Contrainte |
| SP-CLOT-22 | La date de clôture est obligatoire et doit respecter le format d'une date complète. | Contrainte |
| SP-CLOT-23 | La date du dernier paiement est reprise du paiement détaillé le plus récent ; à défaut, de la date de règlement enregistrée. | Règle |
| SP-CLOT-24 | Si aucune date de paiement n'existe, elle doit être saisie lors de la clôture ; à défaut, l'opération est refusée. | Contrainte |
| SP-CLOT-25 | La date de clôture ne peut pas précéder la date du dernier paiement. | Contrainte |
| SP-CLOT-26 | La clôture enregistre la date de règlement retenue et la date de clôture, et met à jour la date de dernière modification du projet. | Règle |
| SP-CLOT-27 | La clôture simplifiée est tracée dans l'historique du projet et dans le journal d'audit. | Obligation |
| SP-CLOT-28 | La clôture d'un marché s'obtient par la saisie des réceptions et des dates de règlement et de clôture, et non par la clôture simplifiée. | Règle |

### 9.5 Statuts de clôture

| Réf. | Statut affiché | Projet clôturé |
|---|---|---|
| SP-CLOT-29 | Réception provisoire à renseigner | Non |
| SP-CLOT-30 | En période de garantie | Non |
| SP-CLOT-31 | Réception définitive à enregistrer | Non |
| SP-CLOT-32 | Réception définitive antérieure à la fin de garantie | Non |
| SP-CLOT-33 | Clôturé définitivement — consultation | Oui |
| SP-CLOT-34 | Clôturé définitivement — marché | Oui |
| SP-CLOT-35 | Délai de clôture dépassé | Non |
| SP-CLOT-36 | Clôture incomplète | Non |
| SP-CLOT-37 | Clôture financière incomplète — consultation | Non |
| SP-CLOT-38 | Règlement et clôture à renseigner | Non |
| SP-CLOT-39 | À clôturer | Non |
| SP-CLOT-40 | Procédure non renseignée / type de procédure à vérifier | Non |

---

## 10. SP-REL — Reliquats et réaffectations

### 10.1 Objet et principes

| Réf. | Exigence | Nature |
|---|---|---|
| SP-REL-01 | L'application tient un registre des reliquats issus de deux origines : après adjudication et à la clôture financière. | Obligation |
| SP-REL-02 | Un projet possède au plus un reliquat d'adjudication et au plus un reliquat définitif. | Contrainte |
| SP-REL-03 | Le registre conserve, pour chaque reliquat, le projet source, l'origine, le montant source, le montant disponible, le statut et la référence du procès-verbal. | Obligation |
| SP-REL-04 | Le registre est consultable par les quatre profils. | Obligation |
| SP-REL-05 | L'enregistrement d'un reliquat, la création d'un lot, l'envoi d'un procès-verbal et l'actualisation des reliquats définitifs sont réservés à l'administrateur et au service financier. | Contrainte |
| SP-REL-06 | Les indicateurs du registre ne comptabilisent que les montants encore disponibles. | Règle |
| SP-REL-07 | Le registre conserve l'historique des montants déjà réaffectés. | Obligation |

### 10.2 Reliquat après adjudication

| Réf. | Exigence | Nature |
|---|---|---|
| SP-REL-08 | Le reliquat après adjudication est égal au montant initial programmé diminué du montant du marché adjugé. | Règle |
| SP-REL-09 | Le reliquat n'est pas calculé automatiquement à la saisie du montant adjugé : il doit être enregistré dans le registre. | Règle |
| SP-REL-10 | Le montant initial programmé doit être strictement positif ; à défaut, l'enregistrement est refusé. | Contrainte |
| SP-REL-11 | Le montant adjugé ne peut pas dépasser le montant initial programmé. | Contrainte |
| SP-REL-12 | Le complément du projet utilisé est facultatif et vaut zéro par défaut. | Règle |
| SP-REL-13 | Le complément utilisé ne peut pas dépasser le reliquat après adjudication. | Contrainte |
| SP-REL-14 | Le complément utilisé ne peut pas être négatif. | Contrainte |
| SP-REL-15 | Deux décisions sont possibles : conserver le reliquat pour le projet, ou le libérer pour réaffectation immédiate. | Obligation |
| SP-REL-16 | La décision de libération immédiate exige la référence et la date du procès-verbal du conseil. | Contrainte |
| SP-REL-17 | Une décision non reconnue est refusée. | Contrainte |
| SP-REL-18 | L'enregistrement met à jour, sur la fiche projet, le montant du marché adjugé et le complément utilisé. | Règle |
| SP-REL-19 | L'enregistrement est tracé dans l'historique du projet et dans le journal d'audit. | Obligation |
| SP-REL-20 | Si le projet a déjà une réception provisoire, le reliquat est immédiatement disponible, quelle que soit la décision choisie. | Exception |
| SP-REL-21 | Un reliquat déjà utilisé par au moins une affectation ne peut plus voir son origine modifiée ; l'enregistrement est refusé. | Contrainte |

### 10.3 Libération du reliquat réservé

| Réf. | Exigence | Nature |
|---|---|---|
| SP-REL-22 | Un reliquat conservé reste réservé tant que le projet n'a pas de réception provisoire. | Règle |
| SP-REL-23 | Dès qu'une réception provisoire existe, le reliquat réservé devient disponible, à hauteur du reliquat diminué du complément déjà utilisé. | Règle |
| SP-REL-24 | Cette libération est appliquée lors de l'actualisation du registre et porte la mention « réception provisoire » comme motif de libération. | Règle |
| SP-REL-25 | La date de libération est conservée ; une nouvelle actualisation ne la remplace pas. | Règle |
| SP-REL-26 | Un reliquat dont le disponible devient nul après libération passe au statut « épuisé ». | Règle |

### 10.4 Reliquat définitif

| Réf. | Exigence | Nature |
|---|---|---|
| SP-REL-27 | L'actualisation des reliquats définitifs examine les projets achevés et financièrement clôturés. | Règle |
| SP-REL-28 | Elle retient les projets dont les ressources réalisées dépassent les crédits consommés. | Règle |
| SP-REL-29 | Le reliquat définitif créé est égal aux ressources réalisées diminuées des crédits consommés. | Règle |
| SP-REL-30 | Le reliquat définitif est créé directement au statut « disponible », avec le motif « clôture financière ». | Règle |
| SP-REL-31 | L'actualisation est rejouable sans effet de bord : un reliquat déjà existant n'est pas dupliqué. | Exception |
| SP-REL-32 | L'actualisation retourne le nombre de reliquats effectivement créés. | Information |
| SP-REL-33 | L'actualisation ne recalcule pas un reliquat définitif déjà créé lorsque les ressources ou les paiements évoluent ensuite. | Contrainte |

### 10.5 Statuts d'un reliquat

| Réf. | Statut | Signification |
|---|---|---|
| SP-REL-34 | Réservé | Conservé pour le projet d'origine, en attente de réception provisoire. |
| SP-REL-35 | Disponible | Mobilisable pour une réaffectation, en totalité ou en partie. |
| SP-REL-36 | Partiellement réaffecté | Une partie du montant a été affectée à un autre projet. |
| SP-REL-37 | Totalement réaffecté | La totalité du disponible a été affectée par réaffectation. |
| SP-REL-38 | Épuisé | Le disponible est nul sans réaffectation, notamment après libération d'un reliquat déjà consommé par le complément du projet. |

### 10.6 Lot de réaffectation

| Réf. | Exigence | Nature |
|---|---|---|
| SP-REL-39 | Un lot comporte une référence et une date de procès-verbal du conseil, des observations facultatives et une ou plusieurs affectations. | Obligation |
| SP-REL-40 | La référence et la date du procès-verbal sont obligatoires, ainsi qu'au moins une affectation. | Contrainte |
| SP-REL-41 | La date du procès-verbal doit être une date complète. | Contrainte |
| SP-REL-42 | Le lot reçoit automatiquement une référence au format `REA-AAAA-XXXXXXXX`. | Règle |
| SP-REL-43 | Chaque affectation associe un reliquat source, un projet bénéficiaire et un montant strictement positif. | Contrainte |
| SP-REL-44 | Le reliquat source doit exister ; le projet bénéficiaire doit exister. | Contrainte |
| SP-REL-45 | Le reliquat source doit être au statut « disponible » ou « partiellement réaffecté ». | Contrainte |
| SP-REL-46 | La somme des montants affectés à une même source ne peut pas dépasser son disponible. | Contrainte |
| SP-REL-47 | Un projet ne peut pas être bénéficiaire de son propre reliquat. | Contrainte |
| SP-REL-48 | Si la source porte des autres financements strictement positifs qualifiés de fonds transférés, l'affectation exige le nom du bailleur, la référence et la date du consentement. | Contrainte |
| SP-REL-49 | Le consentement du bailleur est vérifié pour chaque ligne d'affectation concernée. | Règle |
| SP-REL-50 | Le montant total du lot est la somme des montants affectés. | Règle |
| SP-REL-51 | À l'enregistrement, chaque source est débitée de la somme qui lui est affectée. | Règle |
| SP-REL-52 | Une source dont le disponible reste positif passe au statut « partiellement réaffecté » ; une source dont le disponible devient nul passe au statut « totalement réaffecté ». | Règle |
| SP-REL-53 | Le lot est enregistré en une seule opération : si une ligne est invalide, aucune affectation n'est conservée. | Contrainte |
| SP-REL-54 | L'opération est tracée dans le journal d'audit avec la référence, le procès-verbal, le montant total et le détail des affectations. | Obligation |

### 10.7 Procès-verbal du lot

| Réf. | Exigence | Nature |
|---|---|---|
| SP-REL-55 | Le procès-verbal du conseil est joint sous forme de pièce numérique au format PDF, JPG ou PNG. | Contrainte |
| SP-REL-56 | La pièce est limitée à vingt mégaoctets et son contenu est contrôlé au regard du format annoncé. | Contrainte |
| SP-REL-57 | Le procès-verbal est téléchargeable par les quatre profils. | Obligation |
| SP-REL-58 | L'enregistrement du lot et le dépôt du procès-verbal constituent deux opérations successives distinctes. | Information |
| SP-REL-59 | Si le dépôt du procès-verbal échoue après création du lot, le lot subsiste sans pièce et un message l'indique. | Exception |
| SP-REL-60 | Un lot déjà enregistré ne peut être ni annulé, ni corrigé, ni supprimé depuis l'application. | Contrainte |
| SP-REL-61 | Un procès-verbal déjà joint ne peut pas être remplacé depuis la liste des lots. | Contrainte |

### 10.8 Restitution et limites du module

| Réf. | Exigence | Nature |
|---|---|---|
| SP-REL-62 | Le registre présente, pour chaque source, le projet, l'origine, le montant source, le montant réservé, le disponible, le statut et la référence du procès-verbal. | Obligation |
| SP-REL-63 | Le registre présente la liste des lots avec leur référence, leur procès-verbal, leur date, leur montant total et la répartition des affectations. | Obligation |
| SP-REL-64 | La réaffectation ne modifie pas automatiquement le plan de financement du projet bénéficiaire. | Contrainte |
| SP-REL-65 | La réaffectation n'est pas reprise dans l'historique de la fiche projet ; elle figure dans le registre et dans le journal d'audit. | Contrainte |
| SP-REL-66 | Le texte d'accompagnement mentionne des projets « nouvellement créés » alors que le bénéficiaire doit préalablement exister. | Information |
| SP-REL-67 | Le registre est plafonné à cent lots affichés. | Contrainte |

---

## 11. SP-DOC — Documents

### 11.1 Pièces d'un projet

| Réf. | Exigence | Nature |
|---|---|---|
| SP-DOC-01 | Les pièces d'un projet se répartissent en deux rubriques : technique et financière. | Obligation |
| SP-DOC-02 | Chaque pièce porte un type issu du référentiel de sa rubrique, un intitulé obligatoire, une référence et une date facultatives. | Obligation |
| SP-DOC-03 | Le type doit être une valeur active du référentiel de la rubrique. | Contrainte |
| SP-DOC-04 | Le fichier accepte les formats PDF, JPG et PNG, dans la limite de vingt mégaoctets. | Contrainte |
| SP-DOC-05 | Le contenu du fichier est contrôlé au regard du format annoncé. | Contrainte |
| SP-DOC-06 | Un projet ne peut porter qu'une seule pièce par type ; un second dépôt du même type est refusé. | Contrainte |
| SP-DOC-07 | Le dépôt d'une pièce technique est réservé à l'administrateur et au service technique. | Contrainte |
| SP-DOC-08 | Le dépôt d'une pièce financière est réservé à l'administrateur et au service financier. | Contrainte |
| SP-DOC-09 | La suppression d'une pièce est réservée à l'administrateur ou au profil responsable de la rubrique concernée. | Contrainte |
| SP-DOC-10 | La suppression d'une pièce est historisée. | Obligation |
| SP-DOC-11 | Pour remplacer une pièce, il faut d'abord la supprimer puis déposer la nouvelle. | Règle |

### 11.2 Bibliothèque documentaire

| Réf. | Exigence | Nature |
|---|---|---|
| SP-DOC-12 | La bibliothèque regroupe les pièces techniques, les pièces financières et les justificatifs de paiement. | Obligation |
| SP-DOC-13 | Les justificatifs de paiement y figurent sous le type « Justificatif de paiement », avec la référence et la date du paiement. | Information |
| SP-DOC-14 | Les filtres proposés sont : année de programmation, chapitre, paragraphe, type de document et recherche par code ou intitulé de projet. | Obligation |
| SP-DOC-15 | L'administrateur et la consultation seule voient toutes les pièces. | Règle |
| SP-DOC-16 | Le service technique ne voit que les pièces techniques ; le service financier, que les pièces financières et les justificatifs. | Contrainte |
| SP-DOC-17 | Chaque pièce propose un aperçu intégré pour les formats PDF, JPG et PNG, et un téléchargement pour les autres cas. | Obligation |
| SP-DOC-18 | Chaque pièce affiche son type, son projet et son nom de fichier. | Information |
| SP-DOC-19 | La bibliothèque ne contient ni les pièces jointes aux suivis techniques, ni les procès-verbaux de réaffectation. | Contrainte |
| SP-DOC-20 | La bibliothèque n'est pas paginée : l'ensemble des pièces correspondant aux filtres est présenté d'un seul tenant. | Contrainte |

---

## 12. SP-SIG — Cartographie

| Réf. | Exigence | Nature |
|---|---|---|
| SP-SIG-01 | La carte est centrée sur la région de Tataouine à l'ouverture. | Information |
| SP-SIG-02 | Trois fonds de carte sont proposés : plan des rues, image satellitaire, carte collaborative. | Obligation |
| SP-SIG-03 | Trois formes d'objet sont gérées : point, ligne, surface. | Obligation |
| SP-SIG-04 | Chaque objet est rattaché à un projet. | Contrainte |
| SP-SIG-05 | Un objet porte un nom obligatoire, limité à deux cents caractères, et une description facultative. | Contrainte |
| SP-SIG-06 | Un point porte une catégorie d'icône issue du référentiel cartographique et une couleur. | Obligation |
| SP-SIG-07 | Les catégories d'icône comprennent notamment : monument, bâtiment administratif, établissement scolaire, équipement sportif, centre de santé, ouvrage hydraulique, projet routier, autre. | Information |
| SP-SIG-08 | Le projet doit être sélectionné avant tout tracé. | Contrainte |
| SP-SIG-09 | Le tracé, la modification et la suppression sont réservés à l'administrateur et au service technique. | Contrainte |
| SP-SIG-10 | Une géométrie invalide, un nom vide ou un nom trop long entraînent le refus de l'opération. | Contrainte |
| SP-SIG-11 | Chaque création, modification ou suppression d'objet est historisée dans la fiche projet. | Obligation |
| SP-SIG-12 | La carte propose un filtrage par projet et par forme d'objet. | Obligation |
| SP-SIG-13 | La liste latérale permet de survoler un objet, de le centrer et d'ouvrir la fiche du projet. | Obligation |
| SP-SIG-14 | Une recherche par code ou intitulé de projet permet de localiser le projet sur la carte. | Obligation |
| SP-SIG-15 | Un accès direct « Voir sur la carte » est proposé depuis la fiche projet et depuis la liste des projets. | Obligation |
| SP-SIG-16 | Un bouton de retour restaure le contexte d'origine : fiche du projet ou liste des projets avec sa position. | Obligation |

---

## 13. SP-PAR — Paramétrage

### 13.1 Référentiels

| Réf. | Référentiel | Rôle |
|---|---|---|
| SP-PAR-01 | Chapitres budgétaires | Premier niveau de la nomenclature. |
| SP-PAR-02 | Paragraphes budgétaires | Second niveau, rattaché à un chapitre. |
| SP-PAR-03 | Types de procédure | Détermine la logique de clôture. |
| SP-PAR-04 | Types de documents techniques | Alimente les pièces techniques. |
| SP-PAR-05 | Types de documents financiers | Alimente les pièces financières. |
| SP-PAR-06 | Étapes de suivi | Alimente l'étape actuelle. |
| SP-PAR-07 | États opérationnels | Alimente l'état du projet. |
| SP-PAR-08 | Catégories de points cartographiques | Alimente les icônes. |
| SP-PAR-09 | Origines des autres financements | Qualifie les autres sources. |
| SP-PAR-10 | Familles d'investissement | Classe le projet. |
| SP-PAR-11 | Catégories d'investissement | Détaille la seule famille « infrastructure ». |

### 13.2 Règles de gestion des référentiels

| Réf. | Exigence | Nature |
|---|---|---|
| SP-PAR-12 | Le paramétrage est réservé à l'administrateur. | Contrainte |
| SP-PAR-13 | Chaque valeur porte un code unique dans sa rubrique, un libellé français obligatoire, un libellé arabe facultatif et un ordre d'affichage. | Obligation |
| SP-PAR-14 | Le code et le libellé sont limités à cent soixante caractères ; les deux sont obligatoires. | Contrainte |
| SP-PAR-15 | Un paragraphe budgétaire exige un chapitre parent actif. | Contrainte |
| SP-PAR-16 | Les états opérationnels sont des codes système : ils ne peuvent être ni créés, ni désactivés. | Contrainte |
| SP-PAR-17 | Les valeurs système de la nomenclature budgétaire ne peuvent pas être désactivées. | Contrainte |
| SP-PAR-18 | Un chapitre ayant des paragraphes actifs ne peut pas être désactivé avant eux. | Contrainte |
| SP-PAR-19 | Une valeur peut être modifiée dans ses libellés, son rattachement et son ordre, mais jamais supprimée. | Contrainte |
| SP-PAR-20 | Toute création, modification, activation ou désactivation est historisée avec les valeurs avant et après. | Obligation |
| SP-PAR-21 | Les trois cents dernières opérations de paramétrage sont conservées. | Contrainte |
| SP-PAR-22 | Les valeurs désactivées restent visibles pour l'administrateur et disparaissent des listes de saisie des autres profils. | Règle |
| SP-PAR-23 | Un code déjà utilisé dans la même rubrique est refusé. | Contrainte |

### 13.3 Référentiels et projets

| Réf. | Exigence | Nature |
|---|---|---|
| SP-PAR-24 | Une famille ou une catégorie d'investissement désactivée n'est plus proposée à la création ni à la modification. | Règle |
| SP-PAR-25 | Un chapitre ajouté au paramétrage doit être reconnu comme chapitre budgétaire pour être sélectionnable à la création d'un projet. | Contrainte |
| SP-PAR-26 | Un paragraphe ajouté au paramétrage doit être reconnu comme paragraphe et rattaché au chapitre choisi pour être sélectionnable. | Contrainte |

---

## 14. SP-CPT — Comptes utilisateurs

| Réf. | Exigence | Nature |
|---|---|---|
| SP-CPT-01 | La gestion des comptes est réservée à l'administrateur. | Contrainte |
| SP-CPT-02 | La liste présente le nom complet, l'identifiant, le profil, l'état du compte et la date de création. | Obligation |
| SP-CPT-03 | La création exige un nom complet, un identifiant, un mot de passe et un profil. | Contrainte |
| SP-CPT-04 | Le mot de passe doit comporter au moins douze caractères. | Contrainte |
| SP-CPT-05 | L'identifiant doit être unique ; un doublon est refusé. | Contrainte |
| SP-CPT-06 | Les profils autorisés sont : administrateur, technique, financier, consultation seule. | Contrainte |
| SP-CPT-07 | Un compte créé est immédiatement actif. | Règle |
| SP-CPT-08 | L'application ne propose ni modification de compte, ni désactivation, ni réinitialisation de mot de passe, ni suppression. | Contrainte |

---

## 15. SP-REU — Mode réunion

| Réf. | Exigence | Nature |
|---|---|---|
| SP-REU-01 | Le mode réunion est accessible depuis le tableau de bord et permet d'y revenir en un clic. | Obligation |
| SP-REU-02 | L'en-tête de la page reste fixe pendant le défilement. | Information |
| SP-REU-03 | Trois filtres sont proposés : année, chapitre budgétaire, état opérationnel. | Obligation |
| SP-REU-04 | Les indicateurs sont recalculés sur le périmètre filtré. | Règle |
| SP-REU-05 | Les huit indicateurs du mode réunion sont cliquables et ouvrent la liste des projets concernés. | Obligation |
| SP-REU-06 | Les graphiques repris sont : répartition annuelle, sources de financement, états opérationnels, évolution par chapitre budgétaire, crédits alloués et consommés. | Obligation |
| SP-REU-07 | La page présente les listes annuelles des projets. | Obligation |
| SP-REU-08 | La page est en lecture seule ; aucune donnée ne peut y être modifiée. | Contrainte |
| SP-REU-09 | L'ouverture d'une fiche projet depuis le mode réunion donne accès aux actions autorisées par le profil. | Règle |

---

## 16. SP-RAP — Rapports

| Réf. | Exigence | Nature |
|---|---|---|
| SP-RAP-01 | Le générateur propose des filtres par année, chapitre, état, responsable principal et recherche libre. | Obligation |
| SP-RAP-02 | Le rapport est produit dans une mise en page imprimable au format A4. | Obligation |
| SP-RAP-03 | Le rapport comprend : introduction et méthodologie, volume d'investissement, structure de financement, répartition par année, répartition par chapitre, états et avancement, comparaison trimestrielle, projets en retard, projets à risque, actions à engager, conclusions, annexe individuelle des projets. | Obligation |
| SP-RAP-04 | Le volume d'investissement présente le coût initial et le coût actualisé. | Information |
| SP-RAP-05 | La comparaison trimestrielle n'apparaît que si l'historique contient des suivis sur le trimestre courant et sur le trimestre précédent. | Exception |
| SP-RAP-06 | Une donnée absente n'est jamais estimée ni assimilée à zéro ; elle est présentée comme non renseignée. | Contrainte |
| SP-RAP-07 | Un projet est signalé à risque s'il est bloqué, s'il est en retard, ou si l'écart entre avancement physique et consommation financière atteint au moins vingt points. | Règle |
| SP-RAP-08 | Le rapport est bilingue français / arabe. | Obligation |
| SP-RAP-09 | Le rapport n'offre aucun export vers un tableur. | Contrainte |
| SP-RAP-10 | Le rapport reprend les filtres appliqués dans son en-tête. | Information |

---

## 17. SP-TRA — Traçabilité

### 17.1 Historique de la fiche projet

| Réf. | Exigence | Nature |
|---|---|---|
| SP-TRA-01 | L'historique de la fiche conserve : la création, les modifications champ par champ avec ancienne et nouvelle valeur, les suivis, les pièces jointes des suivis, les paiements et leurs suppressions, les justificatifs, les pièces ajoutées ou supprimées, les changements de responsables, les objets cartographiques, la clôture des consultations et l'enregistrement d'un reliquat après adjudication. | Obligation |
| SP-TRA-02 | Les cent derniers événements du projet sont affichés, du plus récent au plus ancien. | Contrainte |
| SP-TRA-03 | Chaque événement porte son auteur et son horodatage. | Obligation |
| SP-TRA-04 | Les réaffectations n'apparaissent pas dans cet historique. | Contrainte |

### 17.2 Historique du paramétrage

| Réf. | Exigence | Nature |
|---|---|---|
| SP-TRA-05 | L'historique du paramétrage conserve les créations, modifications, activations et désactivations avec les valeurs avant et après. | Obligation |
| SP-TRA-06 | Les trois cents dernières opérations sont présentées. | Contrainte |

### 17.3 Journal d'audit global

| Réf. | Exigence | Nature |
|---|---|---|
| SP-TRA-07 | Le journal d'audit est réservé à l'administrateur. | Contrainte |
| SP-TRA-08 | Il conserve les créations, modifications et suppressions, les dépôts de pièces, les clôtures, les suivis, les réaffectations et les procès-verbaux de réaffectation. | Obligation |
| SP-TRA-09 | Les deux cents dernières lignes sont présentées. | Contrainte |

---

## 18. SP-FMT — Bilinguisme et formats

| Réf. | Exigence | Nature |
|---|---|---|
| SP-FMT-01 | L'interface est disponible en français et en arabe. | Obligation |
| SP-FMT-02 | Le mode arabe s'affiche de droite à gauche. | Obligation |
| SP-FMT-03 | La langue choisie est mémorisée sur le poste et réappliquée à la connexion suivante. | Règle |
| SP-FMT-04 | Les libellés arabes des référentiels sont utilisés automatiquement en mode arabe. | Règle |
| SP-FMT-05 | Les données saisies par les utilisateurs ne sont pas traduites. | Contrainte |
| SP-FMT-06 | Les montants sont exprimés en dinars tunisiens avec trois décimales. | Règle |
| SP-FMT-07 | Les dates sont présentées au jour près et suivent la référence horaire de Tunis. | Règle |
| SP-FMT-08 | Les états opérationnels normalisés sont : non démarré, en cours, bloqué, achevé, annulé. | Obligation |
| SP-FMT-09 | Les codes de projet suivent le format `PM-AAAA-NNNN` ; les références de lot suivent le format `REA-AAAA-XXXXXXXX`. | Règle |

---

## 19. SP-TRV — Règles transverses

| Réf. | Exigence | Nature |
|---|---|---|
| SP-TRV-01 | Un projet ne peut porter qu'une pièce par type documentaire. | Contrainte |
| SP-TRV-02 | Un paiement peut porter plusieurs justificatifs. | Règle |
| SP-TRV-03 | Un suivi peut porter jusqu'à dix pièces par envoi. | Règle |
| SP-TRV-04 | Un projet ne peut porter qu'un reliquat d'adjudication et un reliquat définitif. | Contrainte |
| SP-TRV-05 | Tout lot de réaffectation doit être justifié par un procès-verbal du conseil. | Contrainte |
| SP-TRV-06 | Une réaffectation ne peut pas excéder le disponible de la source. | Contrainte |
| SP-TRV-07 | Un projet ne peut pas bénéficier de son propre reliquat. | Contrainte |
| SP-TRV-08 | Un fonds transféré exige le consentement du bailleur avant réaffectation. | Contrainte |
| SP-TRV-09 | Un projet achevé non clôturé porte un solde provisoire ; un projet clôturé porte un reliquat définitif. | Règle |
| SP-TRV-10 | Le tableau de bord et le registre appliquent la même formule de reliquat définitif, mais le registre le fixe au moment de l'actualisation. | Exception |
| SP-TRV-11 | Toute opération modifiant une donnée est horodatée et attribuée à son auteur. | Obligation |
| SP-TRV-12 | Aucune donnée supprimée ne peut être restaurée depuis l'application. | Contrainte |

---

## 20. SP-TEC - Exigences de plateforme

Ce chapitre est le seul de la spécification à porter un vocabulaire technique. Il fixe le cadre de mise en œuvre ; il ne décrit aucune règle métier nouvelle. Le détail est développé dans `docs/architecture-technique.md`.

| Réf. | Exigence | Nature |
|---|---|---|
| SP-TEC-01 | La solution se compose de trois briques : une interface Next.js, un service métier NestJS et une base de données PostgreSQL. | Obligation |
| SP-TEC-02 | Le déploiement est reproductible par Docker Compose, sur un poste vierge, par une commande unique. | Obligation |
| SP-TEC-03 | Aucune règle métier n'est appliquée uniquement dans l'interface : tout contrôle est reproduit côté service métier. | Contrainte |
| SP-TEC-04 | Le modèle de données est porté par PostgreSQL et évolue par migrations versionnées et rejouables. | Obligation |
| SP-TEC-05 | Les pièces jointes sont stockées hors base, sur un volume persistant, et ne sont accessibles que par le service métier. | Contrainte |
| SP-TEC-06 | Le document `docs/architecture-technique.md` fait référence pour les choix de stack, les contrats d'échange et le déploiement. | Information |
| SP-TEC-07 | Tout écart à cette stack fait l'objet d'une décision explicite, datée et motivée. | Contrainte |

---

## 21. SP-ECR - Écarts constatés

Ces comportements sont **observés dans l'application actuelle** et **ne sont pas des exigences**. Ils sont listés pour être arbitrés puis corrigés ou acceptés. Les constats `F-01` à `F-20` et leurs preuves sont consignés dans `docs/audit-application-web.md` (audit du 7 décembre 2026).

| Réf. | Écart constaté | Exigence de référence | Effet |
|---|---|---|---|
| SP-ECR-01 | Le service technique voit le type de procédure dans le formulaire, mais son enregistrement lui est refusé. | SP-SUIV-05 | Écran trompeur |
| SP-ECR-02 | Le bouton « Nouveau projet » et l'action « Modifier » sont visibles pour tous les profils. Confirmé par l'audit du 7 décembre 2026 (F-06). | SP-PROJ-06, SP-PROJ-26 | Contrôle uniquement à l'enregistrement |
| SP-ECR-03 | Le montant du marché adjugé est modifiable depuis la fiche financière sans contrôle au regard du montant initial. | SP-REL-11 | Incohérence de montants possible |
| SP-ECR-04 | Le complément du projet utilisé n'est modifiable que par le registre des reliquats, pas par la fiche financière. | SP-FIN-01 | Saisie indirecte |
| SP-ECR-05 | La modification du chapitre ou du paragraphe depuis la fiche technique ne refait pas les contrôles de rattachement appliqués à la création. | SP-PROJ-12 | Nomenclature incohérente possible |
| SP-ECR-06 | Le champ « crédits consommés » d'un suivi n'est jamais alimenté. | SP-SUIV-09 | Champ sans usage |
| SP-ECR-07 | Un chapitre ou paragraphe ajouté au paramétrage n'est pas reconnu comme niveau budgétaire valide à la création. Confirmé par l'audit du 7 décembre 2026 (F-04) : le formulaire ne collecte pas `metadata.budget_level`, alors que la création filtre sur cette métadonnée. | SP-PAR-25, SP-PAR-26 | Référentiel inopérant |
| SP-ECR-08 | Désactiver une famille ou une catégorie encore utilisée peut bloquer la modification des fiches concernées. | SP-PAR-24 | Fiches non modifiables |
| SP-ECR-09 | L'interface avertit qu'une origine « à qualifier » bloque la réaffectation, mais l'enregistrement du lot l'accepte. | SP-REL-48 | Règle non appliquée |
| SP-ECR-10 | Le message d'échec du dépôt du procès-verbal invite à réessayer « depuis le lot », mais la liste des lots n'offre aucun dépôt. | SP-REL-59, SP-REL-61 | Lot sans pièce définitif |
| SP-ECR-11 | L'actualisation ne recalcule pas un reliquat définitif déjà créé. | SP-REL-33 | Écart entre tableau de bord et registre |
| SP-ECR-12 | La réaffectation ne met pas à jour le plan de financement du bénéficiaire et n'apparaît pas dans son historique. | SP-REL-64, SP-REL-65 | Traçabilité incomplète |
| SP-ECR-13 | La liste des projets restitue encore les crédits hérités alors que le tableau de bord recalcule à partir des paiements. Confirmé par l'audit du 7 décembre 2026 (F-01) : les totaux diffèrent de 91 272 DT entre le tableau de bord et la liste. | SP-FIN-19, SP-FIN-21 | Deux totaux différents |
| SP-ECR-14 | Les listes sont plafonnées sans pagination. Confirmé par l'audit du 7 décembre 2026 (F-10). | SP-PROJ-05, SP-REL-67 | Données anciennes inaccessibles |
| SP-ECR-15 | Aucune suppression individuelle des pièces jointes aux suivis n'est proposée. | SP-SUIV-22 | Pièces non corrigeables |
| SP-ECR-16 | Aucune modification, désactivation ou réinitialisation de compte n'est proposée. | SP-CPT-08 | Gestion des comptes limitée |
| SP-ECR-17 | Aucune notification, aucun export tableur, aucun planning de type Gantt n'est proposé. | — | Besoins non couverts |
| SP-ECR-18 | Le tableau de bord exclut les projets des chapitres « Études » : 40 projets et 9 226 147 DT au lieu de 42 projets et 9 317 419 DT ; le compteur de retard affiche « 2 sur 4 projets démarrés » alors que 15 projets non « Études » portent une date de démarrage. | SP-DASH-02, SP-DASH-04, SP-DASH-07 | Périmètre et compteurs faux ; deux projets invisibles |
| SP-ECR-19 | Les cartes d'indicateurs du mode réunion sont décalées par rapport à leurs libellés : « Clôtures dépassées » affiche un montant, « Taux de consommation » affiche un nombre de projets. | SP-REU-04, SP-REU-05 | Chiffres de réunion faux |
| SP-ECR-20 | Le point d'entrée `/api/audit` répond, mais aucun écran ne permet de consulter le journal d'audit. | SP-TRA-07, SP-TRA-09 | Exigence inapplicable depuis l'interface |
| SP-ECR-21 | Le rapport produit huit sections au lieu des douze prévues, sans annexe individuelle des projets et sans version arabe des intitulés. | SP-RAP-03, SP-RAP-08 | Rapport incomplet |
| SP-ECR-22 | Le nombre annoncé par un indicateur ne correspond pas au nombre de lignes de son repli : 22 projets annoncés pour 7 soldes positifs, 8 annoncés pour 6 lignes. | SP-DASH-14, SP-DASH-15, SP-DASH-16 | Indicateur et détail incohérents |
| SP-ECR-23 | Le mode réunion présente une évolution par catégorie au lieu d'une évolution par chapitre budgétaire. | SP-REU-06 | Dimension d'analyse substituée |
| SP-ECR-24 | Deux valeurs de chapitre portent le libellé « Études » avec les codes `Etudes` et `06.600`. | SP-PAR-13 | Ambiguïté de nomenclature |
| SP-ECR-25 | Des champs, une table et un point d'entrée `/api/projects/{id}/markets` ainsi qu'une action « Résilier le marché » existent hors du périmètre documenté. | SP-CTX-05 | Périmètre non maîtrisé |
| SP-ECR-26 | Le taux d'absorption affiche 0 % lorsque les ressources réalisées sont nulles, au lieu de ne pas être présenté. | SP-FIN-27 | Taux trompeur |
| SP-ECR-27 | Une étape de suivi s'affiche en arabe dans une interface française. | SP-FMT-04, SP-FMT-05 | Langue de libellé incohérente |
| SP-ECR-28 | La colonne « Catégorie » de la liste des projets contient le chapitre budgétaire. | SP-PROJ-01 | Libellé trompeur |
| SP-ECR-29 | L'API expose `/api` sans préfixe de version et renvoie la page HTML avec le statut 200 pour les chemins inconnus, y compris `/api/v1/*`. | SP-TEC-06 | Contrat d'interface non fiable |
| SP-ECR-30 | Les onglets de la fiche sont des boutons sans rôle d'onglet, et les suppressions utilisent la confirmation native du navigateur. | SP-FICH-02, SP-TRV-12 | Ergonomie et accessibilité |
| SP-ECR-31 | Aucune politique de sécurité de contenu n'est envoyée par l'application. | SP-TEC-07 | En-tête de sécurité manquant |

---

## 22. Annexe - Correspondance avec les autres livrables

| Livrable | Fichier | Contenu |
|---|---|---|
| Récits utilisateurs | `docs/user-stories.md` | Récits par rôle et critères d'acceptation |
| Matrice de tests | `docs/matrice-tests-fonctionnels.md` | Cas de test tracés vers les exigences |
| Architecture technique | `docs/architecture-technique.md` | Stack, contrats d'échange, modèle de données et déploiement |
| Rapport d'audit | `docs/audit-application-web.md` | Constats `F-01` à `F-20`, preuves et traçabilité vers les écarts |

Chaque cas de test cite la ou les exigences `SP-` qu'il vérifie. Chaque récit utilisateur cite les exigences qu'il décline.

### 22.1 Volumétrie du référentiel

| Chapitre | Nombre d'exigences |
|---|---|
| SP-CTX | 5 |
| SP-ACT | 9 |
| SP-NAV | 7 |
| SP-DASH | 38 |
| SP-PROJ | 29 |
| SP-FICH | 13 |
| SP-SUIV | 24 |
| SP-FIN | 33 |
| SP-CLOT | 40 |
| SP-REL | 67 |
| SP-DOC | 20 |
| SP-SIG | 16 |
| SP-PAR | 26 |
| SP-CPT | 8 |
| SP-REU | 9 |
| SP-RAP | 10 |
| SP-TRA | 9 |
| SP-FMT | 9 |
| SP-TRV | 12 |
| SP-TEC | 7 |
| **Total des exigences** | **391** |
| SP-ECR (écarts, hors exigences) | 31 |

