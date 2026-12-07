# Matrice de tests fonctionnels

## Application de pilotage des projets d'investissement — Commune de Tataouine

| Rubrique | Valeur |
|---|---|
| Objet | Cas de test fonctionnels tracés vers les exigences et les récits utilisateurs |
| Documents liés | `docs/specification-fonctionnelle.md`, `docs/user-stories.md`, `docs/architecture-technique.md`, `docs/audit-application-web.md` |
| Date | 1er décembre 2026 |
| Nature | Tests fonctionnels et de règles métier ; hors performance, sécurité offensive et ergonomie fine |

---

## 0. Conventions

### 0.1 Identification

Chaque cas porte une référence `TC-<domaine>-<numéro>` et cite les exigences vérifiées.

| Code | Domaine | Cas |
|---|---|---|
| ACC | Accès et droits | 14 |
| DASH | Tableau de bord | 22 |
| PROJ | Portefeuille de projets | 18 |
| FICH | Fiche projet | 10 |
| SUIV | Suivi technique | 14 |
| FIN | Financement | 22 |
| CLOT | Clôture financière | 20 |
| REL | Reliquats et réaffectations | 42 |
| DOC | Documents | 17 |
| SIG | Cartographie | 10 |
| PAR | Paramétrage | 16 |
| CPT | Comptes utilisateurs | 8 |
| REU | Mode réunion | 9 |
| RAP | Rapports | 11 |
| TRA | Traçabilité | 9 |
| FMT | Formats et règles transverses | 12 |
| TEC | Exigences de plateforme | 5 |
| AUD | Constats d'audit | 18 |
| **Total** | | **277** |

### 0.2 Types de cas

| Type | Objet |
|---|---|
| **Nominal** | Parcours normal, données valides |
| **Limite** | Valeur exactement à la borne |
| **Erreur** | Donnée invalide, refus attendu |
| **Droits** | Vérification d'un profil ou d'une habilitation |
| **Régression** | Vérification d'un comportement ancien qui ne doit pas changer |

### 0.3 Jeux de données de référence

Les cas renvoient à ces jeux pour rester lisibles. Chaque jeu est créé une fois avant la campagne.

| Jeu | Description |
|---|---|
| **J1** | Projet marché, montant initial 100 000 DT, adjugé 80 000 DT, démarré, durée 12 mois, sans réception. |
| **J2** | Projet marché achevé : réception provisoire, garantie 12 mois échue, réception définitive, règlement et clôture postérieurs. |
| **J3** | Consultation achevée non clôturée, deux paiements dont le dernier au 10 mars. |
| **J4** | Projet hérité avec cumul historique de 40 000 DT et aucun paiement détaillé. |
| **J5** | Projet hérité sans famille, chapitre « éclairage public », coût actualisé 50 000 DT. |
| **J6** | Reliquat d'adjudication disponible de 15 000 DT sur J1. |
| **J7** | Projet bénéficiaire distinct de J1, sans reliquat. |
| **J8** | Projet portant 5 000 DT d'autres sources qualifiées « fonds transféré », bailleur renseigné. |
| **J9** | Quatre comptes, un par profil, tous actifs. |
| **J10** | Projet achevé et clôturé, ressources réalisées 90 000 DT, paiements 70 000 DT. |

### 0.4 Prérequis communs

| Réf. | Prérequis |
|---|---|
| PR-01 | Application démarrée et base initialisée avec les jeux J1 à J10. |
| PR-02 | Un compte actif par profil, mots de passe connus. |
| PR-03 | Un dossier de pièces de test : PDF 1 Mo, JPG 2 Mo, PNG 1 Mo, fichier de 21 Mo, fichier texte renommé en PDF. |
| PR-04 | Un référentiel budgétaire complet : au moins deux chapitres et deux paragraphes rattachés. |

---

## 1. Accès et droits

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-ACC-01 | Connexion valide | SP-ACT-01, SP-ACT-02 | PR-02 | 1) Saisir un identifiant et un mot de passe corrects. 2) Valider. | L'utilisateur accède à l'application et son nom et profil sont affichés. | Nominal |
| TC-ACC-02 | Mot de passe incorrect | SP-ACT-02 | PR-02 | 1) Saisir un mot de passe erroné. 2) Valider. | L'accès est refusé avec un message d'identifiants incorrects. | Erreur |
| TC-ACC-03 | Compte désactivé | SP-ACT-04 | Un compte désactivé | 1) Saisir les identifiants du compte désactivé. 2) Valider. | L'accès est refusé malgré un mot de passe correct. | Droits |
| TC-ACC-04 | Expiration de session | SP-ACT-03 | Session ouverte | 1) Attendre au-delà de huit heures. 2) Réaliser une action. | L'action est refusée et une nouvelle authentification est exigée. | Limite |
| TC-ACC-05 | Déconnexion | SP-ACT-05 | Session ouverte | 1) Cliquer sur la déconnexion. 2) Tenter d'ouvrir une page protégée. | La session est terminée et l'accès est refusé. | Nominal |
| TC-ACC-06 | Création réservée à l'administrateur | SP-PROJ-06, SP-ACT-06 | PR-02 | 1) Se connecter en technique. 2) Tenter de créer un projet. | La création est refusée. | Droits |
| TC-ACC-07 | Modification technique interdite au financier | SP-PROJ-26 | PR-02, J1 | 1) Se connecter en financier. 2) Tenter de modifier l'avancement physique. | L'opération est refusée et le champ refusé est nommé. | Droits |
| TC-ACC-08 | Modification financière interdite au technique | SP-PROJ-26 | PR-02, J1 | 1) Se connecter en technique. 2) Tenter de modifier le coût actualisé. | L'opération est refusée. | Droits |
| TC-ACC-09 | Consultation seule sans écriture | SP-ACT-08 | PR-02, J1 | 1) Se connecter en consultation. 2) Tenter d'ajouter un paiement, un suivi et un document. | Les trois opérations sont refusées. | Droits |
| TC-ACC-10 | Ajout de paiement interdit au technique | SP-FIN-12 | PR-02, J1 | 1) Se connecter en technique. 2) Tenter d'ajouter un paiement. | L'opération est refusée. | Droits |
| TC-ACC-11 | Suivi interdit au financier | SP-SUIV-06 | PR-02, J1 | 1) Se connecter en financier. 2) Tenter d'enregistrer un suivi. | L'opération est refusée. | Droits |
| TC-ACC-12 | Journal d'audit réservé | SP-TRA-07 | PR-02 | 1) Se connecter en financier. 2) Tenter d'ouvrir le journal d'audit. | L'accès est refusé. | Droits |
| TC-ACC-13 | Paramétrage réservé | SP-PAR-12 | PR-02 | 1) Se connecter en technique. 2) Tenter d'ouvrir le paramétrage. | L'entrée n'est pas proposée et l'accès est refusé. | Droits |
| TC-ACC-14 | Onglets filtrés par profil | SP-FICH-04 | PR-02, J1 | 1) Ouvrir la fiche en technique puis en financier. | Le technique ne voit pas la fiche financière ; le financier ne voit pas la fiche technique. | Droits |

---

## 2. Tableau de bord

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-DASH-01 | Total de projets sans filtre | SP-DASH-04 | PR-01 | 1) Ouvrir le tableau de bord sans filtre. | Le total correspond au nombre de projets du portefeuille. | Nominal |
| TC-DASH-02 | Total filtré par année | SP-DASH-01, SP-DASH-02 | PR-01 | 1) Choisir une année. | Le total ne compte que les projets de cette année. | Nominal |
| TC-DASH-03 | Indépendance des trois analyses | SP-DASH-03 | PR-01 | 1) Choisir une année. 2) Observer la répartition annuelle, l'évolution par famille et le graphique des crédits. | Ces trois analyses restent identiques à l'affichage sans filtre. | Régression |
| TC-DASH-04 | Taux de réalisation | SP-DASH-05, SP-DASH-06 | 3 projets dont 1 achevé | 1) Ouvrir le tableau de bord. | Le taux affiché est de 33 % environ, arrondi selon la règle d'affichage. | Nominal |
| TC-DASH-05 | Dénominateur nul | SP-DASH-06 | Aucun projet | 1) Ouvrir le tableau de bord. | Aucune division par zéro n'est affichée ; le taux n'est pas présenté comme indéfini. | Limite |
| TC-DASH-06 | Projet en retard | SP-DASH-07 | Projet en cours, démarrage il y a 13 mois, durée 12 mois | 1) Ouvrir le tableau de bord. | Le projet est compté dans les projets en retard. | Nominal |
| TC-DASH-07 | Projet achevé hors délai | SP-DASH-07 | Projet achevé, fin contractuelle dépassée | 1) Ouvrir le tableau de bord. | Le projet n'est pas compté en retard. | Limite |
| TC-DASH-08 | Projet sans durée | SP-DASH-13 | Projet sans durée contractuelle | 1) Ouvrir le tableau de bord. | Le projet n'est pas compté en retard. | Limite |
| TC-DASH-09 | Fin contractuelle à la date du jour | SP-DASH-07 | Projet dont la fin contractuelle est aujourd'hui | 1) Ouvrir le tableau de bord. | Le projet n'est pas compté en retard le jour même. | Limite |
| TC-DASH-10 | Projets bloqués | SP-DASH-08 | Projet à l'état bloqué | 1) Ouvrir le tableau de bord. | Le compteur de projets bloqués vaut au moins un. | Nominal |
| TC-DASH-11 | Clôtures dépassées | SP-DASH-09, SP-CLOT-17 | Projet achevé, réception définitive il y a 4 mois, sans clôture | 1) Ouvrir le tableau de bord. | Le projet est compté dans les clôtures dépassées. | Nominal |
| TC-DASH-12 | Taux de consommation borné | SP-DASH-10 | Projet dont les paiements dépassent le coût actualisé | 1) Ouvrir le tableau de bord. 2) Lire le taux. | Le taux affiché est plafonné à 100 % et non présenté en dépassement. | Limite |
| TC-DASH-13 | Solde provisoire | SP-DASH-11, SP-FIN-24 | Projet achevé non clôturé, coût 100 000, paiements 60 000 | 1) Lire l'indicateur. | Le solde provisoire du projet est de 40 000 DT. | Nominal |
| TC-DASH-14 | Reliquat définitif | SP-DASH-12, SP-FIN-25 | J10 | 1) Lire l'indicateur. | Le reliquat définitif affiché est de 20 000 DT. | Nominal |
| TC-DASH-15 | Repli sur projet en retard | SP-DASH-14, SP-DASH-15 | Projet en retard | 1) Cliquer sur l'indicateur « en retard ». | La liste affiche le projet avec son code, son intitulé et son montant. | Nominal |
| TC-DASH-16 | Repli sur solde provisoire | SP-DASH-16 | Deux projets achevés non clôturés, l'un avec solde positif, l'autre négatif | 1) Cliquer sur l'indicateur « solde provisoire ». | Seul le projet à solde positif apparaît. | Limite |
| TC-DASH-17 | Ouverture de fiche depuis un repli | SP-DASH-17 | Repli ouvert | 1) Cliquer sur une ligne. | La fiche du projet s'ouvre. | Nominal |
| TC-DASH-18 | Fermeture du repli | SP-DASH-18 | Repli ouvert | 1) Cliquer sur « Fermer ». | La liste disparaît et le tableau de bord reste affiché. | Nominal |
| TC-DASH-19 | Clic sur une année | SP-DASH-20 | PR-01 | 1) Cliquer sur une année du graphique annuel. | Le filtre global prend cette année. | Nominal |
| TC-DASH-20 | Clic sur une part de financement | SP-DASH-22 | Un projet avec autofinancement, un autre sans | 1) Cliquer sur la part « autofinancement ». | Seuls les projets dont l'autofinancement est positif apparaissent. | Nominal |
| TC-DASH-21 | Seuil de faible consommation | SP-DASH-31 | Projet non clôturé à 25 % de consommation et projet à 26 % | 1) Cliquer sur l'année du graphique des crédits. | Le projet à 25 % apparaît, celui à 26 % n'apparaît pas. | Limite |
| TC-DASH-22 | Reclassification d'un projet hérité | SP-DASH-32, SP-DASH-33, SP-DASH-35 | J5 | 1) Ouvrir le tableau de bord. 2) Ouvrir la fiche de J5. | Le projet est classé en infrastructure / éclairage public dans les restitutions, et sa fiche ne porte aucune famille écrite. | Régression |

---

## 3. Portefeuille de projets

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-PROJ-01 | Affichage de la liste | SP-PROJ-01 | PR-01 | 1) Ouvrir la liste des projets. | Les colonnes code, intitulé, année, chapitre, coût actualisé, avancement, état et actions sont présentes. | Nominal |
| TC-PROJ-02 | Recherche par code | SP-PROJ-02 | PR-01 | 1) Saisir un fragment de code. | Seuls les projets dont le code contient ce fragment sont affichés. | Nominal |
| TC-PROJ-03 | Recherche par intitulé | SP-PROJ-02 | PR-01 | 1) Saisir un fragment d'intitulé. | Les projets correspondants sont affichés. | Nominal |
| TC-PROJ-04 | Filtres combinés | SP-PROJ-03 | PR-01 | 1) Choisir une année et un état. | Seuls les projets satisfaisant les deux critères sont affichés. | Nominal |
| TC-PROJ-05 | Création nominale | SP-PROJ-06, SP-PROJ-07, SP-PROJ-17 | PR-02, PR-04 | 1) Créer un projet avec intitulé, chapitre, famille, responsable et montant. | Le projet est créé et reçoit un code `PM-AAAA-NNNN`. | Nominal |
| TC-PROJ-06 | Intitulé vide | SP-PROJ-07 | PR-02 | 1) Valider une création sans intitulé. | La création est refusée avec un message explicite. | Erreur |
| TC-PROJ-07 | Montant initial négatif | SP-PROJ-10 | PR-02 | 1) Saisir −1 DT. 2) Valider. | La création est refusée. | Erreur |
| TC-PROJ-08 | Montant initial nul | SP-PROJ-10 | PR-02 | 1) Saisir 0 DT. 2) Valider. | La création est acceptée. | Limite |
| TC-PROJ-09 | Année par défaut | SP-PROJ-09 | PR-02 | 1) Ne pas renseigner l'année. 2) Valider. | L'année courante est appliquée et le code en découle. | Nominal |
| TC-PROJ-10 | Chapitre absent | SP-PROJ-11 | PR-02 | 1) Valider sans chapitre. | La création est refusée. | Erreur |
| TC-PROJ-11 | Paragraphe d'un autre chapitre | SP-PROJ-12 | PR-04 | 1) Choisir le chapitre A et un paragraphe dépendant du chapitre B. 2) Valider. | La création est refusée. | Erreur |
| TC-PROJ-12 | Paragraphe facultatif vide | SP-PROJ-12 | PR-04 | 1) Choisir un chapitre et laisser le paragraphe vide. 2) Valider. | La création est acceptée. | Limite |
| TC-PROJ-13 | Infrastructure sans catégorie | SP-PROJ-14 | PR-02 | 1) Choisir la famille infrastructure sans catégorie. 2) Valider. | La création est refusée. | Erreur |
| TC-PROJ-14 | Catégorie sur une autre famille | SP-PROJ-15 | PR-02 | 1) Choisir la famille embellissement avec une catégorie. 2) Valider. | La création est refusée. | Erreur |
| TC-PROJ-15 | Responsable inactif | SP-PROJ-16 | Un compte désactivé | 1) Choisir ce responsable. 2) Valider. | La création est refusée. | Erreur |
| TC-PROJ-16 | Unicité du code en création simultanée | SP-PROJ-17 | PR-02 | 1) Lancer deux créations simultanées sur la même année. | Deux codes distincts sont attribués. | Limite |
| TC-PROJ-17 | Suppression nominale | SP-PROJ-20, SP-PROJ-21 | Projet sans reliquat | 1) Supprimer le projet. 2) Ouvrir la liste. | Le projet et ses données liées ont disparu. | Nominal |
| TC-PROJ-18 | Suppression refusée avec reliquat | SP-PROJ-23 | J1 avec J6 | 1) Tenter de supprimer J1. | La suppression est refusée et le projet reste présent. | Erreur |

---

## 4. Fiche projet

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-FICH-01 | Onglet par défaut | SP-FICH-02, SP-FICH-03 | J1 | 1) Ouvrir la fiche du projet. | La vue générale est affichée. | Nominal |
| TC-FICH-02 | Année de réalisation | SP-FICH-06 | Projet démarré en 2023, réception provisoire en 2025 | 1) Ouvrir la vue générale. | L'année de réalisation affichée est 2025. | Nominal |
| TC-FICH-03 | Fin de garantie | SP-FICH-07 | Réception provisoire au 15 mars 2025, garantie 12 mois | 1) Ouvrir la vue générale. | La fin de garantie affichée est le 15 mars 2026. | Nominal |
| TC-FICH-04 | Échéance de clôture | SP-FICH-08 | Réception définitive au 10 juin 2026 | 1) Ouvrir la vue générale. | L'échéance de clôture affichée est le 10 septembre 2026. | Nominal |
| TC-FICH-05 | Dates absentes | SP-FICH-05 | Projet sans réception | 1) Ouvrir la vue générale. | Les dates calculées restent vides et ne sont pas remplacées par une date arbitraire. | Limite |
| TC-FICH-06 | Affectation du responsable principal | SP-FICH-10, SP-FICH-11 | J1, compte technique actif | 1) Affecter un nouveau responsable principal. 2) Ouvrir l'historique. | L'affectation est enregistrée et historisée avec l'ancien et le nouveau responsable. | Nominal |
| TC-FICH-07 | Affectation du surveillant | SP-FICH-10 | J1 | 1) Affecter un surveillant. | L'affectation est enregistrée. | Nominal |
| TC-FICH-08 | Affectation d'un compte inactif | SP-FICH-11 | Compte désactivé | 1) Tenter d'affecter ce compte. | L'opération est refusée. | Erreur |
| TC-FICH-09 | Statut de clôture en vue générale | SP-FICH-09, SP-CLOT-12 | J1 sans réception provisoire | 1) Ouvrir la vue générale. | Le statut indique « réception provisoire à renseigner ». | Nominal |
| TC-FICH-10 | Accès carte depuis la fiche | SP-SIG-15, SP-SIG-16 | Projet avec objet cartographique | 1) Cliquer sur « Voir sur la carte ». 2) Revenir. | La carte s'ouvre sur les objets du projet et le retour ramène à la fiche. | Nominal |

---

## 5. Suivi technique

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-SUIV-01 | Enregistrement nominal | SP-SUIV-08, SP-SUIV-10 | J1, profil technique | 1) Saisir un suivi daté avec avancement 40 %. 2) Valider. | Le suivi est créé et le projet affiche 40 % d'avancement. | Nominal |
| TC-SUIV-02 | Date absente | SP-SUIV-07 | J1 | 1) Valider un suivi sans date. | L'enregistrement est refusé avec un message explicite. | Erreur |
| TC-SUIV-03 | Report des champs | SP-SUIV-10 | J1 | 1) Saisir étape, état, motif de blocage et action corrective. 2) Valider. | La fiche projet porte les quatre valeurs saisies. | Nominal |
| TC-SUIV-04 | Champ vide ne vide pas | SP-SUIV-11 | J1 avec motif de blocage enregistré | 1) Enregistrer un suivi sans motif. | Le motif existant est conservé sur la fiche. | Limite |
| TC-SUIV-05 | Date de dernière mise à jour | SP-SUIV-12 | J1 | 1) Enregistrer un suivi daté du 5 avril. | La date de dernière mise à jour du projet est le 5 avril. | Nominal |
| TC-SUIV-06 | Dix pièces jointes | SP-SUIV-16 | PR-03, suivi existant | 1) Joindre dix pièces conformes. | Les dix pièces sont rattachées et visibles. | Limite |
| TC-SUIV-07 | Onze pièces jointes | SP-SUIV-16 | PR-03 | 1) Joindre onze pièces. | L'envoi est refusé. | Erreur |
| TC-SUIV-08 | Pièce de vingt et un mégaoctets | SP-SUIV-17 | PR-03 | 1) Joindre la pièce de 21 Mo. | L'envoi est refusé. | Limite |
| TC-SUIV-09 | Pièce de vingt mégaoctets | SP-SUIV-17 | Pièce de 20 Mo | 1) Joindre la pièce. | L'envoi est accepté. | Limite |
| TC-SUIV-10 | Contenu non conforme au format | SP-SUIV-19 | Fichier texte renommé en PDF | 1) Joindre ce fichier. | L'envoi est refusé. | Erreur |
| TC-SUIV-11 | Consultation des pièces par le profil lecture | SP-SUIV-21 | Suivi avec pièces, profil consultation | 1) Ouvrir le suivi puis télécharger une pièce. | La pièce est consultable. | Droits |
| TC-SUIV-12 | Absence de suppression individuelle | SP-SUIV-22 | Suivi avec pièces | 1) Chercher une action de suppression sur une pièce. | Aucune action de suppression n'est proposée. | Régression |
| TC-SUIV-13 | Échec partiel de l'envoi | SP-SUIV-23 | Suivi enregistré, envoi de pièces en échec | 1) Provoquer l'échec de l'envoi. 2) Rouvrir le suivi. | Le suivi est conservé, un message signale l'échec et aucune pièce partielle n'apparaît. | Exception |
| TC-SUIV-14 | Ordre de l'historique | SP-SUIV-15 | Trois suivis datés | 1) Ouvrir la fiche technique. | Les suivis apparaissent du plus récent au plus ancien. | Nominal |

---

## 6. Financement

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-FIN-01 | Saisie du plan de financement | SP-FIN-02, SP-FIN-05 | J1, profil financier | 1) Saisir les six sources. 2) Enregistrer. | Les montants sont conservés à trois décimales. | Nominal |
| TC-FIN-02 | Origine par défaut | SP-FIN-06, SP-FIN-07 | Projet créé sans origine | 1) Ouvrir la fiche financière. | L'origine affichée est « à qualifier ». | Nominal |
| TC-FIN-03 | Origine hors référentiel | SP-FIN-08 | J1 | 1) Envoyer une origine inexistante. | L'enregistrement est refusé. | Erreur |
| TC-FIN-04 | Fonds transféré sans bailleur | SP-FIN-09 | J8 sans nom de bailleur | 1) Enregistrer. | L'opération est refusée. | Erreur |
| TC-FIN-05 | Nom du bailleur trop long | SP-FIN-10 | J8 | 1) Saisir 201 caractères. 2) Enregistrer. | L'opération est refusée. | Limite |
| TC-FIN-06 | Autre source non transférée sans bailleur | SP-FIN-09 | Autres sources positives, origine « autre source non transférée » | 1) Enregistrer sans bailleur. | L'opération est acceptée. | Limite |
| TC-FIN-07 | Paiement nominal | SP-FIN-13 | J1, profil financier | 1) Saisir un paiement daté de 10 000 DT. 2) Enregistrer. | Le paiement apparaît dans la liste et les crédits consommés augmentent de 10 000 DT. | Nominal |
| TC-FIN-08 | Montant nul | SP-FIN-13 | J1 | 1) Saisir 0 DT. 2) Enregistrer. | L'opération est refusée. | Limite |
| TC-FIN-09 | Montant négatif | SP-FIN-13 | J1 | 1) Saisir −5 000 DT. 2) Enregistrer. | L'opération est refusée. | Erreur |
| TC-FIN-10 | Date de paiement absente | SP-FIN-13 | J1 | 1) Enregistrer sans date. | L'opération est refusée. | Erreur |
| TC-FIN-11 | Plusieurs justificatifs | SP-FIN-15 | Paiement existant | 1) Joindre un PDF puis un JPG. | Les deux pièces sont rattachées au même paiement. | Nominal |
| TC-FIN-12 | Justificatif de vingt et un mégaoctets | SP-FIN-28 | PR-03 | 1) Joindre la pièce de 21 Mo. | L'opération est refusée. | Limite |
| TC-FIN-13 | Justificatif au contenu non conforme | SP-FIN-29 | PR-03 | 1) Joindre le fichier renommé. | L'opération est refusée. | Erreur |
| TC-FIN-14 | Suppression d'un paiement | SP-FIN-16 | Paiement existant | 1) Supprimer le paiement. 2) Ouvrir l'historique. | Les crédits consommés diminuent et la suppression est tracée avec montant, date et référence. | Nominal |
| TC-FIN-15 | Suppression d'un paiement d'un autre projet | SP-FIN-18 | Deux projets avec paiements | 1) Tenter de supprimer le paiement du projet B depuis le projet A. | L'opération est refusée. | Erreur |
| TC-FIN-16 | Somme des paiements | SP-FIN-19 | Trois paiements de 10 000, 20 000 et 5 000 | 1) Ouvrir la fiche. | Les crédits consommés affichent 35 000 DT. | Nominal |
| TC-FIN-17 | Reprise du cumul historique | SP-FIN-20 | J4 | 1) Ouvrir la fiche. | Les crédits consommés affichent 40 000 DT. | Régression |
| TC-FIN-18 | Remplacement du cumul historique | SP-FIN-21 | J4 puis un paiement détaillé de 10 000 DT | 1) Enregistrer le paiement. 2) Ouvrir la fiche. | Les crédits consommés affichent 10 000 DT et non 50 000 DT. | Régression |
| TC-FIN-19 | Taux de consommation et d'absorption | SP-FIN-22, SP-FIN-23 | Coût 100 000, ressources 80 000, paiements 60 000 | 1) Ouvrir la fiche. | Le taux de consommation est de 60 % et le taux d'absorption de 75 %. | Nominal |
| TC-FIN-20 | Dénominateur nul | SP-FIN-27 | Coût actualisé nul | 1) Ouvrir la fiche. | Aucun taux n'est présenté comme nul. | Limite |
| TC-FIN-21 | Solde provisoire d'un projet non achevé | SP-FIN-26 | Projet en cours | 1) Ouvrir la fiche. | Aucun solde provisoire n'est présenté. | Limite |
| TC-FIN-22 | Accès aux justificatifs | SP-FIN-30 | Paiement avec justificatif | 1) Se connecter en consultation puis télécharger le justificatif. | Le téléchargement est autorisé. | Droits |

---

## 7. Clôture financière

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-CLOT-01 | Clôture d'une consultation | SP-CLOT-08, SP-CLOT-09 | J3, dernier paiement au 10 mars | 1) Saisir une clôture au 15 mars. | Le statut devient « clôturé définitivement — consultation ». | Nominal |
| TC-CLOT-02 | Clôture antérieure au paiement | SP-CLOT-25 | J3 | 1) Saisir une clôture au 5 mars. | L'opération est refusée avec la date du dernier paiement rappelée. | Erreur |
| TC-CLOT-03 | Clôture égale au paiement | SP-CLOT-09 | J3, dernier paiement au 10 mars | 1) Saisir une clôture au 10 mars. | Le projet est considéré comme clôturé. | Limite |
| TC-CLOT-04 | Date de clôture vide | SP-CLOT-22 | J3 | 1) Valider sans date. | L'opération est refusée. | Erreur |
| TC-CLOT-05 | Clôture simplifiée sur un marché | SP-CLOT-21 | J1 | 1) Tenter la clôture simplifiée. | L'opération est refusée avec un motif explicite. | Erreur |
| TC-CLOT-06 | Reprise du dernier paiement | SP-CLOT-23 | Consultation avec paiements du 1er et du 20 février | 1) Ouvrir la clôture simplifiée. | La date retenue est le 20 février. | Nominal |
| TC-CLOT-07 | Reprise de la date de règlement | SP-CLOT-23 | Consultation sans paiement détaillé, règlement au 3 avril | 1) Ouvrir la clôture simplifiée. | La date retenue est le 3 avril. | Nominal |
| TC-CLOT-08 | Aucune date disponible | SP-CLOT-24 | Consultation sans paiement ni règlement | 1) Tenter la clôture sans saisir de date de paiement. | L'opération est refusée. | Erreur |
| TC-CLOT-09 | Marché sans réception provisoire | SP-CLOT-12 | J1 | 1) Ouvrir la fiche. | Le statut indique « réception provisoire à renseigner ». | Nominal |
| TC-CLOT-10 | Période de garantie | SP-CLOT-13 | Réception provisoire il y a 3 mois, garantie 12 mois | 1) Ouvrir la fiche. | Le statut indique « en période de garantie ». | Nominal |
| TC-CLOT-11 | Fin de garantie atteinte | SP-CLOT-14 | Réception provisoire il y a 13 mois, garantie 12 mois, sans réception définitive | 1) Ouvrir la fiche. | Le statut indique « réception définitive à enregistrer ». | Limite |
| TC-CLOT-12 | Réception définitive prématurée | SP-CLOT-15 | Réception définitive antérieure à la fin de garantie | 1) Ouvrir la fiche. | Le statut signale l'incohérence et le projet n'est pas clôturé. | Erreur |
| TC-CLOT-13 | Clôture définitive d'un marché | SP-CLOT-16 | J2 | 1) Ouvrir la fiche. | Le statut indique « clôturé définitivement — marché ». | Nominal |
| TC-CLOT-14 | Clôture égale à la réception définitive | SP-CLOT-16 | Réception définitive et clôture au même jour, règlement antérieur | 1) Ouvrir la fiche. | Le projet est considéré comme clôturé. | Limite |
| TC-CLOT-15 | Délai de clôture dépassé | SP-CLOT-17 | Réception définitive il y a 4 mois, sans clôture | 1) Ouvrir la fiche. | Le statut indique « délai de clôture dépassé ». | Nominal |
| TC-CLOT-16 | Clôture incomplète | SP-CLOT-18 | Marché avec clôture mais sans règlement | 1) Ouvrir la fiche. | Le statut indique « clôture incomplète ». | Nominal |
| TC-CLOT-17 | À clôturer | SP-CLOT-19 | Marché avec réceptions complètes, sans règlement ni clôture | 1) Ouvrir la fiche. | Le statut indique « à clôturer ». | Nominal |
| TC-CLOT-18 | Type de procédure inconnu | SP-CLOT-02, SP-CLOT-40 | Projet sans type de procédure | 1) Ouvrir la fiche. | Le statut signale une procédure non renseignée et le projet n'est pas clôturé. | Erreur |
| TC-CLOT-19 | Durée de garantie par défaut | SP-CLOT-04 | Marché sans durée saisie | 1) Ouvrir la fiche. | La durée retenue est de 12 mois. | Régression |
| TC-CLOT-20 | Traçabilité de la clôture | SP-CLOT-26, SP-CLOT-27 | J3 clôturé | 1) Ouvrir l'historique puis le journal d'audit. | L'événement de clôture figure dans les deux avec son auteur. | Nominal |

---

## 8. Reliquats et réaffectations

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-REL-01 | Reliquat nominal | SP-REL-08, SP-REL-18 | J1, profil financier | 1) Enregistrer adjugé 80 000 sur initial 100 000, décision conserver. | Un reliquat de 20 000 DT est constitué et la fiche projet porte le montant adjugé. | Nominal |
| TC-REL-02 | Adjudication supérieure au montant initial | SP-REL-11 | J1 | 1) Saisir un montant adjugé de 100 001 DT. | L'opération est refusée. | Erreur |
| TC-REL-03 | Adjudication égale au montant initial | SP-REL-11 | J1 | 1) Saisir un montant adjugé de 100 000 DT. | L'opération est acceptée et le reliquat est nul. | Limite |
| TC-REL-04 | Montant initial nul | SP-REL-10 | Projet à 0 DT | 1) Enregistrer un reliquat. | L'opération est refusée. | Erreur |
| TC-REL-05 | Complément supérieur au reliquat | SP-REL-13 | Reliquat de 20 000 DT | 1) Saisir un complément de 20 001 DT. | L'opération est refusée. | Erreur |
| TC-REL-06 | Complément égal au reliquat | SP-REL-13 | Reliquat de 20 000 DT | 1) Saisir un complément de 20 000 DT. | L'opération est acceptée et le disponible est nul. | Limite |
| TC-REL-07 | Complément négatif | SP-REL-14 | Reliquat de 20 000 DT | 1) Saisir un complément de −1 000 DT. | L'opération est refusée. | Erreur |
| TC-REL-08 | Décision conserver sans réception | SP-REL-15, SP-REL-34 | J1 sans réception provisoire | 1) Enregistrer avec la décision « conserver ». | Le reliquat est au statut « réservé ». | Nominal |
| TC-REL-09 | Libération sans procès-verbal | SP-REL-16 | J1 | 1) Choisir « libérer » sans référence ni date. | L'opération est refusée. | Erreur |
| TC-REL-10 | Libération avec procès-verbal | SP-REL-15 | J1 | 1) Choisir « libérer » avec référence et date complètes. | Le reliquat est au statut « disponible » et la référence est conservée. | Nominal |
| TC-REL-11 | Réception provisoire préalable | SP-REL-20 | Projet avec réception provisoire | 1) Enregistrer avec la décision « conserver ». | Le reliquat est immédiatement disponible et non réservé. | Exception |
| TC-REL-12 | Origine verrouillée après affectation | SP-REL-21 | Reliquat déjà affecté | 1) Tenter de modifier le montant adjugé du même projet. | L'opération est refusée avec un motif explicite. | Erreur |
| TC-REL-13 | Libération automatique | SP-REL-23, SP-REL-24 | Reliquat réservé, réception provisoire ajoutée | 1) Actualiser le registre. | Le reliquat passe à « disponible », le motif devient « réception provisoire ». | Nominal |
| TC-REL-14 | Date de libération conservée | SP-REL-25 | Reliquat déjà libéré | 1) Actualiser deux fois. | La date de libération reste celle de la première actualisation. | Régression |
| TC-REL-15 | Disponible nul après libération | SP-REL-26, SP-REL-38 | Reliquat entièrement consommé par le complément | 1) Actualiser le registre. | Le statut devient « épuisé ». | Limite |
| TC-REL-16 | Création du reliquat définitif | SP-REL-27, SP-REL-29, SP-REL-30 | J10 | 1) Lancer l'actualisation des reliquats définitifs. | Un reliquat de 20 000 DT est créé au statut « disponible ». | Nominal |
| TC-REL-17 | Projet non clôturé ignoré | SP-REL-27 | Projet achevé non clôturé, ressources supérieures aux paiements | 1) Lancer l'actualisation. | Aucun reliquat n'est créé pour ce projet. | Limite |
| TC-REL-18 | Ressources inférieures aux paiements | SP-REL-28 | Projet clôturé, ressources 50 000, paiements 60 000 | 1) Lancer l'actualisation. | Aucun reliquat n'est créé. | Limite |
| TC-REL-19 | Ressources égales aux paiements | SP-REL-28 | Projet clôturé, ressources égales aux paiements | 1) Lancer l'actualisation. | Aucun reliquat n'est créé. | Limite |
| TC-REL-20 | Idempotence | SP-REL-31, SP-REL-32 | J10 déjà actualisé | 1) Relancer l'actualisation. | Le nombre de créations retourné est zéro et le registre est inchangé. | Régression |
| TC-REL-21 | Absence de recalcul | SP-REL-33 | Reliquat définitif existant, paiement ajouté ensuite | 1) Relancer l'actualisation. | Le montant du reliquat existant reste inchangé. | Régression |
| TC-REL-22 | Lot nominal | SP-REL-39, SP-REL-42, SP-REL-43, SP-REL-51 | J6 et J7 | 1) Créer un lot de 10 000 DT de J6 vers J7 avec procès-verbal daté. | Le lot est créé avec une référence `REA-AAAA-XXXXXXXX` et le disponible de J6 devient 5 000 DT. | Nominal |
| TC-REL-23 | Procès-verbal absent | SP-REL-40 | J6, J7 | 1) Valider sans référence de procès-verbal. | L'opération est refusée. | Erreur |
| TC-REL-24 | Aucune affectation | SP-REL-40 | J6 | 1) Valider un lot sans ligne d'affectation. | L'opération est refusée. | Erreur |
| TC-REL-25 | Montant nul sur une ligne | SP-REL-43 | J6, J7 | 1) Saisir un montant de 0 DT. | L'opération est refusée. | Limite |
| TC-REL-26 | Dépassement du disponible | SP-REL-46 | J6 avec 15 000 DT disponibles | 1) Affecter 15 001 DT. | L'opération est refusée. | Erreur |
| TC-REL-27 | Affectation égale au disponible | SP-REL-46 | J6 avec 15 000 DT disponibles | 1) Affecter 15 000 DT. | L'opération est acceptée. | Limite |
| TC-REL-28 | Cumul de deux lignes sur une source | SP-REL-46 | J6 avec 15 000 DT disponibles | 1) Affecter 10 000 DT puis 6 000 DT sur la même source. | L'opération est refusée. | Erreur |
| TC-REL-29 | Auto-bénéfice | SP-REL-47 | J6 issu de J1 | 1) Choisir J1 comme bénéficiaire. | L'opération est refusée. | Erreur |
| TC-REL-30 | Source réservée non mobilisable | SP-REL-45 | Reliquat réservé | 1) Tenter de l'utiliser dans un lot. | La source n'est pas proposée et l'opération est refusée. | Limite |
| TC-REL-31 | Fonds transféré sans consentement | SP-REL-48 | J8 avec reliquat disponible | 1) Affecter sans renseigner le consentement. | L'opération est refusée. | Erreur |
| TC-REL-32 | Consentement partiel | SP-REL-48 | J8 | 1) Renseigner le bailleur et la référence mais pas la date. | L'opération est refusée. | Erreur |
| TC-REL-33 | Fonds non transféré sans consentement | SP-REL-48 | Source avec origine « autre source non transférée » | 1) Affecter sans consentement. | L'opération est acceptée. | Limite |
| TC-REL-34 | Statut partiellement réaffecté | SP-REL-52 | J6, affectation de 8 000 DT | 1) Enregistrer le lot. | Le statut de la source devient « partiellement réaffecté » et le disponible 7 000 DT. | Nominal |
| TC-REL-35 | Statut totalement réaffecté | SP-REL-52 | J6, affectation de 15 000 DT | 1) Enregistrer le lot. | Le statut de la source devient « totalement réaffecté ». | Nominal |
| TC-REL-36 | Atomicité du lot | SP-REL-53 | J6, J7 | 1) Composer deux lignes dont une invalide. 2) Enregistrer. | Aucune ligne n'est conservée et le disponible de J6 reste inchangé. | Erreur |
| TC-REL-37 | Dépôt du procès-verbal | SP-REL-55, SP-REL-57 | Lot créé, PR-03 | 1) Joindre un PDF conforme. 2) Télécharger depuis un compte de consultation. | La pièce est jointe et téléchargeable par le profil lecture. | Nominal |
| TC-REL-38 | Procès-verbal de vingt et un mégaoctets | SP-REL-56 | PR-03 | 1) Joindre la pièce de 21 Mo. | L'opération est refusée. | Limite |
| TC-REL-39 | Échec du dépôt du procès-verbal | SP-REL-59 | Lot créé, dépôt en échec | 1) Provoquer l'échec du dépôt. | Le lot subsiste sans pièce et un message l'indique. | Exception |
| TC-REL-40 | Indicateurs du registre | SP-REL-06 | Deux reliquats dont un partiellement réaffecté | 1) Ouvrir le registre. | Les indicateurs ne totalisent que les montants encore disponibles. | Nominal |
| TC-REL-41 | Gestion interdite au profil technique | SP-REL-05 | Profil technique | 1) Tenter d'enregistrer un reliquat. | L'opération est refusée. | Droits |
| TC-REL-42 | Gestion interdite en consultation | SP-REL-05 | Profil consultation | 1) Tenter de créer un lot. | L'opération est refusée. | Droits |

---

## 9. Documents

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-DOC-01 | Dépôt d'une pièce technique | SP-DOC-01, SP-DOC-02, SP-DOC-07 | J1, profil technique | 1) Choisir un type actif et un intitulé. 2) Joindre un PDF de 1 Mo. | La pièce apparaît dans les pièces techniques du projet. | Nominal |
| TC-DOC-02 | Type inexistant | SP-DOC-03 | J1 | 1) Envoyer un type absent du référentiel. | L'opération est refusée. | Erreur |
| TC-DOC-03 | Dépôt technique par le financier | SP-DOC-07 | Profil financier | 1) Tenter un dépôt technique. | L'opération est refusée. | Droits |
| TC-DOC-04 | Dépôt financier par le technique | SP-DOC-08 | Profil technique | 1) Tenter un dépôt financier. | L'opération est refusée. | Droits |
| TC-DOC-05 | Unicité par type | SP-DOC-06 | Pièce existante du type « rapport » | 1) Déposer une seconde pièce du même type. | L'opération est refusée. | Erreur |
| TC-DOC-06 | Remplacement après suppression | SP-DOC-11 | Pièce existante | 1) Supprimer la pièce. 2) Déposer une nouvelle pièce du même type. | Le remplacement est accepté. | Nominal |
| TC-DOC-07 | Pièce de vingt et un mégaoctets | SP-DOC-04 | PR-03 | 1) Joindre la pièce de 21 Mo. | L'opération est refusée. | Limite |
| TC-DOC-08 | Contenu non conforme | SP-DOC-05 | PR-03 | 1) Joindre le fichier renommé. | L'opération est refusée. | Erreur |
| TC-DOC-09 | Suppression croisée | SP-DOC-09 | Pièce technique, profil financier | 1) Tenter de supprimer la pièce. | L'opération est refusée. | Droits |
| TC-DOC-10 | Traçabilité de la suppression | SP-DOC-10 | Pièce supprimable | 1) Supprimer la pièce. 2) Ouvrir l'historique. | L'événement de suppression figure avec le type et l'intitulé. | Nominal |
| TC-DOC-11 | Bibliothèque complète | SP-DOC-12, SP-DOC-13 | Pièces techniques, financières et justificatifs | 1) Ouvrir la bibliothèque en administrateur. | Les trois catégories sont présentes et les justificatifs portent le libellé « Justificatif de paiement ». | Nominal |
| TC-DOC-12 | Filtre par projet | SP-DOC-14 | Pièces sur deux projets | 1) Saisir le code du premier projet. | Seules les pièces de ce projet apparaissent. | Nominal |
| TC-DOC-13 | Filtre par type | SP-DOC-14 | Pièces de plusieurs types | 1) Choisir un type. | Seules les pièces de ce type apparaissent. | Nominal |
| TC-DOC-14 | Visibilité technique | SP-DOC-16 | Pièces des deux rubriques | 1) Ouvrir la bibliothèque en technique. | Seules les pièces techniques apparaissent. | Droits |
| TC-DOC-15 | Visibilité financière | SP-DOC-16 | Pièces des deux rubriques | 1) Ouvrir la bibliothèque en financier. | Seules les pièces financières et les justificatifs apparaissent. | Droits |
| TC-DOC-16 | Absence des pièces de suivi et de réaffectation | SP-DOC-19 | Suivi avec pièces, lot avec procès-verbal | 1) Ouvrir la bibliothèque en administrateur. 2) Rechercher ces pièces. | Aucune des deux catégories n'apparaît dans la bibliothèque. | Régression |
| TC-DOC-17 | Aperçu des pièces | SP-DOC-17 | Pièce PDF et pièce JPG | 1) Ouvrir l'aperçu de chacune. | Le PDF et l'image s'affichent dans l'écran. | Nominal |

---

## 10. Cartographie

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-SIG-01 | Ouverture de la carte | SP-SIG-01, SP-SIG-02 | Profil lecture | 1) Ouvrir la cartographie. | La carte est centrée sur Tataouine avec le fond par défaut. | Nominal |
| TC-SIG-02 | Changement de fond | SP-SIG-02 | Carte ouverte | 1) Choisir l'image satellitaire. | Le fond change et les objets restent affichés. | Nominal |
| TC-SIG-03 | Création d'un objet | SP-SIG-03, SP-SIG-04, SP-SIG-05, SP-SIG-08 | J1, profil technique | 1) Sélectionner J1. 2) Dessiner une surface nommée. 3) Enregistrer. | L'objet est créé et rattaché à J1. | Nominal |
| TC-SIG-04 | Dessin sans projet | SP-SIG-08 | Aucun projet sélectionné | 1) Tenter de dessiner. | L'action est empêchée. | Erreur |
| TC-SIG-05 | Nom vide | SP-SIG-05 | J1 | 1) Dessiner puis valider sans nom. | L'enregistrement est refusé. | Erreur |
| TC-SIG-06 | Nom de deux cent un caractères | SP-SIG-05 | J1 | 1) Saisir 201 caractères. 2) Valider. | L'enregistrement est refusé. | Limite |
| TC-SIG-07 | Géométrie invalide | SP-SIG-10 | J1 | 1) Envoyer des coordonnées incohérentes. | L'enregistrement est refusé. | Erreur |
| TC-SIG-08 | Modification et suppression tracées | SP-SIG-09, SP-SIG-11 | Objet existant | 1) Modifier l'objet. 2) Le supprimer. 3) Ouvrir l'historique du projet. | Les deux opérations figurent dans l'historique. | Nominal |
| TC-SIG-09 | Suppression par le financier | SP-SIG-09 | Objet existant, profil financier | 1) Tenter de supprimer l'objet. | L'opération est refusée. | Droits |
| TC-SIG-10 | Filtre et retour de contexte | SP-SIG-12, SP-SIG-13, SP-SIG-16 | Deux projets cartographiés | 1) Filtrer sur un projet. 2) Ouvrir la fiche depuis la carte. 3) Revenir. | Seuls les objets du projet sont visibles et le retour ramène à la fiche. | Nominal |

---

## 11. Paramétrage

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-PAR-01 | Création nominale | SP-PAR-13, SP-PAR-14 | Profil administrateur | 1) Ajouter une étape de suivi avec code, libellé et ordre. | La valeur apparaît dans la liste des étapes de suivi. | Nominal |
| TC-PAR-02 | Code déjà utilisé | SP-PAR-23 | Une étape existante | 1) Ajouter une valeur avec le même code. | L'opération est refusée. | Erreur |
| TC-PAR-03 | Libellé français vide | SP-PAR-14 | Profil administrateur | 1) Ajouter une valeur sans libellé. | L'opération est refusée. | Erreur |
| TC-PAR-04 | Libellé de cent soixante et un caractères | SP-PAR-14 | Profil administrateur | 1) Saisir 161 caractères. | L'opération est refusée. | Limite |
| TC-PAR-05 | Paragraphe sans chapitre actif | SP-PAR-15 | Profil administrateur | 1) Ajouter un paragraphe sans chapitre parent. | L'opération est refusée. | Erreur |
| TC-PAR-06 | Paragraphe rattaché | SP-PAR-15 | Chapitre actif | 1) Ajouter un paragraphe rattaché au chapitre. | Le paragraphe est créé et rattaché. | Nominal |
| TC-PAR-07 | Création d'un état opérationnel | SP-PAR-16 | Profil administrateur | 1) Tenter d'ajouter un état opérationnel. | L'opération est refusée. | Droits |
| TC-PAR-08 | Désactivation d'un état opérationnel | SP-PAR-16 | État opérationnel existant | 1) Tenter de le désactiver. | L'opération est refusée. | Droits |
| TC-PAR-09 | Désactivation d'une valeur système budgétaire | SP-PAR-17 | Chapitre système | 1) Tenter de le désactiver. | L'opération est refusée. | Droits |
| TC-PAR-10 | Chapitre avec paragraphes actifs | SP-PAR-18 | Chapitre avec un paragraphe actif | 1) Tenter de désactiver le chapitre. | L'opération est refusée avec l'invitation à désactiver les paragraphes. | Erreur |
| TC-PAR-11 | Chapitre après désactivation des paragraphes | SP-PAR-18 | Même chapitre, paragraphes désactivés | 1) Désactiver le chapitre. | L'opération est acceptée. | Nominal |
| TC-PAR-12 | Absence de suppression | SP-PAR-19 | Une valeur de référentiel | 1) Chercher une action de suppression. | Aucune suppression n'est proposée. | Régression |
| TC-PAR-13 | Valeur désactivée invisible pour les autres profils | SP-PAR-22 | Valeur désactivée | 1) Ouvrir un formulaire en technique. 2) Ouvrir le paramétrage en administrateur. | La valeur n'est pas proposée au technique mais reste visible pour l'administrateur. | Nominal |
| TC-PAR-14 | Historique du paramétrage | SP-PAR-20, SP-PAR-21 | Plusieurs modifications | 1) Ouvrir l'historique du paramétrage. | Les opérations figurent avec les valeurs avant et après, dans la limite des trois cents plus récentes. | Nominal |
| TC-PAR-15 | Chapitre ajouté et création de projet | SP-PAR-25 | Chapitre ajouté sans niveau budgétaire reconnu | 1) Ouvrir le formulaire de création. 2) Rechercher ce chapitre. | Comportement constaté : le chapitre n'est pas sélectionnable. Écart à arbitrer (SP-ECR-07). | Régression |
| TC-PAR-16 | Désactivation d'une famille utilisée | SP-PAR-24 | Famille utilisée par un projet | 1) Désactiver la famille. 2) Ouvrir la fiche du projet et l'enregistrer. | Comportement constaté : l'enregistrement est bloqué. Écart à arbitrer (SP-ECR-08). | Régression |

---

## 12. Comptes utilisateurs

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-CPT-01 | Création nominale | SP-CPT-03, SP-CPT-06, SP-CPT-07 | Profil administrateur | 1) Créer un compte technique avec un mot de passe de 12 caractères. 2) Se connecter avec ce compte. | La connexion réussit immédiatement. | Nominal |
| TC-CPT-02 | Mot de passe de onze caractères | SP-CPT-04 | Profil administrateur | 1) Créer un compte avec 11 caractères. | L'opération est refusée. | Limite |
| TC-CPT-03 | Mot de passe de douze caractères | SP-CPT-04 | Profil administrateur | 1) Créer un compte avec 12 caractères. | L'opération est acceptée. | Limite |
| TC-CPT-04 | Identifiant déjà utilisé | SP-CPT-05 | Un compte existant | 1) Créer un compte avec le même identifiant. | L'opération est refusée avec un message explicite. | Erreur |
| TC-CPT-05 | Profil inconnu | SP-CPT-06 | Profil administrateur | 1) Créer un compte avec un profil inexistant. | L'opération est refusée. | Erreur |
| TC-CPT-06 | Liste des comptes | SP-CPT-02 | Plusieurs comptes | 1) Ouvrir la page des comptes. | Nom, identifiant, profil, état et date de création sont affichés. | Nominal |
| TC-CPT-07 | Absence de modification et de désactivation | SP-CPT-08 | Un compte existant | 1) Chercher une action de modification, de désactivation ou de réinitialisation. | Aucune action de ce type n'est proposée. | Régression |
| TC-CPT-08 | Accès réservé | SP-CPT-01 | Profil financier | 1) Tenter d'ouvrir la page des comptes. | L'accès est refusé. | Droits |

---

## 13. Mode réunion

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-REU-01 | Accès depuis le tableau de bord | SP-REU-01 | Tous profils | 1) Cliquer sur l'accès au mode réunion. | La page de synthèse s'affiche. | Nominal |
| TC-REU-02 | Filtre par année | SP-REU-03, SP-REU-04 | Plusieurs années | 1) Choisir une année. | Les indicateurs sont recalculés sur cette année. | Nominal |
| TC-REU-03 | Filtre par état | SP-REU-03 | Projets de plusieurs états | 1) Choisir l'état bloqué. | Les indicateurs ne portent que sur les projets bloqués. | Nominal |
| TC-REU-04 | Repli d'indicateur | SP-REU-05 | Projets en retard | 1) Cliquer sur l'indicateur correspondant. | La liste des projets concernés s'affiche. | Nominal |
| TC-REU-05 | Lecture seule | SP-REU-08 | Profil administrateur | 1) Parcourir la page et chercher une action de modification. | Aucune action de modification n'est disponible. | Droits |
| TC-REU-06 | En-tête fixe | SP-REU-02 | Page longue | 1) Défiler vers le bas. | L'en-tête et les filtres restent visibles. | Nominal |
| TC-REU-07 | Graphiques repris | SP-REU-06 | PR-01 | 1) Parcourir la page. | Les cinq graphiques annoncés sont présents. | Nominal |
| TC-REU-08 | Listes annuelles | SP-REU-07 | Plusieurs années | 1) Parcourir la partie basse. | Les projets sont regroupés par année. | Nominal |
| TC-REU-09 | Retour au tableau de bord | SP-REU-01 | Mode réunion ouvert | 1) Cliquer sur « Retour au tableau de bord ». | Le tableau de bord est réaffiché. | Nominal |

---

## 14. Rapports

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-RAP-01 | Génération avec filtres | SP-RAP-01, SP-RAP-10 | PR-01 | 1) Choisir une année et un état. 2) Générer. | Le rapport reprend les filtres en en-tête et ne porte que sur le périmètre choisi. | Nominal |
| TC-RAP-02 | Sections présentes | SP-RAP-03 | PR-01 | 1) Générer le rapport. 2) Parcourir les sections. | Les douze sections annoncées sont présentes dans l'ordre prévu. | Nominal |
| TC-RAP-03 | Coût initial et coût actualisé | SP-RAP-04 | Projet avec les deux montants | 1) Lire la section volume d'investissement. | Les deux montants sont distingués. | Nominal |
| TC-RAP-04 | Comparaison trimestrielle présente | SP-RAP-05 | Suivis sur le trimestre courant et le précédent | 1) Générer le rapport. | La comparaison trimestrielle apparaît. | Nominal |
| TC-RAP-05 | Comparaison trimestrielle absente | SP-RAP-05 | Suivis sur un seul trimestre | 1) Générer le rapport. | La comparaison trimestrielle n'apparaît pas. | Limite |
| TC-RAP-06 | Donnée absente | SP-RAP-06 | Projet sans montant renseigné | 1) Lire la section correspondante. | La valeur est présentée comme non renseignée et non comme zéro. | Régression |
| TC-RAP-07 | Projet bloqué à risque | SP-RAP-07 | Projet bloqué | 1) Générer le rapport. | Le projet figure parmi les projets à risque. | Nominal |
| TC-RAP-08 | Écart de vingt points | SP-RAP-07 | Avancement 60 %, consommation 40 % | 1) Générer le rapport. | Le projet est signalé comme à risque. | Limite |
| TC-RAP-09 | Écart de dix-neuf points | SP-RAP-07 | Avancement 60 %, consommation 41 % | 1) Générer le rapport. | Le projet n'est pas signalé pour ce motif. | Limite |
| TC-RAP-10 | Rapport bilingue | SP-RAP-08 | PR-01 | 1) Générer le rapport. 2) Parcourir les intitulés. | Les intitulés sont présentés en français et en arabe. | Nominal |
| TC-RAP-11 | Absence d'export tableur | SP-RAP-09 | Rapport généré | 1) Chercher une action d'export tableur. | Aucune action de ce type n'est proposée. | Régression |

---

## 15. Traçabilité

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-TRA-01 | Modification champ par champ | SP-TRA-01 | J1 | 1) Modifier l'avancement et la durée. 2) Ouvrir l'historique. | Deux entrées distinctes présentent l'ancienne et la nouvelle valeur. | Nominal |
| TC-TRA-02 | Plafond de l'historique | SP-TRA-02 | Projet avec plus de cent événements | 1) Ouvrir l'historique. | Les cent plus récents sont présentés. | Limite |
| TC-TRA-03 | Auteur et horodatage | SP-TRA-03 | J1 | 1) Réaliser une modification. 2) Ouvrir l'historique. | L'auteur et l'horodatage figurent sur l'entrée. | Nominal |
| TC-TRA-04 | Historique du paramétrage | SP-TRA-05, SP-TRA-06 | Plus de trois cents opérations | 1) Ouvrir l'historique du paramétrage. | Les trois cents plus récentes sont présentées avec les valeurs avant et après. | Limite |
| TC-TRA-05 | Plafond du journal d'audit | SP-TRA-09 | Plus de deux cents opérations | 1) Ouvrir le journal d'audit. | Les deux cents dernières lignes sont présentées. | Limite |
| TC-TRA-06 | Réaffectation dans le journal | SP-TRA-08 | Lot enregistré | 1) Ouvrir le journal d'audit. | L'opération figure avec sa référence, son procès-verbal et son montant. | Nominal |
| TC-TRA-07 | Réaffectation hors historique de projet | SP-TRA-04 | Lot concernant J1 | 1) Ouvrir l'historique de J1. | La réaffectation n'y figure pas. | Régression |
| TC-TRA-08 | Journal réservé | SP-TRA-07 | Profil financier | 1) Ouvrir le journal d'audit. | L'accès est refusé. | Droits |
| TC-TRA-09 | Suppression tracée | SP-TRA-08 | Projet supprimable | 1) Supprimer le projet. 2) Ouvrir le journal. | La suppression figure avec le code et l'intitulé. | Nominal |

---

## 16. Formats et règles transverses

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-FMT-01 | Passage en arabe | SP-FMT-01, SP-FMT-02 | Session ouverte | 1) Choisir l'arabe. | L'interface s'affiche de droite à gauche avec les libellés arabes. | Nominal |
| TC-FMT-02 | Mémorisation de la langue | SP-FMT-03 | Arabe sélectionné | 1) Se déconnecter. 2) Se reconnecter. | L'interface revient en arabe. | Régression |
| TC-FMT-03 | Libellés arabes des référentiels | SP-FMT-04 | Référentiel avec libellé arabe | 1) Passer en arabe. 2) Ouvrir un formulaire. | Les libellés arabes sont utilisés à la place des libellés français. | Nominal |
| TC-FMT-04 | Données non traduites | SP-FMT-05 | Projet avec intitulé saisi | 1) Passer en arabe. | L'intitulé saisi reste inchangé. | Régression |
| TC-FMT-05 | Format des montants | SP-FMT-06 | Montant de 1234.5 DT | 1) Afficher le montant. | Il apparaît avec trois décimales et l'unité dinar. | Nominal |
| TC-FMT-06 | Format des dates | SP-FMT-07 | Projet daté | 1) Afficher la date. | Elle est présentée au jour près selon la référence de Tunis. | Nominal |
| TC-FMT-07 | Libellés d'état stables | SP-FMT-08 | Projet en exécution | 1) Afficher son état. | L'état est présenté comme « en cours ». | Nominal |
| TC-FMT-08 | Format du code projet | SP-FMT-09 | PR-01 | 1) Créer un projet. | Le code respecte `PM-AAAA-NNNN`. | Nominal |
| TC-FMT-09 | Format de la référence de lot | SP-FMT-09 | J6, J7 | 1) Créer un lot. | La référence respecte `REA-AAAA-XXXXXXXX`. | Nominal |
| TC-FMT-10 | Unicité de la pièce par type | SP-TRV-01 | Pièce existante | 1) Déposer une seconde pièce du même type. | L'opération est refusée. | Régression |
| TC-FMT-11 | Plusieurs justificatifs par paiement | SP-TRV-02 | Paiement existant | 1) Joindre deux pièces. | Les deux sont conservées. | Régression |
| TC-FMT-12 | Suppression non réversible | SP-TRV-12 | Projet supprimé | 1) Chercher une fonction de restauration. | Aucune restauration n'est proposée. | Régression |

---

## 17. Exigences de plateforme

Ces cas ne portent pas sur une règle métier, mais sur le cadre de mise en œuvre fixé par `SP-TEC`.

| Réf. | Titre | Exigences | Prérequis | Étapes | Résultat attendu | Type |
|---|---|---|---|---|---|---|
| TC-TEC-01 | Démarrage complet sur un poste vierge | SP-TEC-01, SP-TEC-02 | Un poste vierge, le dépôt cloné | 1) Lancer la composition. 2) Ouvrir l'application dans un navigateur. | Les services démarrent et une connexion aboutit. | Nominal |
| TC-TEC-02 | Règle métier contrôlée côté service | SP-TEC-03 | J1 | 1) Adresser directement au service une écriture invalide, sans passer par l'interface. | L'opération est refusée avec le code métier attendu. | Erreur |
| TC-TEC-03 | Migration sur base vierge | SP-TEC-04 | Base vide | 1) Exécuter les migrations. 2) Ouvrir le schéma. | Le schéma est créé et la version est enregistrée. | Nominal |
| TC-TEC-04 | Pièce stockée hors base | SP-TEC-05 | Pièce déposée sur un projet | 1) Rechercher le contenu de la pièce dans la base. 2) Le rechercher sur le volume. | Seules les métadonnées sont en base ; le fichier est sur le volume. | Régression |
| TC-TEC-05 | Écart de stack documenté | SP-TEC-07 | Une décision d'écart consignée | 1) Consulter le registre des décisions. | L'écart est daté, motivé et relié à son impact. | Nominal |

---

## 18. Synthèse de la couverture

### 18.1 Répartition par domaine

| Domaine | Cas | Part du total |
|---|---|---|
| ACC - Accès et droits | 14 | 5,1 % |
| DASH - Tableau de bord | 22 | 7,9 % |
| PROJ - Portefeuille | 18 | 6,5 % |
| FICH - Fiche projet | 10 | 3,6 % |
| SUIV - Suivi technique | 14 | 5,1 % |
| FIN - Financement | 22 | 7,9 % |
| CLOT - Clôture | 20 | 7,2 % |
| REL - Reliquats | 42 | 15,2 % |
| DOC - Documents | 17 | 6,1 % |
| SIG - Cartographie | 10 | 3,6 % |
| PAR - Paramétrage | 16 | 5,8 % |
| CPT - Comptes | 8 | 2,9 % |
| REU - Mode réunion | 9 | 3,2 % |
| RAP - Rapports | 11 | 4,0 % |
| TRA - Traçabilité | 9 | 3,2 % |
| FMT - Formats et règles transverses | 12 | 4,3 % |
| TEC - Exigences de plateforme | 5 | 1,8 % |
| AUD - Constats d'audit | 18 | 6,5 % |
| **Total** | **277** | **100 %** |

### 18.2 Couverture par chapitre d'exigences

| Chapitre | Exigences | Cas dédiés | Couverture |
|---|---|---|---|
| SP-CTX | 5 | — | Périmètre, non testable directement |
| SP-ACT | 9 | 14 | Complète |
| SP-NAV | 7 | 2 | Partielle |
| SP-DASH | 38 | 22 | Complète sur les calculs et les replis |
| SP-PROJ | 29 | 18 | Complète sur les validations |
| SP-FICH | 13 | 10 | Complète |
| SP-SUIV | 24 | 14 | Complète sur les contraintes |
| SP-FIN | 33 | 22 | Complète sur les calculs |
| SP-CLOT | 40 | 20 | Complète sur les statuts |
| SP-REL | 67 | 42 | Complète |
| SP-DOC | 20 | 17 | Complète |
| SP-SIG | 16 | 10 | Complète sur les contrôles |
| SP-PAR | 26 | 16 | Complète sur les protections |
| SP-CPT | 8 | 8 | Complète |
| SP-REU | 9 | 9 | Complète |
| SP-RAP | 10 | 11 | Complète |
| SP-TRA | 9 | 9 | Complète |
| SP-FMT | 9 | 12 | Complète |
| SP-TRV | 12 | 12 | Complète |
| SP-TEC | 7 | 5 | Complète par des cas de plateforme |

### 18.3 Cas couvrant un écart constaté

Ces cas vérifient le comportement **actuel**, qui diverge de l'exigence. Ils doivent être rejoués après correction et leur résultat attendu mis à jour.

| Cas | Écart | Résultat attendu actuel | Résultat attendu après correction |
|---|---|---|---|
| TC-PAR-15 | SP-ECR-07 | Chapitre ajouté non sélectionnable | Chapitre sélectionnable |
| TC-PAR-16 | SP-ECR-08 | Fiche non enregistrable | Fiche enregistrable |
| TC-REL-39 | SP-ECR-10 | Lot sans pièce, sans reprise possible | Dépôt possible depuis la liste des lots |
| TC-TRA-07 | SP-ECR-12 | Réaffectation absente de l'historique | Réaffectation présente |
| TC-FIN-18 | SP-ECR-13 | Cumul historique remplacé | Comportement à arbitrer |

Les cas `TC-AUD-01` à `TC-AUD-18` de la section 18.4 vérifient également des écarts constatés.

### 18.4 Cas issus de l'audit du 7 décembre 2026

Ces cas reprennent les constats `F-01` à `F-20` de `docs/audit-application-web.md`. Ils se lisent en deux temps : résultat attendu **actuel**, puis résultat attendu **après correction**. Ils ne remplacent pas les cas nominaux existants.

| Réf. | Titre | Constat | Exigences | Prérequis | Étapes | Résultat attendu actuel | Résultat attendu après correction | Type |
|---|---|---|---|---|---|---|---|---|
| TC-AUD-01 | Périmètre unifié des restitutions | F-01 | SP-DASH-02, SP-DASH-04 | 42 projets | 1) Lire le total du tableau de bord. 2) Lire celui de la liste et des rapports. | 40 projets au tableau de bord, 42 ailleurs | 42 projets partout | Régression |
| TC-AUD-02 | Indicateurs du mode réunion alignés | F-02 | SP-REU-04, SP-REU-05 | Projets clôturés et soldes | 1) Ouvrir le mode réunion. 2) Lire chaque carte. | Libellés et valeurs décalés | Chaque carte porte la valeur de son libellé | Erreur |
| TC-AUD-03 | Contrat d'interface versionné | F-03 | API-G1, API-G5, SP-TEC-06 | Service démarré | 1) Appeler `/api/v1/health`. 2) Appeler un chemin inconnu. | Page HTML en 200 | 200 JSON ou 404 `DTO-ErrorResponse` | Erreur |
| TC-AUD-04 | Chapitre créé sélectionnable | F-04 | SP-PAR-25, SP-ECR-07 | Profil administrateur | 1) Créer un chapitre. 2) Ouvrir le formulaire de projet. | Chapitre absent de la liste | Chapitre proposé | Régression |
| TC-AUD-05 | Compteur de retard cohérent | F-05 | SP-DASH-07 | 15 projets démarrés | 1) Lire la carte « en retard ». 2) Ouvrir le repli. | « 2 sur 4 projets démarrés » | Compteur égal au nombre de projets en retard | Erreur |
| TC-AUD-06 | Actions masquées hors profil | F-06 | SP-PROJ-06, SP-ACT-06 | Profils technique, financier, consultation | 1) Ouvrir la liste des projets. 2) Chercher « Nouveau projet » et « Modifier ». | Actions visibles pour tous | Actions absentes | Droits |
| TC-AUD-07 | Absorption sur dénominateur nul | F-07 | SP-FIN-27 | Projet à ressources réalisées nulles | 1) Ouvrir la fiche financière. | Taux d'absorption affiché à 0 % | Taux non affiché | Limite |
| TC-AUD-08 | Écran de journal d'audit | F-08 | SP-TRA-07, SP-TRA-09 | Profil administrateur, plus de 200 lignes | 1) Chercher l'écran d'audit. 2) L'ouvrir. | Aucun écran | Écran présent, 200 dernières lignes | Nominal |
| TC-AUD-09 | Libellé de la colonne budgétaire | F-09 | SP-PROJ-01 | Projets avec chapitre | 1) Ouvrir la liste. 2) Lire l'en-tête de colonne. | « Catégorie » contenant le chapitre | « Chapitre budgétaire » | Nominal |
| TC-AUD-10 | Pagination des listes | F-10 | API-C1, SP-ECR-14 | Plus de 50 projets | 1) Ouvrir la liste. 2) Chercher la pagination. | Aucune pagination | Pagination 50 / 200 | Limite |
| TC-AUD-11 | Rapport complet et bilingue | F-11 | SP-RAP-03, SP-RAP-08 | Données suffisantes | 1) Générer le rapport. 2) Compter les sections. 3) Lire les intitulés. | 8 sections, français seul | 12 sections, français et arabe | Nominal |
| TC-AUD-12 | Langue des libellés de référentiel | F-12 | SP-FMT-04, SP-FMT-05 | Étape dotée d'un libellé arabe | 1) Rester en interface française. 2) Lire l'étape d'un suivi. | Libellé arabe affiché | Libellé français affiché | Erreur |
| TC-AUD-13 | Onglets accessibles | F-13 | SP-FICH-02 | Fiche ouverte | 1) Inspecter les onglets. 2) Tester le clavier. | Boutons sans rôle d'onglet | Rôles `tab` et navigation clavier | Nominal |
| TC-AUD-14 | Compteur et repli cohérents | F-15 | SP-DASH-14, SP-DASH-16 | 22 projets achevés non clôturés, 7 à solde positif | 1) Lire l'indicateur. 2) Ouvrir le repli. | 22 annoncés, 7 lignes | 7 annoncés, 7 lignes | Erreur |
| TC-AUD-15 | Mode réunion par chapitre | F-16 | SP-REU-06 | Plusieurs chapitres | 1) Ouvrir le mode réunion. 2) Lire la dimension d'évolution. | « Par catégorie » | « Par chapitre budgétaire » | Nominal |
| TC-AUD-16 | Unicité du libellé de chapitre | F-17 | SP-PAR-13 | Référentiel budgétaire | 1) Lister les chapitres. 2) Rechercher « Études ». | Deux valeurs `Etudes` et `06.600` | Une seule valeur active | Régression |
| TC-AUD-17 | Politique de sécurité de contenu | F-18 | SEC-W3, SP-ECR-31 | Application démarrée | 1) Inspecter les en-têtes de réponse. | En-tête absent | En-tête présent | Erreur |
| TC-AUD-18 | Périmètre des marchés | F-19, F-20 | SP-CTX-05 | Fiche projet ouverte | 1) Chercher les champs « marché ». 2) Chercher « Résilier le marché ». | Champs et action présents | Absents, ou périmètre approuvé | Droits |

---

## 19. Organisation de la campagne

### 19.1 Ordre d'exécution recommandé

| Étape | Contenu | Cas |
|---|---|---|
| 0 | Vérification de la plateforme | TC-TEC |
| 1 | Socle d'accès et de droits | TC-ACC-01 à TC-ACC-14 |
| 2 | Référentiels et comptes | TC-PAR, TC-CPT |
| 3 | Création et structuration des projets | TC-PROJ, TC-FICH, TC-SUIV |
| 4 | Financement et clôture | TC-FIN, TC-CLOT |
| 5 | Reliquats et réaffectations | TC-REL |
| 6 | Documents, carte, restitutions | TC-DOC, TC-SIG, TC-DASH, TC-REU, TC-RAP |
| 7 | Traçabilité et formats | TC-TRA, TC-FMT |
| 8 | Rejeu des cas d'écart après correction | TC-PAR-15, TC-PAR-16, TC-REL-39, TC-TRA-07, TC-FIN-18, TC-AUD-01 à TC-AUD-18 |

### 19.2 Critères d'entrée

- Base initialisée avec les jeux J1 à J10.
- Un compte actif par profil.
- Référentiels budgétaires complets.
- Dossier de pièces de test disponible.

### 19.3 Critères de sortie

- Tous les cas de type Nominal, Limite et Erreur au statut conforme.
- Tous les cas de type Droits au statut conforme.
- Les cas de type Régression conformes, ou écart explicitement accepté et documenté.
- Aucun cas bloquant ouvert.

### 19.4 Statuts de test

| Statut | Signification |
|---|---|
| Conforme | Résultat observé identique au résultat attendu |
| Non conforme | Écart entre observé et attendu, à corriger |
| Bloqué | Impossible d'exécuter faute de prérequis |
| Non applicable | Fonction retirée du périmètre par décision |



