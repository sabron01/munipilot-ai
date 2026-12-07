# Récits utilisateurs

## Application de pilotage des projets d'investissement — Commune de Tataouine

| Rubrique | Valeur |
|---|---|
| Objet | Expression des besoins sous forme de récits utilisateurs avec critères d'acceptation |
| Documents liés | `docs/specification-fonctionnelle.md`, `docs/matrice-tests-fonctionnels.md`, `docs/architecture-technique.md`, `docs/audit-application-web.md` |
| Date | 1er décembre 2026 |

---

## 0. Conventions

### 0.1 Identification

Chaque récit porte une référence `US-<domaine>-<numéro>` et cite les exigences qu'il décline.

| Code | Domaine | Récits |
|---|---|---|
| DASH | Tableau de bord | 14 |
| PROJ | Portefeuille de projets | 14 |
| FICH | Fiche projet | 6 |
| SUIV | Suivi technique | 8 |
| FIN | Financement | 12 |
| CLOT | Clôture financière | 8 |
| REL | Reliquats et réaffectations | 16 |
| DOC | Documents | 8 |
| SIG | Cartographie | 6 |
| PAR | Paramétrage | 6 |
| CPT | Comptes utilisateurs | 4 |
| REU | Mode réunion | 5 |
| RAP | Rapports | 6 |
| TRA | Traçabilité | 5 |
| FMT | Bilinguisme et règles transverses | 5 |
| **Total** | | **123** |

### 0.2 Priorités

| Niveau | Signification |
|---|---|
| **Haute** | Indispensable au fonctionnement quotidien ; bloquant pour la mise en service |
| **Moyenne** | Utile et attendu, mais une absence ne bloque pas l'exploitation |
| **Basse** | Confort d'usage ou cas marginal |

### 0.3 Format des critères d'acceptation

Chaque critère suit la forme : **Étant donné** un contexte, **quand** une action est réalisée, **alors** un résultat observable est attendu. Un critère est vérifiable sans connaissance de l'implémentation.

---

## 1. Tableau de bord

### US-DASH-01 — Filtrer l'analyse par année de programmation

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-DASH-01, SP-DASH-02, SP-DASH-03

*En tant qu'utilisateur, je veux restreindre le tableau de bord à une année de programmation, afin d'analyser une seule tranche du portefeuille.*

- **CA1** Étant donné le tableau de bord ouvert, quand je choisis une année, alors les indicateurs, les graphiques de financement et d'état, ainsi que les deux listes de synthèse, se recalculent sur cette année.
- **CA2** Étant donné une année sélectionnée, quand j'observe la répartition annuelle, l'évolution par famille et le graphique des crédits, alors ces trois analyses restent inchangées.
- **CA3** Étant donné une année sélectionnée, quand je reviens à « toutes les années », alors l'ensemble des analyses reprend le périmètre complet.

### US-DASH-02 — Lire le volume et l'état du portefeuille

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-DASH-04, SP-DASH-05, SP-DASH-06, SP-DASH-08

*En tant que décideur, je veux voir en un écran le nombre de projets, ceux qui sont achevés et ceux qui sont bloqués, afin de situer l'effort d'investissement.*

- **CA1** Étant donné le tableau de bord, quand il s'affiche, alors je vois le nombre total de projets et le nombre de projets achevés.
- **CA2** Étant donné des projets achevés, quand le total est non nul, alors le taux de réalisation est affiché en pourcentage.
- **CA3** Étant donné des projets bloqués, quand ils existent, alors leur nombre apparaît dans l'indicateur correspondant.

### US-DASH-03 — Identifier les projets en retard

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-DASH-07, SP-DASH-13

*En tant que responsable de portefeuille, je veux connaître les projets hors délai contractuel, afin d'engager des actions correctives.*

- **CA1** Étant donné un projet en cours dont la date de démarrage augmentée de la durée contractuelle est passée, quand le tableau de bord est calculé, alors ce projet est compté en retard.
- **CA2** Étant donné un projet achevé ou annulé, quand sa fin contractuelle est dépassée, alors il n'est pas compté en retard.
- **CA3** Étant donné un projet sans date de démarrage ou sans durée, quand il est évalué, alors il n'est jamais compté en retard.

### US-DASH-04 — Suivre la consommation des crédits

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-DASH-10, SP-FIN-19, SP-FIN-22

*En tant que gestionnaire financier, je veux connaître la part des crédits consommée, afin d'anticiper les besoins de financement.*

- **CA1** Étant donné un périmètre de projets, quand l'indicateur s'affiche, alors il présente le rapport entre crédits consommés et coût actualisé.
- **CA2** Étant donné un coût actualisé nul, quand l'indicateur est calculé, alors le taux n'est pas présenté comme une consommation nulle.
- **CA3** Étant donné un projet dont les paiements sont saisis, quand l'indicateur est calculé, alors les paiements détaillés sont pris en compte.

### US-DASH-05 — Consulter le solde provisoire des projets achevés

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-DASH-11, SP-FIN-24

*En tant que gestionnaire financier, je veux estimer les sommes non payées sur les projets achevés non clôturés, afin de préparer la clôture.*

- **CA1** Étant donné un projet achevé non clôturé, quand l'indicateur est calculé, alors le solde est le coût actualisé diminué des paiements.
- **CA2** Étant donné un projet non achevé, quand l'indicateur est calculé, alors son solde n'entre pas dans le total.

### US-DASH-06 — Consulter le reliquat définitif

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-DASH-12, SP-FIN-25

*En tant que gestionnaire financier, je veux connaître les ressources non consommées des projets clôturés, afin d'alimenter la réflexion sur les réaffectations.*

- **CA1** Étant donné un projet achevé et clôturé financièrement, quand l'indicateur est calculé, alors le reliquat est la différence entre ressources réalisées et paiements.
- **CA2** Étant donné un projet non clôturé, quand l'indicateur est calculé, alors il n'est pas inclus dans le reliquat définitif.

### US-DASH-07 — Explorer un indicateur en détail

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-DASH-14, SP-DASH-15, SP-DASH-16, SP-DASH-17, SP-DASH-18

*En tant qu'utilisateur, je veux ouvrir la liste des projets derrière un indicateur, afin de passer du constat à l'action.*

- **CA1** Étant donné l'indicateur « en retard », quand je clique dessus, alors la liste des projets concernés s'affiche avec leur code, leur intitulé et leur montant.
- **CA2** Étant donné l'indicateur « reliquat définitif », quand je l'ouvre, alors seuls les projets dont le reliquat est strictement positif apparaissent.
- **CA3** Étant donné une liste ouverte, quand je clique sur un projet, alors sa fiche s'ouvre.
- **CA4** Étant donné une liste ouverte, quand je la referme, alors je reste sur le tableau de bord.

### US-DASH-08 — Examiner la répartition des projets par année

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-DASH-19, SP-DASH-20

*En tant que décideur, je veux voir le nombre de projets et l'avancement moyen par année, afin de comparer les générations successives.*

- **CA1** Étant donné le graphique annuel, quand il s'affiche, alors chaque année présente le nombre de projets et l'avancement physique moyen.
- **CA2** Étant donné une année du graphique, quand je clique dessus, alors le filtre global prend cette valeur.

### US-DASH-09 — Analyser la structure de financement

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-DASH-21, SP-DASH-22

*En tant que décideur, je veux visualiser le poids de chaque source de financement, afin de mesurer la dépendance du portefeuille.*

- **CA1** Étant donné le graphique des sources, quand il s'affiche, alors six sources sont distinguées : autofinancement, emprunt, aides exceptionnelles, aides non affectées, aides affectées, autres sources.
- **CA2** Étant donné une part affichée, quand je clique dessus, alors la liste des projets dont le montant correspondant est positif s'ouvre.

### US-DASH-10 — Analyser la répartition par état opérationnel

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-DASH-23, SP-DASH-24

*En tant que décideur, je veux connaître la répartition des projets par état, afin d'évaluer la maturité du portefeuille.*

- **CA1** Étant donné le graphique des états, quand il s'affiche, alors les cinq états sont représentés.
- **CA2** Étant donné un état affiché, quand je clique dessus, alors la liste des projets correspondants s'ouvre.

### US-DASH-11 — Suivre les crédits par famille d'investissement

**Rôle** : administrateur, technique · **Priorité** : moyenne · **Exigences** : SP-DASH-25, SP-DASH-26, SP-DASH-27, SP-DASH-28

*En tant que responsable technique, je veux comparer les crédits actualisés par famille et par catégorie, afin d'orienter la programmation.*

- **CA1** Étant donné le graphique par famille, quand il s'affiche, alors trois familles apparaissent et l'infrastructure est détaillée en quatre catégories.
- **CA2** Étant donné une famille, quand j'observe sa carte de synthèse, alors j'y lis le montant, la part et le nombre de projets.
- **CA3** Étant donné les courbes annuelles, quand je les lis, alors les montants ne sont pas cumulés d'une année sur l'autre.
- **CA4** Étant donné une catégorie, quand je clique dessus, alors la liste des projets correspondants s'ouvre.

### US-DASH-12 — Repérer les projets faiblement consommés

**Rôle** : administrateur, financier · **Priorité** : moyenne · **Exigences** : SP-DASH-29, SP-DASH-30, SP-DASH-31

*En tant que gestionnaire, je veux identifier les projets non clôturés dont la consommation est faible, afin de détecter les retards d'exécution financière.*

- **CA1** Étant donné le graphique des crédits par année, quand il s'affiche, alors je vois les montants alloués, les montants consommés et le taux correspondant.
- **CA2** Étant donné une année de ce graphique, quand je clique dessus, alors la liste présente les projets non clôturés dont le taux de consommation est inférieur ou égal à 25 %.
- **CA3** Étant donné un projet clôturé à faible consommation, quand la liste est construite, alors il n'y figure pas.

### US-DASH-13 — Comprendre la classification des projets hérités

**Rôle** : administrateur, technique · **Priorité** : moyenne · **Exigences** : SP-DASH-32, SP-DASH-33, SP-DASH-34, SP-DASH-35

*En tant que responsable technique, je veux que les anciens projets soient classés automatiquement, afin que les analyses par famille restent justes.*

- **CA1** Étant donné un projet sans famille renseignée, quand son chapitre ou son paragraphe correspond à une catégorie connue, alors il est rattaché à cette famille dans les restitutions.
- **CA2** Étant donné un projet non classable, quand le graphique s'affiche, alors il est regroupé sous « projets sans classification » avec son nombre et ses crédits.
- **CA3** Étant donné un projet reclassé, quand j'ouvre sa fiche, alors aucune famille n'a été écrite sur le projet.

### US-DASH-14 — Consulter les points de vigilance

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-DASH-36, SP-DASH-37, SP-DASH-38

*En tant que décideur, je veux une liste courte des situations à traiter, afin de préparer une réunion.*

- **CA1** Étant donné des projets bloqués, quand la liste s'affiche, alors chacun apparaît avec son motif de blocage.
- **CA2** Étant donné un projet en cours sans suivi, quand la liste s'affiche, alors il est signalé.
- **CA3** Étant donné plus de quatorze signaux, quand la liste s'affiche, alors seuls les quatorze premiers sont présentés.

---

## 2. Portefeuille de projets

### US-PROJ-01 — Rechercher un projet

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-PROJ-01, SP-PROJ-02

*En tant qu'utilisateur, je veux retrouver un projet par son code, son intitulé ou son chapitre, afin d'y accéder rapidement.*

- **CA1** Étant donné la liste des projets, quand je saisis un fragment de code, alors seuls les projets correspondants restent affichés.
- **CA2** Étant donné une recherche, quand je saisis une partie d'intitulé, alors la recherche porte aussi sur l'intitulé et le chapitre.

### US-PROJ-02 — Filtrer la liste des projets

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-PROJ-03

*En tant qu'utilisateur, je veux filtrer par année, état et chapitre, afin de cibler un sous-ensemble.*

- **CA1** Étant donné la liste, quand je choisis une année, alors seuls les projets de cette année sont affichés.
- **CA2** Étant donné un état sélectionné, quand la liste se recalcule, alors elle ne contient que les projets de cet état.
- **CA3** Étant donné plusieurs filtres combinés, quand ils sont appliqués, alors tous doivent être satisfaits simultanément.

### US-PROJ-03 — Créer un projet

**Rôle** : administrateur · **Priorité** : haute · **Exigences** : SP-PROJ-06, SP-PROJ-07, SP-PROJ-08, SP-PROJ-09, SP-PROJ-17, SP-PROJ-18, SP-PROJ-19

*En tant qu'administrateur, je veux enregistrer un nouveau projet, afin de l'intégrer au portefeuille.*

- **CA1** Étant donné le formulaire complet, quand je valide, alors le projet est créé et reçoit un code `PM-AAAA-NNNN` séquentiel pour son année.
- **CA2** Étant donné une année non renseignée, quand je valide, alors l'année courante est appliquée.
- **CA3** Étant donné un état non choisi, quand je valide, alors le projet est créé à l'état « non démarré ».
- **CA4** Étant donné une création réussie, quand j'ouvre l'historique du projet, alors l'événement de création y figure.

### US-PROJ-04 — Refuser une création incomplète

**Rôle** : administrateur · **Priorité** : haute · **Exigences** : SP-PROJ-07, SP-PROJ-10, SP-PROJ-16

*En tant qu'administrateur, je veux être empêché de créer un projet incomplet, afin de garantir la qualité des données.*

- **CA1** Étant donné un intitulé vide, quand je valide, alors la création est refusée avec un message explicite.
- **CA2** Étant donné un montant initial négatif, quand je valide, alors la création est refusée.
- **CA3** Étant donné l'absence de responsable principal, quand je valide, alors la création est refusée.
- **CA4** Étant donné un responsable désactivé, quand je valide, alors la création est refusée.

### US-PROJ-05 — Respecter la nomenclature budgétaire à la création

**Rôle** : administrateur · **Priorité** : haute · **Exigences** : SP-PROJ-11, SP-PROJ-12

*En tant qu'administrateur, je veux que le chapitre et le paragraphe soient cohérents, afin que le classement budgétaire reste fiable.*

- **CA1** Étant donné l'absence de chapitre, quand je valide, alors la création est refusée.
- **CA2** Étant donné un chapitre inactif ou non reconnu comme chapitre, quand je valide, alors la création est refusée.
- **CA3** Étant donné un paragraphe appartenant à un autre chapitre, quand je valide, alors la création est refusée.
- **CA4** Étant donné un paragraphe facultatif laissé vide, quand je valide, alors la création est acceptée.

### US-PROJ-06 — Classer un projet par famille d'investissement

**Rôle** : administrateur · **Priorité** : haute · **Exigences** : SP-PROJ-13, SP-PROJ-14, SP-PROJ-15

*En tant qu'administrateur, je veux classer chaque projet dans une famille et, si nécessaire, une catégorie, afin d'alimenter les analyses par nature d'investissement.*

- **CA1** Étant donné la famille « infrastructure », quand je valide sans catégorie, alors la création est refusée.
- **CA2** Étant donné une famille autre qu'infrastructure, quand je fournis une catégorie détaillée, alors la création est refusée.
- **CA3** Étant donné une famille inactive, quand je valide, alors la création est refusée.

### US-PROJ-07 — Supprimer un projet

**Rôle** : administrateur · **Priorité** : moyenne · **Exigences** : SP-PROJ-20, SP-PROJ-21, SP-PROJ-22, SP-PROJ-23, SP-PROJ-24

*En tant qu'administrateur, je veux supprimer un projet créé par erreur, afin de nettoyer le portefeuille.*

- **CA1** Étant donné un projet sans reliquat ni réaffectation, quand je le supprime, alors le projet et ses données liées disparaissent de l'application.
- **CA2** Étant donné un projet référencé par un reliquat, quand je le supprime, alors l'opération est refusée.
- **CA3** Étant donné une suppression réussie, quand je consulte le journal d'audit, alors l'opération y figure avec le code et l'intitulé.

### US-PROJ-08 — Modifier un projet selon mon profil

**Rôle** : administrateur, technique, financier · **Priorité** : haute · **Exigences** : SP-PROJ-25, SP-PROJ-26, SP-PROJ-27, SP-PROJ-28

*En tant qu'utilisateur habilité, je veux modifier uniquement les données de mon domaine, afin que chacun reste dans son périmètre.*

- **CA1** Étant donné le profil technique, quand j'enregistre une donnée financière, alors l'opération est refusée et le champ refusé est nommé.
- **CA2** Étant donné le profil financier, quand j'enregistre une donnée technique, alors l'opération est refusée.
- **CA3** Étant donné une modification réussie, quand j'ouvre l'historique, alors seules les valeurs réellement changées y figurent avec l'ancienne et la nouvelle valeur.
- **CA4** Étant donné le profil technique, quand je tente de modifier l'intitulé ou le type de procédure, alors l'opération est refusée.

### US-PROJ-09 — Localiser un projet sur la carte

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-SIG-15

*En tant qu'utilisateur, je veux ouvrir la carte sur un projet précis, afin de voir sa situation géographique.*

- **CA1** Étant donné la liste des projets, quand je choisis « localiser sur la carte », alors la carte s'ouvre centrée sur les objets de ce projet.
- **CA2** Étant donné un projet sans objet cartographique, quand je demande la localisation, alors la carte s'ouvre sur la commune sans objet sélectionné.

### US-PROJ-10 — Savoir qu'un projet est en retard

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-DASH-07

*En tant qu'utilisateur, je veux voir dans la liste les projets hors délai, afin de repérer les situations critiques sans ouvrir chaque fiche.*

- **CA1** Étant donné un projet dont la fin contractuelle est dépassée, quand la liste s'affiche, alors son état est signalé visuellement.
- **CA2** Étant donné un projet achevé, quand la liste s'affiche, alors il n'est pas signalé en retard.

### US-PROJ-11 — Consulter le détail d'un projet

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-FICH-01, SP-FICH-05

*En tant qu'utilisateur, je veux ouvrir la fiche d'un projet, afin d'en consulter la synthèse.*

- **CA1** Étant donné la liste, quand je clique sur un projet, alors sa fiche s'ouvre sur la vue générale.
- **CA2** Étant donné la vue générale, quand elle s'affiche, alors j'y lis le code, l'intitulé, l'année, l'état, le résumé technique et financier et le statut de clôture.

### US-PROJ-12 — Conserver un historique complet des modifications

**Rôle** : administrateur · **Priorité** : moyenne · **Exigences** : SP-TRA-01, SP-TRA-03

*En tant qu'administrateur, je veux retrouver qui a modifié quoi et quand, afin d'assurer la traçabilité.*

- **CA1** Étant donné une modification de champ, quand j'ouvre l'historique, alors l'auteur, la date et les deux valeurs apparaissent.
- **CA2** Étant donné plusieurs modifications, quand l'historique s'affiche, alors les événements sont ordonnés du plus récent au plus ancien.

### US-PROJ-13 — Naviguer dans une liste longue

**Rôle** : tous les profils · **Priorité** : basse · **Exigences** : SP-PROJ-05

*En tant qu'utilisateur, je veux parcourir l'ensemble des projets, afin de ne pas perdre les projets les plus anciens.*

- **CA1** Étant donné un portefeuille de plus de mille projets, quand j'affiche la liste, alors je suis informé que l'affichage est limité.
- **CA2** Étant donné le plafond atteint, quand je filtre par année, alors les projets de cette année redeviennent accessibles.

### US-PROJ-14 — Créer un projet sans doublon de code

**Rôle** : administrateur · **Priorité** : haute · **Exigences** : SP-PROJ-17

*En tant qu'administrateur, je veux que deux créations simultanées ne produisent jamais le même code, afin d'éviter toute ambiguïté.*

- **CA1** Étant donné deux créations lancées au même moment sur la même année, quand elles aboutissent, alors deux codes distincts sont attribués.
- **CA2** Étant donné un projet supprimé, quand je crée un nouveau projet la même année, alors le numéro suivant est attribué sans réutilisation du code supprimé.

---

## 3. Fiche projet

### US-FICH-01 — Naviguer entre les onglets de la fiche

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-FICH-02, SP-FICH-03, SP-FICH-04

*En tant qu'utilisateur, je veux passer d'un volet à l'autre de la fiche, afin d'accéder à l'information utile selon mon domaine.*

- **CA1** Étant donné une fiche ouverte, quand je clique sur un onglet autorisé, alors son contenu s'affiche sans rechargement de la fiche.
- **CA2** Étant donné le profil financier, quand j'ouvre une fiche, alors l'onglet technique n'est pas proposé.
- **CA3** Étant donné le profil technique, quand j'ouvre une fiche, alors l'onglet financier n'est pas proposé.

### US-FICH-02 — Lire la synthèse d'un projet

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-FICH-05, SP-FICH-06, SP-FICH-07, SP-FICH-08, SP-FICH-09

*En tant qu'utilisateur, je veux une vue générale consolidée, afin de comprendre la situation du projet en quelques secondes.*

- **CA1** Étant donné un projet démarré et réceptionné provisoirement, quand la vue générale s'affiche, alors l'année de réalisation est déduite de ces deux dates.
- **CA2** Étant donné une réception provisoire et une durée de garantie, quand la vue s'affiche, alors la fin de garantie est calculée.
- **CA3** Étant donné une réception définitive, quand la vue s'affiche, alors l'échéance de clôture est fixée à trois mois après cette date.
- **CA4** Étant donné un projet non réceptionné, quand la vue s'affiche, alors les dates calculées restent vides plutôt que renseignées à une valeur arbitraire.

### US-FICH-03 — Affecter les responsables d'un projet

**Rôle** : administrateur · **Priorité** : haute · **Exigences** : SP-FICH-10, SP-FICH-11

*En tant qu'administrateur, je veux désigner le responsable principal et le surveillant, afin de clarifier les responsabilités.*

- **CA1** Étant donné la fiche d'un projet, quand j'affecte un responsable principal, alors l'affectation est enregistrée et historisée.
- **CA2** Étant donné une affectation existante, quand je la remplace, alors l'ancien et le nouveau responsable figurent dans l'historique.
- **CA3** Étant donné un compte inactif, quand je tente de l'affecter, alors l'opération est refusée.

### US-FICH-04 — Comprendre le statut de clôture

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-CLOT-01, SP-CLOT-29, SP-CLOT-40

*En tant qu'utilisateur, je veux lire un statut de clôture explicite, afin de savoir ce qu'il reste à faire.*

- **CA1** Étant donné un marché sans réception provisoire, quand la fiche s'affiche, alors le statut indique « réception provisoire à renseigner ».
- **CA2** Étant donné un type de procédure non reconnu, quand la fiche s'affiche, alors le statut signale que la procédure est à vérifier.

### US-FICH-05 — Accéder aux pièces depuis la fiche

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-DOC-01, SP-DOC-15, SP-DOC-16

*En tant qu'utilisateur, je veux consulter les pièces du projet depuis sa fiche, afin de vérifier les justificatifs sans changer d'écran.*

- **CA1** Étant donné la fiche technique, quand je l'ouvre, alors les pièces techniques sont listées.
- **CA2** Étant donné le profil financier, quand j'ouvre la fiche, alors les pièces financières sont listées et les pièces techniques restent inaccessibles.

### US-FICH-06 — Revenir au contexte après la carte

**Rôle** : tous les profils · **Priorité** : basse · **Exigences** : SP-SIG-16

*En tant qu'utilisateur, je veux revenir à la fiche après avoir consulté la carte, afin de poursuivre mon travail.*

- **CA1** Étant donné une fiche projet, quand j'ouvre la carte puis que je reviens, alors la fiche du même projet est réaffichée.
- **CA2** Étant donné la liste des projets, quand j'ouvre la carte puis que je reviens, alors la liste réapparaît avec la même position de défilement.

---

## 4. Suivi technique

### US-SUIV-01 — Enregistrer un suivi de chantier

**Rôle** : administrateur, technique · **Priorité** : haute · **Exigences** : SP-SUIV-06, SP-SUIV-07, SP-SUIV-08, SP-SUIV-10, SP-SUIV-12

*En tant que technicien, je veux saisir l'avancement constaté, afin que la fiche reflète la réalité du chantier.*

- **CA1** Étant donné un suivi daté, quand je l'enregistre, alors l'avancement, l'étape et l'état du projet sont mis à jour.
- **CA2** Étant donné un suivi sans date, quand je valide, alors l'enregistrement est refusé.
- **CA3** Étant donné un suivi enregistré, quand j'observe la fiche, alors la date de dernière mise à jour correspond à la date du suivi.

### US-SUIV-02 — Signaler un blocage

**Rôle** : administrateur, technique · **Priorité** : haute · **Exigences** : SP-SUIV-08, SP-SUIV-10, SP-DASH-37

*En tant que technicien, je veux déclarer un blocage avec son motif et l'action corrective, afin que la situation soit visible au tableau de bord.*

- **CA1** Étant donné un suivi avec motif de blocage et état « bloqué », quand je l'enregistre, alors le projet apparaît dans les projets bloqués du tableau de bord.
- **CA2** Étant donné une date de reprise prévue, quand je l'enregistre, alors elle apparaît dans les points de vigilance.
- **CA3** Étant donné une action corrective, quand je l'enregistre, alors elle est restituée dans la fiche.

### US-SUIV-03 — Joindre un procès-verbal ou des photos

**Rôle** : administrateur, technique · **Priorité** : haute · **Exigences** : SP-SUIV-16, SP-SUIV-17, SP-SUIV-18, SP-SUIV-19, SP-SUIV-20

*En tant que technicien, je veux joindre les pièces de la réunion de chantier, afin de disposer des preuves dans le dossier.*

- **CA1** Étant donné dix pièces conformes, quand je les envoie, alors elles sont rattachées au suivi.
- **CA2** Étant donné onze pièces, quand je les envoie, alors l'envoi est refusé.
- **CA3** Étant donné une pièce de vingt et un mégaoctets, quand je l'envoie, alors elle est refusée.
- **CA4** Étant donné une pièce dont le contenu ne correspond pas au format annoncé, quand je l'envoie, alors elle est refusée.
- **CA5** Étant donné des photos jointes, quand je consulte le suivi, alors elles apparaissent en vignettes.

### US-SUIV-04 — Consulter l'historique des suivis

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-SUIV-15

*En tant qu'utilisateur, je veux relire les suivis successifs, afin de reconstituer l'évolution du chantier.*

- **CA1** Étant donné plusieurs suivis, quand j'ouvre la fiche technique, alors ils sont listés du plus récent au plus ancien.
- **CA2** Étant donné un suivi ancien, quand je l'ouvre, alors ses pièces jointes restent accessibles.

### US-SUIV-05 — Comprendre un échec partiel d'envoi

**Rôle** : administrateur, technique · **Priorité** : moyenne · **Exigences** : SP-SUIV-23

*En tant que technicien, je veux être averti si mes pièces n'ont pas été enregistrées, afin de ne pas croire le dossier complet.*

- **CA1** Étant donné un suivi enregistré mais un envoi de pièces en échec, quand l'opération se termine, alors le suivi est conservé et un message signale l'échec des pièces.
- **CA2** Étant donné ce cas, quand je rouvre le suivi, alors il ne contient aucune pièce jointe partielle.

### US-SUIV-06 — Actualiser la fiche sans perdre de données

**Rôle** : administrateur, technique · **Priorité** : moyenne · **Exigences** : SP-SUIV-11

*En tant que technicien, je veux qu'un champ laissé vide ne détruise pas l'information existante, afin d'éviter les pertes involontaires.*

- **CA1** Étant donné un projet avec un motif de blocage enregistré, quand j'enregistre un suivi sans motif, alors le motif existant est conservé.
- **CA2** Étant donné un champ renseigné dans le suivi, quand je l'enregistre avec une nouvelle valeur, alors la valeur du projet est remplacée.

### US-SUIV-07 — Modifier la fiche technique

**Rôle** : administrateur, technique · **Priorité** : haute · **Exigences** : SP-SUIV-01, SP-SUIV-02, SP-SUIV-03, SP-PROJ-26

*En tant que technicien, je veux mettre à jour les dates et durées du projet, afin que le calendrier reste exact.*

- **CA1** Étant donné la fiche technique, quand je modifie la durée contractuelle, alors la fin contractuelle et le comptage des retards en tiennent compte.
- **CA2** Étant donné la fiche technique, quand je modifie la réception provisoire, alors la fin de garantie est recalculée.
- **CA3** Étant donné le profil technique, quand je tente de modifier une donnée financière, alors l'opération est refusée.

### US-SUIV-08 — Distinguer le suivi du projet

**Rôle** : administrateur · **Priorité** : basse · **Exigences** : SP-SUIV-13, SP-SUIV-14

*En tant qu'administrateur, je veux qu'un suivi et la mise à jour du projet soient indissociables, afin de ne jamais avoir de fiche incohérente.*

- **CA1** Étant donné un échec d'enregistrement du suivi, quand l'opération se termine, alors aucune valeur du projet n'a changé.
- **CA2** Étant donné un suivi réussi, quand je consulte l'historique, alors un événement de suivi y figure.

---

## 5. Financement

### US-FIN-01 — Renseigner le plan de financement

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-FIN-01, SP-FIN-02, SP-FIN-32, SP-FIN-33

*En tant que gestionnaire financier, je veux détailler les sources de financement, afin de connaître la structure réelle de chaque projet.*

- **CA1** Étant donné un projet nouvellement créé, quand j'ouvre sa fiche financière, alors je peux saisir les six sources de financement.
- **CA2** Étant donné des montants saisis, quand j'enregistre, alors les montants sont conservés à trois décimales.
- **CA3** Étant donné la création d'un projet, quand je valide le formulaire, alors seuls le montant initial et le coût actualisé sont demandés.

### US-FIN-02 — Qualifier les autres sources

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-FIN-06, SP-FIN-07, SP-FIN-08

*En tant que gestionnaire financier, je veux préciser la nature des autres financements, afin de savoir si un consentement de bailleur sera nécessaire.*

- **CA1** Étant donné un projet sans qualification, quand j'ouvre sa fiche, alors l'origine affichée est « à qualifier ».
- **CA2** Étant donné une origine choisie, quand j'enregistre, alors seule une valeur active du référentiel est acceptée.
- **CA3** Étant donné une valeur hors référentiel, quand je l'enregistre, alors l'opération est refusée.

### US-FIN-03 — Identifier le bailleur des fonds transférés

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-FIN-09, SP-FIN-10

*En tant que gestionnaire financier, je veux nommer le bailleur, afin que le consentement puisse être sollicité lors d'une réaffectation.*

- **CA1** Étant donné des autres sources positives et une origine « fonds transféré », quand j'enregistre sans nom de bailleur, alors l'opération est refusée.
- **CA2** Étant donné un nom de bailleur de plus de deux cents caractères, quand j'enregistre, alors l'opération est refusée.
- **CA3** Étant donné une origine « autre source non transférée », quand j'enregistre sans bailleur, alors l'opération est acceptée.

### US-FIN-04 — Enregistrer un paiement

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-FIN-12, SP-FIN-13, SP-FIN-14

*En tant que gestionnaire financier, je veux enregistrer chaque paiement, afin que la consommation des crédits soit exacte.*

- **CA1** Étant donné un paiement daté et d'un montant positif, quand je l'enregistre, alors il apparaît dans la liste des paiements du projet.
- **CA2** Étant donné un montant nul ou négatif, quand je valide, alors l'enregistrement est refusé.
- **CA3** Étant donné une date absente, quand je valide, alors l'enregistrement est refusé.

### US-FIN-05 — Joindre les justificatifs d'un paiement

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-FIN-15, SP-FIN-28, SP-FIN-29, SP-FIN-31

*En tant que gestionnaire financier, je veux joindre plusieurs pièces à un paiement, afin de constituer un dossier probant.*

- **CA1** Étant donné un paiement existant, quand j'y joins deux pièces conformes, alors les deux figurent dans la bibliothèque.
- **CA2** Étant donné une pièce de plus de vingt mégaoctets, quand je l'envoie, alors elle est refusée.
- **CA3** Étant donné une pièce dont le contenu ne correspond pas au format, quand je l'envoie, alors elle est refusée.

### US-FIN-06 — Supprimer un paiement erroné

**Rôle** : administrateur, financier · **Priorité** : moyenne · **Exigences** : SP-FIN-16, SP-FIN-17, SP-FIN-18

*En tant que gestionnaire financier, je veux corriger une saisie de paiement, afin que les totaux restent justes.*

- **CA1** Étant donné un paiement saisi par erreur, quand je le supprime, alors le total des crédits consommés diminue d'autant.
- **CA2** Étant donné un paiement supprimé, quand j'ouvre l'historique, alors la suppression est tracée avec le montant, la date et la référence.
- **CA3** Étant donné un paiement rattaché à un autre projet, quand je tente de le supprimer, alors l'opération est refusée.

### US-FIN-07 — Comprendre le calcul des crédits consommés

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-FIN-19, SP-FIN-20, SP-FIN-21

*En tant que gestionnaire financier, je veux que la consommation reflète les paiements réels, afin d'éviter les doubles comptages.*

- **CA1** Étant donné un projet sans paiement détaillé et doté d'un cumul historique, quand le total est calculé, alors le cumul historique est utilisé.
- **CA2** Étant donné un projet avec un premier paiement détaillé, quand le total est recalculé, alors seuls les paiements détaillés comptent.
- **CA3** Étant donné un projet avec plusieurs paiements, quand le total est calculé, alors il égale la somme des paiements.

### US-FIN-08 — Lire les taux de consommation et d'absorption

**Rôle** : administrateur, financier · **Priorité** : moyenne · **Exigences** : SP-FIN-22, SP-FIN-23, SP-FIN-27

*En tant que gestionnaire financier, je veux comparer consommation et ressources réalisées, afin de détecter les écarts.*

- **CA1** Étant donné un coût actualisé renseigné, quand j'affiche la fiche, alors le taux de consommation apparaît.
- **CA2** Étant donné des ressources réalisées renseignées, quand j'affiche la fiche, alors le taux d'absorption apparaît.
- **CA3** Étant donné un dénominateur nul, quand j'affiche la fiche, alors aucun taux n'est présenté comme nul.

### US-FIN-09 — Connaître le solde d'un projet achevé

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-FIN-24, SP-FIN-26

*En tant que gestionnaire financier, je veux voir le solde restant dû, afin de préparer le règlement final.*

- **CA1** Étant donné un projet achevé non clôturé, quand j'affiche sa fiche, alors le solde provisoire est présenté.
- **CA2** Étant donné un projet non achevé, quand j'affiche sa fiche, alors aucun solde provisoire n'est présenté.

### US-FIN-10 — Connaître le reliquat d'un projet clôturé

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-FIN-25, SP-DASH-12

*En tant que gestionnaire financier, je veux voir les ressources non consommées d'un projet clôturé, afin d'envisager une réaffectation.*

- **CA1** Étant donné un projet achevé et clôturé, quand j'affiche sa fiche, alors le reliquat définitif est présenté.
- **CA2** Étant donné un projet clôturé dont les ressources égalent les paiements, quand j'affiche la fiche, alors le reliquat est nul.

### US-FIN-11 — Consulter les pièces financières

**Rôle** : administrateur, financier, consultation · **Priorité** : moyenne · **Exigences** : SP-DOC-15, SP-DOC-16, SP-FIN-30

*En tant qu'utilisateur habilité, je veux consulter les pièces financières, afin de contrôler les justificatifs.*

- **CA1** Étant donné le profil consultation seule, quand j'ouvre la fiche financière, alors les pièces et justificatifs sont visibles sans action de modification.
- **CA2** Étant donné le profil technique, quand j'ouvre une fiche, alors les pièces financières ne sont pas accessibles.

### US-FIN-12 — Suivre les montants d'adjudication

**Rôle** : administrateur, financier · **Priorité** : moyenne · **Exigences** : SP-FIN-01, SP-REL-18

*En tant que gestionnaire financier, je veux voir le montant adjugé et le complément utilisé sur la fiche, afin de comprendre l'écart entre programmation et exécution.*

- **CA1** Étant donné un reliquat après adjudication enregistré, quand j'ouvre la fiche financière, alors le montant adjugé et le complément utilisé reflètent l'enregistrement.
- **CA2** Étant donné un montant adjugé absent, quand j'ouvre la fiche, alors le champ est présenté comme non renseigné.

---

## 6. Clôture financière

### US-CLOT-01 — Savoir ce qui manque pour clôturer

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-CLOT-01, SP-FICH-09

*En tant qu'utilisateur, je veux un statut de clôture sans ambiguïté, afin de savoir quelle pièce ou date manque.*

- **CA1** Étant donné un marché en période de garantie, quand j'affiche la fiche, alors le statut l'indique explicitement.
- **CA2** Étant donné un marché dont la garantie est expirée sans réception définitive, quand j'affiche la fiche, alors le statut demande d'enregistrer la réception définitive.

### US-CLOT-02 — Clôturer une consultation

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-CLOT-20, SP-CLOT-22, SP-CLOT-25, SP-CLOT-26

*En tant que gestionnaire financier, je veux clôturer une consultation en saisissant sa date de clôture, afin de solder les petits projets.*

- **CA1** Étant donné une consultation avec un dernier paiement au 10 mars, quand je saisis une clôture au 15 mars, alors le projet devient clôturé définitivement.
- **CA2** Étant donné la même consultation, quand je saisis une clôture au 5 mars, alors l'opération est refusée.
- **CA3** Étant donné une date de clôture vide, quand je valide, alors l'opération est refusée.

### US-CLOT-03 — Interdire la clôture simplifiée sur un marché

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-CLOT-21

*En tant que gestionnaire financier, je veux que la clôture simplifiée reste réservée aux consultations, afin de ne pas contourner la procédure des marchés.*

- **CA1** Étant donné un projet de type marché, quand je tente la clôture simplifiée, alors l'opération est refusée avec un motif explicite.

### US-CLOT-04 — Déterminer la date de règlement d'une consultation

**Rôle** : administrateur, financier · **Priorité** : moyenne · **Exigences** : SP-CLOT-08, SP-CLOT-23, SP-CLOT-24

*En tant que gestionnaire financier, je veux que la date du dernier paiement soit reprise automatiquement, afin d'éviter les erreurs de saisie.*

- **CA1** Étant donné plusieurs paiements, quand je clôture, alors la date retenue est celle du paiement le plus récent.
- **CA2** Étant donné aucun paiement détaillé mais une date de règlement enregistrée, quand je clôture, alors cette date est reprise.
- **CA3** Étant donné aucune date disponible, quand je clôture, alors la saisie d'une date de paiement est exigée.

### US-CLOT-05 — Vérifier la cohérence des réceptions d'un marché

**Rôle** : administrateur, technique · **Priorité** : haute · **Exigences** : SP-CLOT-15, SP-CLOT-16

*En tant que responsable technique, je veux être alerté d'une réception définitive prématurée, afin de corriger la date.*

- **CA1** Étant donné une réception définitive antérieure à la fin de garantie, quand j'affiche la fiche, alors le statut signale l'incohérence.
- **CA2** Étant donné cette situation, quand j'observe le statut de clôture, alors le projet n'est pas considéré comme clôturé.

### US-CLOT-06 — Détecter les clôtures en retard

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-CLOT-17, SP-DASH-09

*En tant que gestionnaire financier, je veux repérer les projets dont le délai de clôture est dépassé, afin de les traiter en priorité.*

- **CA1** Étant donné une réception définitive il y a plus de trois mois sans clôture, quand le tableau de bord s'affiche, alors le projet est compté dans les clôtures dépassées.
- **CA2** Étant donné un projet clôturé, quand le tableau de bord s'affiche, alors il n'est pas compté.

### US-CLOT-07 — Comprendre la durée de garantie applicable

**Rôle** : administrateur, technique · **Priorité** : moyenne · **Exigences** : SP-CLOT-04, SP-CLOT-05, SP-CLOT-06

*En tant que responsable technique, je veux que la garantie par défaut soit appliquée, afin de ne pas saisir une valeur systématiquement.*

- **CA1** Étant donné un marché sans durée de garantie saisie, quand la fiche s'affiche, alors la durée retenue est de douze mois.
- **CA2** Étant donné une consultation sans durée saisie, quand la fiche s'affiche, alors la durée retenue est nulle.
- **CA3** Étant donné une durée saisie de six mois, quand la fiche s'affiche, alors six mois sont retenus.

### US-CLOT-08 — Tracer la clôture

**Rôle** : administrateur · **Priorité** : moyenne · **Exigences** : SP-CLOT-27

*En tant qu'administrateur, je veux retrouver l'auteur et la date d'une clôture, afin d'en justifier l'origine.*

- **CA1** Étant donné une clôture réalisée, quand j'ouvre l'historique du projet, alors l'événement de clôture figure avec son auteur.
- **CA2** Étant donné une clôture réalisée, quand j'ouvre le journal d'audit, alors l'opération y est enregistrée.

---

## 7. Reliquats et réaffectations

### US-REL-01 — Enregistrer un reliquat après adjudication

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-08, SP-REL-10, SP-REL-11, SP-REL-18

*En tant que gestionnaire financier, je veux constater l'écart entre programmation et adjudication, afin de savoir quelle somme reste mobilisable.*

- **CA1** Étant donné un projet de 100 000 DT adjugé à 80 000 DT, quand j'enregistre, alors le reliquat de 20 000 DT est constitué.
- **CA2** Étant donné un montant adjugé supérieur au montant initial, quand j'enregistre, alors l'opération est refusée.
- **CA3** Étant donné un montant initial nul, quand j'enregistre, alors l'opération est refusée.
- **CA4** Étant donné un enregistrement réussi, quand j'ouvre la fiche financière, alors le montant adjugé est à jour.

### US-REL-02 — Réemployer une partie du reliquat pour le projet

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-12, SP-REL-13, SP-REL-14

*En tant que gestionnaire financier, je veux indiquer la part du reliquat réutilisée par le projet, afin de ne pas la considérer comme disponible.*

- **CA1** Étant donné un reliquat de 20 000 DT et un complément de 5 000 DT, quand j'enregistre, alors la part disponible est de 15 000 DT.
- **CA2** Étant donné un complément supérieur au reliquat, quand j'enregistre, alors l'opération est refusée.
- **CA3** Étant donné un complément négatif, quand j'enregistre, alors l'opération est refusée.

### US-REL-03 — Décider de conserver ou de libérer

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-15, SP-REL-22, SP-REL-34

*En tant que gestionnaire financier, je veux choisir le devenir du reliquat, afin de refléter la décision du conseil.*

- **CA1** Étant donné la décision « conserver » et un projet non réceptionné, quand j'enregistre, alors le reliquat est au statut « réservé ».
- **CA2** Étant donné la décision « conserver » et un projet réceptionné provisoirement, quand j'enregistre, alors le reliquat est immédiatement disponible.
- **CA3** Étant donné une décision non reconnue, quand j'enregistre, alors l'opération est refusée.

### US-REL-04 — Justifier une libération immédiate

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-16, SP-REL-34

*En tant que gestionnaire financier, je veux exiger le procès-verbal du conseil, afin qu'aucune libération ne soit décidée sans base légale.*

- **CA1** Étant donné la décision « libérer » sans référence de procès-verbal, quand j'enregistre, alors l'opération est refusée.
- **CA2** Étant donné la décision « libérer » avec une date incomplète, quand j'enregistre, alors l'opération est refusée.
- **CA3** Étant donné la décision « libérer » avec référence et date complètes, quand j'enregistre, alors le reliquat est disponible et la référence est conservée.

### US-REL-05 — Libérer automatiquement après réception provisoire

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-22, SP-REL-23, SP-REL-24, SP-REL-25

*En tant que gestionnaire financier, je veux que le reliquat réservé devienne disponible dès la réception provisoire, afin de ne pas oublier de le mobiliser.*

- **CA1** Étant donné un reliquat réservé, quand le projet reçoit une réception provisoire puis que j'actualise le registre, alors le reliquat passe à « disponible ».
- **CA2** Étant donné ce reliquat libéré, quand j'observe sa fiche, alors le motif de libération est « réception provisoire ».
- **CA3** Étant donné un reliquat déjà libéré, quand j'actualise à nouveau, alors la date de libération initiale est conservée.

### US-REL-06 — Produire les reliquats définitifs

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-27, SP-REL-28, SP-REL-29, SP-REL-30

*En tant que gestionnaire financier, je veux générer les reliquats des projets clôturés, afin de disposer des sommes réaffectables.*

- **CA1** Étant donné un projet achevé et clôturé dont les ressources dépassent les paiements, quand j'actualise, alors un reliquat définitif est créé au statut « disponible ».
- **CA2** Étant donné un projet non clôturé, quand j'actualise, alors aucun reliquat définitif n'est créé pour lui.
- **CA3** Étant donné un projet clôturé dont les ressources sont inférieures aux paiements, quand j'actualise, alors aucun reliquat n'est créé.

### US-REL-07 — Rejouer l'actualisation sans doublon

**Rôle** : administrateur, financier · **Priorité** : moyenne · **Exigences** : SP-REL-31, SP-REL-32

*En tant que gestionnaire financier, je veux pouvoir relancer l'actualisation sans risque, afin de ne pas dupliquer les reliquats.*

- **CA1** Étant donné une première actualisation ayant créé trois reliquats, quand je relance, alors aucun nouveau reliquat n'est créé.
- **CA2** Étant donné une actualisation, quand elle se termine, alors le nombre de reliquats créés est indiqué.

### US-REL-08 — Choisir une source dans le registre

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-03, SP-REL-35, SP-REL-36, SP-REL-37, SP-REL-38

*En tant que gestionnaire financier, je veux voir les reliquats disponibles et leur statut, afin de sélectionner une source à réaffecter.*

- **CA1** Étant donné un reliquat partiellement réaffecté, quand j'affiche le registre, alors le montant disponible restant est visible.
- **CA2** Étant donné un reliquat réservé, quand j'affiche le registre, alors il ne peut pas être choisi comme source de réaffectation.

### US-REL-09 — Créer un lot de réaffectation

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-39, SP-REL-40, SP-REL-42, SP-REL-43, SP-REL-44

*En tant que gestionnaire financier, je veux enregistrer une décision de réaffectation, afin de financer un autre projet avec un reliquat.*

- **CA1** Étant donné une référence et une date de procès-verbal avec une affectation valide, quand j'enregistre, alors le lot est créé avec une référence `REA-AAAA-XXXXXXXX`.
- **CA2** Étant donné l'absence de procès-verbal, quand j'enregistre, alors l'opération est refusée.
- **CA3** Étant donné un lot sans affectation, quand j'enregistre, alors l'opération est refusée.
- **CA4** Étant donné un montant négatif sur une ligne, quand j'enregistre, alors l'opération est refusée.

### US-REL-10 — Respecter le disponible de la source

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-45, SP-REL-46

*En tant que gestionnaire financier, je veux être empêché d'affecter plus que le disponible, afin de ne pas créer de déficit.*

- **CA1** Étant donné un disponible de 15 000 DT, quand j'affecte 15 000 DT, alors le lot est accepté.
- **CA2** Étant donné le même disponible, quand j'affecte 15 001 DT, alors le lot est refusé.
- **CA3** Étant donné deux lignes sur la même source totalisant plus que le disponible, quand j'enregistre, alors le lot est refusé.

### US-REL-11 — Interdire l'auto-bénéfice

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-47

*En tant que gestionnaire financier, je veux éviter qu'un projet se finance lui-même avec son propre reliquat, afin d'éviter une opération sans effet.*

- **CA1** Étant donné un reliquat du projet A, quand je choisis le projet A comme bénéficiaire, alors la ligne est refusée.
- **CA2** Étant donné un reliquat du projet A, quand je choisis le projet B, alors la ligne est acceptée.

### US-REL-12 — Obtenir le consentement du bailleur

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-48, SP-REL-49

*En tant que gestionnaire financier, je veux exiger le consentement du bailleur pour les fonds transférés, afin de respecter les conditions de financement.*

- **CA1** Étant donné une source portant un fonds transféré, quand j'affecte sans nom de bailleur, alors l'opération est refusée.
- **CA2** Étant donné la même source, quand j'affecte sans référence de consentement, alors l'opération est refusée.
- **CA3** Étant donné la même source, quand j'affecte sans date de consentement, alors l'opération est refusée.
- **CA4** Étant donné la même source avec les trois informations, quand j'enregistre, alors l'affectation est acceptée et le consentement est conservé.

### US-REL-13 — Mettre à jour les sources après affectation

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-51, SP-REL-52, SP-REL-06

*En tant que gestionnaire financier, je veux que le disponible diminue à chaque affectation, afin que le registre reste exact.*

- **CA1** Étant donné un disponible de 20 000 DT et une affectation de 8 000 DT, quand j'enregistre, alors le disponible devient 12 000 DT et le statut « partiellement réaffecté ».
- **CA2** Étant donné une affectation égale au disponible, quand j'enregistre, alors le statut devient « totalement réaffecté ».
- **CA3** Étant donné un lot enregistré, quand j'affiche les indicateurs du registre, alors seuls les montants encore disponibles sont comptabilisés.

### US-REL-14 — Joindre le procès-verbal d'un lot

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-REL-55, SP-REL-56, SP-REL-57, SP-REL-58

*En tant que gestionnaire financier, je veux joindre le procès-verbal du conseil, afin de justifier la réaffectation.*

- **CA1** Étant donné un lot créé, quand je joins un PDF conforme, alors le procès-verbal devient téléchargeable depuis la liste des lots.
- **CA2** Étant donné une pièce de plus de vingt mégaoctets, quand je la joins, alors elle est refusée.
- **CA3** Étant donné un utilisateur en consultation seule, quand il ouvre la liste des lots, alors il peut télécharger le procès-verbal.

### US-REL-15 — Être informé d'un échec de dépôt du procès-verbal

**Rôle** : administrateur, financier · **Priorité** : moyenne · **Exigences** : SP-REL-59, SP-REL-61

*En tant que gestionnaire financier, je veux savoir qu'un lot existe sans procès-verbal, afin de ne pas considérer le dossier complet.*

- **CA1** Étant donné un lot créé et un dépôt de procès-verbal en échec, quand l'opération se termine, alors un message indique que le lot existe sans pièce.
- **CA2** Étant donné ce lot, quand j'affiche la liste, alors la mention « fichier non joint » est visible.

### US-REL-16 — Consulter le registre sans droit de gestion

**Rôle** : technique, consultation · **Priorité** : moyenne · **Exigences** : SP-REL-04, SP-REL-05

*En tant qu'utilisateur non gestionnaire, je veux consulter les reliquats et les lots, afin de comprendre l'origine des financements.*

- **CA1** Étant donné le profil consultation seule, quand j'ouvre le registre, alors je vois les sources, les statuts et les lots.
- **CA2** Étant donné le profil technique, quand j'ouvre le registre, alors les actions d'enregistrement ne sont pas proposées et une tentative est refusée.

---

## 8. Documents

### US-DOC-01 — Déposer une pièce technique

**Rôle** : administrateur, technique · **Priorité** : haute · **Exigences** : SP-DOC-01, SP-DOC-02, SP-DOC-03, SP-DOC-07

*En tant que technicien, je veux classer une pièce dans le dossier technique, afin de constituer l'archive du projet.*

- **CA1** Étant donné un type actif du référentiel technique, quand je dépose une pièce avec un intitulé, alors elle apparaît dans les pièces techniques du projet.
- **CA2** Étant donné un type inexistant ou inactif, quand je dépose, alors l'opération est refusée.
- **CA3** Étant donné le profil financier, quand il tente un dépôt technique, alors l'opération est refusée.

### US-DOC-02 — Déposer une pièce financière

**Rôle** : administrateur, financier · **Priorité** : haute · **Exigences** : SP-DOC-01, SP-DOC-08

*En tant que gestionnaire financier, je veux archiver les pièces financières, afin de justifier les montants engagés.*

- **CA1** Étant donné un type actif du référentiel financier, quand je dépose une pièce, alors elle apparaît dans les pièces financières du projet.
- **CA2** Étant donné le profil technique, quand il tente un dépôt financier, alors l'opération est refusée.

### US-DOC-03 — Respecter l'unicité par type

**Rôle** : administrateur, technique, financier · **Priorité** : moyenne · **Exigences** : SP-DOC-06, SP-DOC-11

*En tant que gestionnaire, je veux une seule pièce par type, afin d'éviter les doublons contradictoires.*

- **CA1** Étant donné une pièce déjà déposée pour un type, quand je dépose une seconde pièce du même type, alors l'opération est refusée.
- **CA2** Étant donné une pièce à remplacer, quand je supprime l'ancienne puis dépose la nouvelle, alors le remplacement est accepté.

### US-DOC-04 — Refuser une pièce non conforme

**Rôle** : tous les profils déposants · **Priorité** : haute · **Exigences** : SP-DOC-04, SP-DOC-05

*En tant que gestionnaire, je veux que seules les pièces lisibles et au bon format soient acceptées, afin de garantir la qualité de l'archive.*

- **CA1** Étant donné un fichier de vingt et un mégaoctets, quand je le dépose, alors il est refusé.
- **CA2** Étant donné un fichier dont le contenu ne correspond pas à son extension, quand je le dépose, alors il est refusé.
- **CA3** Étant donné un fichier PDF de dix mégaoctets, quand je le dépose, alors il est accepté.

### US-DOC-05 — Supprimer une pièce erronée

**Rôle** : administrateur, responsable de rubrique · **Priorité** : moyenne · **Exigences** : SP-DOC-09, SP-DOC-10

*En tant que responsable de rubrique, je veux retirer une pièce erronée, afin de la remplacer par la bonne version.*

- **CA1** Étant donné une pièce technique, quand le profil financier tente de la supprimer, alors l'opération est refusée.
- **CA2** Étant donné une suppression autorisée, quand elle est réalisée, alors la pièce disparaît et l'opération est historisée.

### US-DOC-06 — Retrouver une pièce dans la bibliothèque

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-DOC-12, SP-DOC-13, SP-DOC-14, SP-DOC-18

*En tant qu'utilisateur, je veux rechercher une pièce par projet, année ou type, afin de la retrouver sans parcourir chaque fiche.*

- **CA1** Étant donné une recherche par code de projet, quand je filtre, alors seules les pièces de ce projet apparaissent.
- **CA2** Étant donné un filtre par type, quand je l'applique, alors seules les pièces de ce type apparaissent.
- **CA3** Étant donné les justificatifs de paiement, quand j'affiche la bibliothèque, alors ils apparaissent sous le libellé « Justificatif de paiement ».

### US-DOC-07 — Apercevoir une pièce sans la télécharger

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-DOC-17

*En tant qu'utilisateur, je veux prévisualiser une pièce, afin de vérifier rapidement son contenu.*

- **CA1** Étant donné une pièce PDF, quand je clique sur son aperçu, alors elle s'affiche dans l'écran.
- **CA2** Étant donné une pièce image, quand je clique sur son aperçu, alors l'image s'affiche.
- **CA3** Étant donné un format non prévisualisable, quand je clique, alors un téléchargement est proposé.

### US-DOC-08 — Respecter la confidentialité des rubriques

**Rôle** : technique, financier · **Priorité** : haute · **Exigences** : SP-DOC-15, SP-DOC-16, SP-DOC-19

*En tant que responsable de rubrique, je veux que ma rubrique ne soit visible que par les profils concernés, afin de respecter la séparation des domaines.*

- **CA1** Étant donné le profil technique, quand j'ouvre la bibliothèque, alors je ne vois que les pièces techniques.
- **CA2** Étant donné le profil financier, quand j'ouvre la bibliothèque, alors je ne vois que les pièces financières et les justificatifs.
- **CA3** Étant donné les pièces jointes à un suivi, quand j'ouvre la bibliothèque, alors elles n'y figurent pas.

---

## 9. Cartographie

### US-SIG-01 — Localiser un projet sur la carte

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-SIG-01, SP-SIG-14, SP-SIG-15

*En tant qu'utilisateur, je veux retrouver un projet sur la carte, afin de visualiser sa situation.*

- **CA1** Étant donné la carte ouverte, quand je recherche un projet par son code, alors ses objets sont mis en évidence.
- **CA2** Étant donné un projet sélectionné, quand je demande la localisation, alors la carte se centre sur ses objets.

### US-SIG-02 — Dessiner un objet rattaché à un projet

**Rôle** : administrateur, technique · **Priorité** : moyenne · **Exigences** : SP-SIG-03, SP-SIG-04, SP-SIG-05, SP-SIG-08, SP-SIG-10

*En tant que technicien, je veux tracer l'emprise d'un projet, afin d'illustrer sa localisation.*

- **CA1** Étant donné un projet sélectionné, quand je dessine une surface et lui donne un nom, alors l'objet est enregistré et rattaché au projet.
- **CA2** Étant donné aucun projet sélectionné, quand je tente de dessiner, alors l'action est empêchée.
- **CA3** Étant donné un nom vide, quand je valide, alors l'enregistrement est refusé.
- **CA4** Étant donné une géométrie invalide, quand je valide, alors l'enregistrement est refusé.

### US-SIG-03 — Distinguer les objets par icône et couleur

**Rôle** : administrateur, technique · **Priorité** : basse · **Exigences** : SP-SIG-06, SP-SIG-07

*En tant que technicien, je veux choisir une icône et une couleur pour un point, afin de rendre la carte lisible.*

- **CA1** Étant donné un point, quand je choisis une catégorie d'icône, alors la carte affiche l'icône correspondante.
- **CA2** Étant donné une couleur choisie, quand j'enregistre, alors le point est affiché avec cette couleur.

### US-SIG-04 — Filtrer les objets affichés

**Rôle** : tous les profils · **Priorité** : basse · **Exigences** : SP-SIG-12, SP-SIG-13

*En tant qu'utilisateur, je veux filtrer les objets, afin de me concentrer sur un projet ou une forme.*

- **CA1** Étant donné plusieurs projets cartographiés, quand je filtre sur un projet, alors seuls ses objets restent visibles.
- **CA2** Étant donné un objet listé, quand je le survole, alors il est mis en évidence sur la carte.

### US-SIG-05 — Modifier ou supprimer un objet

**Rôle** : administrateur, technique · **Priorité** : moyenne · **Exigences** : SP-SIG-09, SP-SIG-11

*En tant que technicien, je veux corriger un tracé erroné, afin que la carte reste juste.*

- **CA1** Étant donné un objet existant, quand je le modifie, alors la modification est historisée dans la fiche projet.
- **CA2** Étant donné un objet supprimé, quand j'ouvre l'historique, alors la suppression y figure.
- **CA3** Étant donné le profil financier, quand il tente une suppression, alors l'opération est refusée.

### US-SIG-06 — Choisir le fond de carte

**Rôle** : tous les profils · **Priorité** : basse · **Exigences** : SP-SIG-02

*En tant qu'utilisateur, je veux changer de fond de carte, afin de mieux situer les objets.*

- **CA1** Étant donné la carte ouverte, quand je choisis l'image satellitaire, alors le fond est remplacé sans perdre les objets affichés.
- **CA2** Étant donné trois fonds disponibles, quand je les parcours, alors chacun s'affiche correctement.

---

## 10. Paramétrage

### US-PAR-01 — Ajouter une valeur de référentiel

**Rôle** : administrateur · **Priorité** : moyenne · **Exigences** : SP-PAR-12, SP-PAR-13, SP-PAR-14

*En tant qu'administrateur, je veux enrichir les listes de choix, afin d'adapter l'application aux pratiques du service.*

- **CA1** Étant donné un code et un libellé valides, quand j'ajoute une valeur, alors elle est disponible dans la liste concernée.
- **CA2** Étant donné un code déjà utilisé dans la rubrique, quand j'ajoute, alors l'opération est refusée.
- **CA3** Étant donné un libellé français vide, quand j'ajoute, alors l'opération est refusée.

### US-PAR-02 — Rattacher un paragraphe à un chapitre

**Rôle** : administrateur · **Priorité** : moyenne · **Exigences** : SP-PAR-15

*En tant qu'administrateur, je veux rattacher chaque paragraphe à un chapitre, afin de garder une nomenclature cohérente.*

- **CA1** Étant donné un chapitre actif, quand j'ajoute un paragraphe rattaché, alors le rattachement est conservé.
- **CA2** Étant donné aucun chapitre actif sélectionné, quand j'ajoute un paragraphe, alors l'opération est refusée.

### US-PAR-03 — Protéger les valeurs système

**Rôle** : administrateur · **Priorité** : haute · **Exigences** : SP-PAR-16, SP-PAR-17, SP-PAR-18

*En tant qu'administrateur, je veux que les valeurs structurantes restent disponibles, afin de ne pas casser l'application.*

- **CA1** Étant donné un état opérationnel, quand je tente de le désactiver, alors l'opération est refusée.
- **CA2** Étant donné une valeur système de la nomenclature budgétaire, quand je tente de la désactiver, alors l'opération est refusée.
- **CA3** Étant donné un chapitre ayant des paragraphes actifs, quand je tente de le désactiver, alors l'opération est refusée jusqu'à désactivation des paragraphes.

### US-PAR-04 — Désactiver une valeur devenue inutile

**Rôle** : administrateur · **Priorité** : moyenne · **Exigences** : SP-PAR-19, SP-PAR-22

*En tant qu'administrateur, je veux retirer une valeur des listes sans perdre l'historique, afin de conserver la cohérence des données passées.*

- **CA1** Étant donné une valeur désactivée, quand un autre profil ouvre un formulaire, alors la valeur n'est plus proposée.
- **CA2** Étant donné une valeur désactivée, quand l'administrateur consulte le paramétrage, alors elle reste visible.
- **CA3** Étant donné une valeur utilisée par un projet, quand je tente de la supprimer, alors aucune suppression n'est proposée.

### US-PAR-05 — Consulter l'historique du paramétrage

**Rôle** : administrateur · **Priorité** : basse · **Exigences** : SP-PAR-20, SP-PAR-21

*En tant qu'administrateur, je veux savoir qui a modifié un référentiel, afin d'expliquer un changement de comportement.*

- **CA1** Étant donné une modification de libellé, quand j'ouvre l'historique, alors l'ancienne et la nouvelle valeur apparaissent.
- **CA2** Étant donné plus de trois cents opérations, quand j'ouvre l'historique, alors les trois cents plus récentes sont présentées.

### US-PAR-06 — Comprendre l'effet d'un ajout sur la création de projet

**Rôle** : administrateur · **Priorité** : moyenne · **Exigences** : SP-PAR-25, SP-PAR-26

*En tant qu'administrateur, je veux qu'un chapitre ajouté soit immédiatement utilisable, afin de ne pas avoir à contourner l'application.*

- **CA1** Étant donné un chapitre ajouté et actif, quand j'ouvre le formulaire de création, alors ce chapitre est sélectionnable.
- **CA2** Étant donné un paragraphe ajouté et rattaché, quand je choisis son chapitre, alors il est sélectionnable.

---

## 11. Comptes utilisateurs

### US-CPT-01 — Créer un compte

**Rôle** : administrateur · **Priorité** : haute · **Exigences** : SP-CPT-01, SP-CPT-03, SP-CPT-06, SP-CPT-07

*En tant qu'administrateur, je veux ouvrir un accès à un agent, afin qu'il utilise l'application avec son profil.*

- **CA1** Étant donné un nom, un identifiant, un mot de passe conforme et un profil, quand je crée le compte, alors l'agent peut s'authentifier immédiatement.
- **CA2** Étant donné un profil inconnu, quand je crée le compte, alors l'opération est refusée.

### US-CPT-02 — Imposer un mot de passe robuste

**Rôle** : administrateur · **Priorité** : haute · **Exigences** : SP-CPT-04

*En tant qu'administrateur, je veux un mot de passe d'au moins douze caractères, afin de limiter les accès non autorisés.*

- **CA1** Étant donné un mot de passe de onze caractères, quand je crée le compte, alors l'opération est refusée.
- **CA2** Étant donné un mot de passe de douze caractères, quand je crée le compte, alors l'opération est acceptée.

### US-CPT-03 — Garantir l'unicité des identifiants

**Rôle** : administrateur · **Priorité** : moyenne · **Exigences** : SP-CPT-05

*En tant qu'administrateur, je veux éviter deux comptes homonymes, afin de préserver la traçabilité des actions.*

- **CA1** Étant donné un identifiant existant, quand je crée un second compte, alors l'opération est refusée avec un message explicite.

### US-CPT-04 — Consulter la liste des comptes

**Rôle** : administrateur · **Priorité** : basse · **Exigences** : SP-CPT-02

*En tant qu'administrateur, je veux lister les comptes et leurs profils, afin de vérifier les accès existants.*

- **CA1** Étant donné plusieurs comptes, quand j'ouvre la page, alors chacun apparaît avec son nom, son identifiant, son profil et son état.
- **CA2** Étant donné un compte désactivé, quand j'ouvre la page, alors il apparaît comme inactif.

---

## 12. Mode réunion

### US-REU-01 — Présenter le portefeuille en séance

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-REU-01, SP-REU-03, SP-REU-04

*En tant qu'animateur de réunion, je veux une vue de synthèse filtrable, afin de présenter l'état du portefeuille sans manipulation risquée.*

- **CA1** Étant donné le tableau de bord, quand je lance le mode réunion, alors une page de synthèse s'affiche.
- **CA2** Étant donné un filtre d'année, quand je l'applique, alors les indicateurs se recalculent.
- **CA3** Étant donné le mode réunion, quand je le quitte, alors je reviens au tableau de bord.

### US-REU-02 — Approfondir un indicateur en séance

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-REU-05

*En tant qu'animateur, je veux ouvrir la liste derrière un indicateur, afin de répondre aux questions des participants.*

- **CA1** Étant donné un indicateur du mode réunion, quand je clique dessus, alors la liste des projets concernés s'affiche.

### US-REU-03 — Garantir l'absence de modification

**Rôle** : administrateur · **Priorité** : haute · **Exigences** : SP-REU-08, SP-REU-09

*En tant qu'administrateur, je veux que la séance ne puisse pas altérer les données, afin d'éviter une fausse manipulation en public.*

- **CA1** Étant donné le mode réunion, quand je parcours les écrans, alors aucune action de modification n'est disponible.
- **CA2** Étant donné une fiche ouverte depuis le mode réunion, quand je suis habilité, alors je retrouve les actions de mon profil.

### US-REU-04 — Conserver les filtres pendant le défilement

**Rôle** : tous les profils · **Priorité** : basse · **Exigences** : SP-REU-02

*En tant qu'animateur, je veux garder l'en-tête visible, afin de filtrer sans remonter la page.*

- **CA1** Étant donné une page longue, quand je défile, alors l'en-tête et les filtres restent visibles.

### US-REU-05 — Comparer les chapitres budgétaires

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-REU-06, SP-REU-07

*En tant que décideur, je veux voir l'évolution par chapitre, afin d'orienter les arbitrages budgétaires.*

- **CA1** Étant donné le mode réunion, quand j'affiche les graphiques, alors l'évolution par chapitre est présentée.
- **CA2** Étant donné les listes annuelles, quand je les parcours, alors chaque année regroupe ses projets.

---

## 13. Rapports

### US-RAP-01 — Générer un rapport de portefeuille

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-RAP-01, SP-RAP-02, SP-RAP-10

*En tant que responsable, je veux produire un rapport imprimable, afin de le diffuser en réunion ou au conseil.*

- **CA1** Étant donné des filtres choisis, quand je génère le rapport, alors il reprend ces filtres en en-tête.
- **CA2** Étant donné un rapport généré, quand je l'imprime, alors la mise en page reste lisible au format A4.

### US-RAP-02 — Disposer des sections attendues

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-RAP-03, SP-RAP-04

*En tant que destinataire, je veux un rapport structuré, afin de retrouver les informations dans un ordre stable.*

- **CA1** Étant donné un rapport généré, quand je le parcours, alors les sections annoncées sont présentes dans l'ordre prévu.
- **CA2** Étant donné la section volume d'investissement, quand je la lis, alors le coût initial et le coût actualisé sont distingués.

### US-RAP-03 — Éviter les comparaisons trompeuses

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-RAP-05

*En tant que destinataire, je veux que la comparaison trimestrielle n'apparaisse que si elle est fondée, afin de ne pas tirer de conclusion erronée.*

- **CA1** Étant donné des suivis sur le trimestre courant et le précédent, quand je génère le rapport, alors la comparaison trimestrielle apparaît.
- **CA2** Étant donné des suivis sur un seul trimestre, quand je génère le rapport, alors la comparaison n'apparaît pas.

### US-RAP-04 — Ne jamais inventer une donnée

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-RAP-06

*En tant que destinataire, je veux distinguer une donnée absente d'une donnée nulle, afin de ne pas interpréter un vide comme un zéro.*

- **CA1** Étant donné un projet sans montant renseigné, quand le rapport est généré, alors la valeur est présentée comme non renseignée.

### US-RAP-05 — Repérer les projets à risque

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-RAP-07

*En tant que décideur, je veux une liste des projets à risque, afin de cibler les arbitrages.*

- **CA1** Étant donné un projet bloqué, quand le rapport est généré, alors il figure parmi les projets à risque.
- **CA2** Étant donné un écart de vingt points entre avancement physique et consommation financière, quand le rapport est généré, alors le projet est signalé.
- **CA3** Étant donné un écart de dix-neuf points, quand le rapport est généré, alors le projet n'est pas signalé pour ce motif.

### US-RAP-06 — Lire le rapport en arabe

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-RAP-08, SP-RAP-09

*En tant que destinataire arabophone, je veux un rapport bilingue, afin de le diffuser sans retraitement.*

- **CA1** Étant donné le rapport généré, quand je le parcours, alors les intitulés sont présentés en français et en arabe.
- **CA2** Étant donné le rapport, quand je cherche un export tableur, alors aucune fonction de ce type n'est proposée.

---

## 14. Traçabilité

### US-TRA-01 — Suivre les modifications d'un projet

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-TRA-01, SP-TRA-02

*En tant qu'utilisateur, je veux consulter l'historique du projet, afin de comprendre son évolution.*

- **CA1** Étant donné un projet modifié plusieurs fois, quand j'ouvre l'historique, alors les événements apparaissent du plus récent au plus ancien.
- **CA2** Étant donné plus de cent événements, quand j'ouvre l'historique, alors les cent plus récents sont présentés.

### US-TRA-02 — Identifier l'auteur d'une opération

**Rôle** : administrateur · **Priorité** : haute · **Exigences** : SP-TRA-03, SP-TRV-11

*En tant qu'administrateur, je veux connaître l'auteur de chaque opération, afin d'assurer la responsabilité des saisies.*

- **CA1** Étant donné un paiement ajouté, quand j'ouvre l'historique, alors l'auteur et l'horodatage apparaissent.

### US-TRA-03 — Auditer l'ensemble de l'application

**Rôle** : administrateur · **Priorité** : moyenne · **Exigences** : SP-TRA-07, SP-TRA-09

*En tant qu'administrateur, je veux un journal global, afin de contrôler les opérations sensibles.*

- **CA1** Étant donné le journal d'audit, quand je l'ouvre, alors les deux cents dernières opérations sont présentées.
- **CA2** Étant donné le profil financier, quand il tente d'ouvrir le journal, alors l'accès est refusé.

### US-TRA-04 — Tracer les réaffectations

**Rôle** : administrateur · **Priorité** : moyenne · **Exigences** : SP-TRA-08

*En tant qu'administrateur, je veux retrouver les réaffectations dans le journal, afin d'en justifier l'usage.*

- **CA1** Étant donné un lot enregistré, quand j'ouvre le journal, alors l'opération y figure avec sa référence et son montant total.

### US-TRA-05 — Comprendre la portée de l'historique de projet

**Rôle** : administrateur · **Priorité** : basse · **Exigences** : SP-TRA-04

*En tant qu'administrateur, je veux savoir où chercher une information, afin de ne pas conclure à tort qu'une opération n'a pas eu lieu.*

- **CA1** Étant donné une réaffectation concernant un projet, quand j'ouvre l'historique de ce projet, alors elle n'y figure pas et reste consultable dans le registre.

---

## 15. Bilinguisme et règles transverses

### US-FMT-01 — Basculer l'interface en arabe

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-FMT-01, SP-FMT-02, SP-FMT-03, SP-FMT-04

*En tant qu'utilisateur arabophone, je veux travailler en arabe, afin d'utiliser l'application dans ma langue.*

- **CA1** Étant donné la langue française, quand je choisis l'arabe, alors l'interface s'affiche de droite à gauche avec les libellés arabes.
- **CA2** Étant donné l'arabe choisi, quand je me reconnecte sur le même poste, alors l'interface revient en arabe.
- **CA3** Étant donné un référentiel doté d'un libellé arabe, quand je suis en mode arabe, alors le libellé arabe est utilisé.

### US-FMT-02 — Lire des montants sans ambiguïté

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-FMT-06, SP-FMT-07

*En tant qu'utilisateur, je veux des montants et des dates au format attendu, afin d'éviter les erreurs d'interprétation.*

- **CA1** Étant donné un montant affiché, quand je le lis, alors il est exprimé en dinars avec trois décimales.
- **CA2** Étant donné une date affichée, quand je la lis, alors elle est présentée au jour près selon la référence horaire de Tunis.

### US-FMT-03 — Reconnaître les libellés d'état

**Rôle** : tous les profils · **Priorité** : moyenne · **Exigences** : SP-FMT-08

*En tant qu'utilisateur, je veux des états nommés de façon stable, afin de comparer les projets entre eux.*

- **CA1** Étant donné un projet en exécution, quand je consulte sa fiche, alors son état est présenté comme « en cours ».

### US-FMT-04 — Comprendre les formats de référence

**Rôle** : tous les profils · **Priorité** : basse · **Exigences** : SP-FMT-09

*En tant qu'utilisateur, je veux reconnaître immédiatement un code de projet ou de lot, afin de le citer sans erreur.*

- **CA1** Étant donné un code de projet, quand je le lis, alors il respecte le format `PM-AAAA-NNNN`.
- **CA2** Étant donné une référence de lot, quand je la lis, alors elle respecte le format `REA-AAAA-XXXXXXXX`.

### US-FMT-05 — Comprendre les invariants métier

**Rôle** : tous les profils · **Priorité** : haute · **Exigences** : SP-TRV-01, SP-TRV-06, SP-TRV-07, SP-TRV-08, SP-TRV-09

*En tant qu'utilisateur, je veux que les règles structurantes soient toujours appliquées, afin de faire confiance aux chiffres affichés.*

- **CA1** Étant donné un projet, quand j'ajoute une seconde pièce du même type, alors l'opération est refusée.
- **CA2** Étant donné une affectation supérieure au disponible, quand je l'enregistre, alors l'opération est refusée.
- **CA3** Étant donné un projet bénéficiaire de son propre reliquat, quand j'enregistre, alors l'opération est refusée.
- **CA4** Étant donné un fonds transféré sans consentement, quand j'enregistre, alors l'opération est refusée.

---

## 16. Synthèse par priorité

| Priorité | Nombre de récits | Domaines principalement concernés |
|---|---|---|
| Haute | 68 | Droits, calculs financiers, clôture, reliquats, suivi, documents |
| Moyenne | 44 | Restitutions, rapports, paramétrage, cartographie |
| Basse | 11 | Confort d'usage, plafonds, formats |
| **Total** | **123** | |

---

## 17. Constats d'audit impactant les récits

L'audit du 7 décembre 2026 (`docs/audit-application-web.md`) relève des comportements qui contredisent certains critères d'acceptation. **Aucun récit n'est réécrit** : les constats sont consignés pour arbitrage, avec leur écart de référence.

| Constat | Récits concernés | Critère contredit | Constat observé | Statut |
|---|---|---|---|---|
| F-01 | US-DASH-01, US-DASH-02, US-DASH-04, US-RAP-01 | Périmètre analysé | Tableau de bord à 40 projets, liste et rapports à 42 | CONFIRMED |
| F-02 | US-REU-01, US-REU-02 | CA1 des indicateurs | Cartes du mode réunion décalées par rapport à leurs libellés | CONFIRMED |
| F-05 | US-DASH-03 | CA1 du retard | « 2 sur 4 projets démarrés » alors que 15 projets non « Études » ont une date de démarrage | CONFIRMED |
| F-06 | US-PROJ-08 | CA4 des actions par profil | Actions « Nouveau projet » et « Modifier » visibles pour tous | CONFIRMED (`SP-ECR-02`) |
| F-07 | US-FIN-08 | CA3 du dénominateur nul | Taux d'absorption affiché à 0 % au lieu de masqué | REJECTED (`SP-ECR-26`) |
| F-08 | US-TRA-03 | CA1 du journal d'audit | Aucun écran d'audit alors que l'API répond | CONFIRMED (`SP-ECR-20`) |
| F-11 | US-RAP-02, US-RAP-06 | CA1 des sections et du bilinguisme | 8 sections, sans annexe ni arabe | CONFIRMED (`SP-ECR-21`) |
| F-12 | US-FMT-01 | CA1 de la langue | Libellé arabe affiché en interface française | REJECTED (`SP-ECR-27`) |
| F-15 | US-DASH-07 | CA2 du repli | 22 projets annoncés, 7 lignes affichées | CONFIRMED (`SP-ECR-22`) |
| F-16 | US-REU-05 | CA1 du chapitre | Évolution par catégorie au lieu du chapitre | CONFIRMED (`SP-ECR-23`) |
| F-17 | US-PAR-01, US-PAR-06 | CA1 du référentiel | Deux chapitres « Études » de codes différents | CONFIRMED (`SP-ECR-24`) |
| F-19, F-20 | US-PROJ-11 | CA2 de la vue générale | Champs et action « Résilier le marché » hors périmètre | PROPOSED (`SP-ECR-25`) |

**Règle de lecture.** Un constat `CONFIRMED` ne rend pas le critère obsolète : il signale que l'implémentation auditée ne le satisfait pas encore. Un constat `REJECTED` impose une correction. Un constat `PROPOSED` suppose une décision d'extension ou de retrait du périmètre.


