# Architecture technique

## Application de pilotage des projets d'investissement — Commune de Tataouine

| Rubrique | Valeur |
|---|---|
| Objet | Architecture cible de la solution, choix technologiques, contrats d'interface et déploiement |
| Statut | **Cible à réaliser** — le document décrit ce qui doit être construit, non l'existant |
| Documents liés | `docs/specification-fonctionnelle.md`, `docs/user-stories.md`, `docs/matrice-tests-fonctionnels.md` |
| Date | 1er décembre 2026 |
| Version | 1.0 |

---

## 0. Comment lire ce document

### 0.1 Portée

Ce document fixe la **stack technique** et la manière de la mettre en œuvre :

- **Next.js** pour l'interface ;
- **NestJS** pour le service métier ;
- **PostgreSQL** pour les données ;
- **Docker** pour l'exploitation.

Il précise aussi, au niveau du contrat, les échanges entre l'interface et le service métier, afin que les deux applications puissent être développées en parallèle sans ambiguïté.

### 0.2 Ce que le document ne couvre pas

| Sujet exclu | Raison |
|---|---|
| Règles métier | Elles sont intégralement décrites dans la spécification fonctionnelle |
| Plan de reprise de l'application existante | Le document décrit une cible, pas une migration |
| Budget, planning, organisation des équipes | Hors périmètre technique |
| Choix d'hébergement physique | Seules les contraintes de conteneurisation sont fixées |

### 0.3 Conventions

| Élément | Convention |
|---|---|
| Références fonctionnelles | `SP-<domaine>-<numéro>`, définies dans la spécification |
| Références de contrat | `API-<module>-<numéro>` |
| Schémas | `DTO-<nom>` |
| Codes d'erreur | majuscules séparées par des soulignés, préfixés par le domaine |
| Montants | chaînes décimales à trois chiffres après la virgule |
| Identifiants | chaînes de caractères, jamais des nombres |
| Dates | `AAAA-MM-JJ` ; horodatages au format ISO 8601 avec fuseau |
| Langue des identifiants techniques | anglais |
| Langue des messages utilisateur | français et arabe, résolus à l'affichage |

### 0.4 Exigences de plateforme

Les exigences `SP-TEC` de la spécification fonctionnelle renvoient à ce document. Toute décision contraire doit faire l'objet d'une décision explicite consignée en section 19.

### 0.5 Plan du document

| Partie | Sections | Contenu |
|---|---|---|
| Cadre | 1 à 4 | Principes, vue d'ensemble, choix technologiques, organisation du dépôt |
| Composants | 5 à 9 | Interface, service métier, données, stockage, sécurité |
| Contrats | 10 à 12 | Points d'entrée, schémas d'échange, erreurs |
| Données et exploitation | 13 à 17 | Tables, référentiels, formats, Docker, exploitation |
| Qualité | 18 à 20 | Tests, décisions ouvertes, annexes |
| Constats | 21 | État observé de l'implémentation auditée, écarts de contrat |

---

## 1. Objet et principes

### 1.1 Objectif de l'architecture

Permettre à deux équipes de travailler séparément — l'une sur l'interface, l'autre sur le métier — en garantissant que :

- les règles métier ne peuvent pas être contournées depuis l'interface ;
- les opérations financières sont atomiques ;
- les données restent cohérentes en cas d'erreur ;
- l'application se déploie et se restaure de façon reproductible.

### 1.2 Principes directeurs

| Réf. | Principe | Conséquence concrète |
|---|---|---|
| ARC-P1 | **Le métier appartient au service métier** | Aucun calcul de solde, de reliquat ou de statut de clôture n'est réalisé dans l'interface. |
| ARC-P2 | **Aucune confiance dans l'appelant** | Chaque opération revérifie le profil, la propriété de la ressource et la validité des données. |
| ARC-P3 | **Atomicité des opérations composées** | Un suivi et la mise à jour du projet, un lot et ses affectations, sont enregistrés ensemble ou pas du tout. |
| ARC-P4 | **Contrat explicite** | Toute donnée échangée est décrite par un schéma partagé et validé des deux côtés. |
| ARC-P5 | **Traçabilité systématique** | Toute écriture produit un événement d'historique et, pour les opérations sensibles, une ligne d'audit. |
| ARC-P6 | **Reproductibilité** | L'ensemble de la solution démarre par une commande unique sur un poste vierge. |
| ARC-P7 | **Séparation des pièces et des données** | Les fichiers ne sont jamais stockés dans la base. |
| ARC-P8 | **Bilinguisme natif** | Le français et l'arabe sont traités dès la conception, y compris le sens de lecture. |

### 1.3 Contraintes structurantes

| Réf. | Contrainte | Origine |
|---|---|---|
| ARC-C1 | Quatre profils : administrateur, technique, financier, consultation seule. | SP-ACT-01 |
| ARC-C2 | Séparation stricte des données techniques et financières. | SP-PROJ-26, SP-DOC-16 |
| ARC-C3 | Pièces limitées à 20 Mo, dix fichiers par envoi de suivi. | SP-SUIV-16, SP-SUIV-17 |
| ARC-C4 | Interface disponible en français et en arabe, avec sens de lecture inversé. | SP-FMT-01, SP-FMT-02 |
| ARC-C5 | Montants en dinars à trois décimales, dates selon la référence horaire de Tunis. | SP-FMT-06, SP-FMT-07 |
| ARC-C6 | Codes projet `PM-AAAA-NNNN` et références de lot `REA-AAAA-XXXXXXXX`, sans doublon. | SP-PROJ-17, SP-REL-42 |
| ARC-C7 | Volumétrie attendue : quelques centaines à quelques milliers de projets, plusieurs milliers de pièces. | Hypothèse d'exploitation |
| ARC-C8 | Déploiement sur un serveur unique, sans infrastructure distribuée. | Hypothèse d'exploitation |

---

## 2. Vue d'ensemble

### 2.1 Schéma des flux

```mermaid
flowchart LR
  U[Utilisateur<br/>navigateur] -->|HTTPS| P[Reverse proxy]
  P -->|"/"| W[Interface Next.js<br/>:3000]
  P -->|"/api"| A[Service métier NestJS<br/>:3001]
  W -->|appel interne<br/>session| A
  A -->|SQL| D[(PostgreSQL 16)]
  A -->|lecture/écriture| S[(Volume<br/>pièces)]
  A -->|journal| L[(Journaux<br/>stdout)]
```

### 2.2 Rôles des composants

| Composant | Rôle | Ne fait pas |
|---|---|---|
| Interface Next.js | Présentation, navigation, formulaires, rendu bilingue, appels au service métier | Aucun calcul métier, aucun accès direct aux données |
| Service métier NestJS | Règles, validation, autorisation, transactions, calculs, fichiers, audit | Aucun rendu graphique |
| PostgreSQL | Persistance, intégrité, contraintes, index | Aucune règle métier implicite non documentée |
| Reverse proxy | Terminaison TLS, routage, en-têtes de sécurité, limitation de débit | Aucune logique applicative |
| Volume de pièces | Stockage des fichiers | Aucun index, aucune recherche de contenu |

### 2.3 Flux d'une requête typique

1. Le navigateur adresse une requête au proxy en HTTPS.
2. Le proxy la transmet à l'interface si le chemin est une page, au service métier si le chemin commence par `/api`.
3. Le service métier identifie la session, vérifie le profil, valide la charge utile.
4. Il exécute l'opération dans une transaction si elle touche plusieurs enregistrements.
5. Il écrit l'événement d'historique et, le cas échéant, la ligne d'audit.
6. Il renvoie une réponse normalisée ; l'interface l'affiche dans la langue de l'utilisateur.

### 2.4 Découpage réseau

| Réseau | Contenu | Exposition |
|---|---|---|
| `edge` | Proxy | Ports 80 et 443 ouverts |
| `app` | Interface, service métier | Interne uniquement |
| `data` | Service métier, base de données | Interne uniquement, non routable |

Le proxy est le seul composant joignable depuis l'extérieur. La base de données n'expose aucun port hors du réseau `data`.

---

## 3. Choix technologiques

### 3.1 Tableau des choix

| Domaine | Technologie | Version cible | Justification |
|---|---|---|---|
| Langage | TypeScript | 5.6 ou supérieur, mode strict | Typage partagé entre interface et service, réduction des erreurs de contrat |
| Interface | Next.js, routeur applicatif | 15 | Rendu serveur, découpage par routes, internationalisation intégrée |
| Bibliothèque d'interface | React | 19 | Socle de Next.js |
| Service métier | NestJS | 11 | Modules par domaine, injection de dépendances, garde-fous déclaratifs |
| Base de données | PostgreSQL | 16 | Déjà le modèle de référence, contraintes riches, types numériques exacts |
| Accès aux données | Prisma | 6 | Schéma unique, migrations versionnées, types générés |
| Validation | class-validator et class-transformer | versions alignées sur NestJS | Validation déclarative des entrées, messages localisables |
| Conteneurisation | Docker et Docker Compose | Compose v2 | Déploiement reproductible, un seul serveur |
| Reverse proxy | Nginx | 1.27 | Terminaison TLS, en-têtes de sécurité, limitation de débit |
| Gestion des paquets | pnpm, espaces de travail | 9 | Monorepo léger, installation déterministe |
| Tests unitaires et d'intégration | Vitest, Testing Library, Supertest | versions courantes | Rapidité, compatibilité TypeScript |
| Tests de bout en bout | Playwright | version courante | Parcours réels dans un navigateur, y compris le sens de lecture arabe |
| Qualité | ESLint, Prettier | versions courantes | Homogénéité du code |

### 3.2 Justification des choix structurants

**Next.js plutôt qu'une interface purement cliente.** Le rendu serveur permet de ne jamais exposer les jetons de session au navigateur, de filtrer les données selon le profil avant l'envoi, et d'obtenir un premier affichage utilisable sur un poste modeste. Le routeur applicatif offre un découpage naturel par domaine fonctionnel.

**NestJS plutôt qu'un serveur minimal.** Les règles métier sont nombreuses et réparties en domaines identifiés. Les modules, les garde-fous et les intercepteurs permettent d'appliquer les principes `ARC-P1` à `ARC-P5` de façon homogène, sans répétition.

**PostgreSQL conservé.** Le modèle de données est déjà normalisé, contraint et éprouvé. Les types `numeric` garantissent l'exactitude des montants à trois décimales, ce qu'un type flottant ne permet pas.

**Prisma plutôt qu'un constructeur de requêtes.** Le schéma unique sert de référence, les migrations sont versionnées et rejouables, et les types générés alimentent le paquet de contrats partagé.

**Docker Compose plutôt qu'une orchestration distribuée.** Le contexte est un serveur unique pour une collectivité. Une orchestration de type Kubernetes apporterait une complexité sans bénéfice.

### 3.3 Choix écartés

| Choix | Motif du rejet |
|---|---|
| Interface monopage entièrement cliente | Expose la logique et les jetons, dégrade le premier affichage |
| Serveur métier sans structure modulaire | Rend les contrôles d'accès et la traçabilité difficiles à garantir |
| Base NoSQL | Les contraintes d'intégrité et les montants exacts sont centraux |
| Stockage des fichiers dans la base | Gonfle les sauvegardes et dégrade les performances |
| Orchestration Kubernetes | Surdimensionnée pour un serveur unique |

---

## 4. Organisation du dépôt

### 4.1 Arborescence

```
project-manager/
├── apps/
│   ├── web/                     # Interface Next.js
│   │   ├── src/
│   │   │   ├── app/             # Routes et pages
│   │   │   ├── components/      # Composants par domaine
│   │   │   ├── lib/             # Client du service métier, session, formats
│   │   │   ├── i18n/            # Dictionnaires français et arabe
│   │   │   └── styles/
│   │   ├── public/
│   │   ├── next.config.ts
│   │   └── package.json
│   └── api/                     # Service métier NestJS
│       ├── src/
│       │   ├── main.ts
│       │   ├── app.module.ts
│       │   ├── common/          # Transversal
│       │   └── modules/         # Un dossier par domaine
│       ├── prisma/
│       │   ├── schema.prisma
│       │   ├── migrations/
│       │   └── seed/
│       └── package.json
├── packages/
│   ├── contracts/               # Schémas d'échange, types, codes d'erreur
│   ├── config/                  # Configuration TypeScript et ESLint partagée
│   └── i18n/                    # Référentiels de libellés communs
├── infra/
│   ├── api/
│   │   └── Dockerfile
│   ├── web/
│   │   └── Dockerfile
│   ├── nginx/
│   │   └── default.conf
│   └── postgres/
│       └── init/
├── docs/
├── compose.yaml
├── pnpm-workspace.yaml
├── .env.example
└── README.md
```

### 4.2 Règle de dépendance

| Paquet | Peut dépendre de | Ne peut pas dépendre de |
|---|---|---|
| `apps/web` | `packages/contracts`, `packages/i18n`, `packages/config` | `apps/api`, `packages/db` |
| `apps/api` | `packages/contracts`, `packages/i18n`, `packages/config`, Prisma | `apps/web` |
| `packages/contracts` | rien | toute application |
| `packages/i18n` | rien | toute application |

L'absence de dépendance de l'interface vers le service métier est vérifiée automatiquement en intégration continue. Seul le paquet de contrats est partagé, ce qui garantit que les deux applications parlent le même langage sans se connaître.

### 4.3 Paquet de contrats

Il contient, et rien d'autre :

- les schémas de requête et de réponse, sous forme de types et de validateurs ;
- l'énumération des codes d'erreur métier ;
- les énumérations partagées : profils, états opérationnels, statuts de reliquat, types de source, sections documentaires ;
- les expressions régulières de format : code projet, référence de lot, date.

Il ne contient aucune règle de calcul : un solde se calcule dans le service métier, jamais dans le paquet partagé.

---

## 5. Architecture de l'interface

### 5.1 Principe

L'interface est une application Next.js à rendu serveur. Elle ne contient **aucune règle métier** : elle affiche ce que le service métier renvoie, transmet les saisies, et gère la navigation, la langue et l'ergonomie.

### 5.2 Arborescence des routes

| Chemin | Page | Profils | Rendu |
|---|---|---|---|
| `/login` | Connexion | public | Serveur |
| `/` | Redirection vers le tableau de bord ou la connexion | tous | Serveur |
| `/dashboard` | Tableau de bord | tous | Serveur + zones interactives |
| `/projects` | Liste des projets | tous | Serveur |
| `/projects/[code]` | Fiche projet, onglets | tous | Serveur + zones interactives |
| `/documents` | Bibliothèque documentaire | tous | Serveur + zones interactives |
| `/map` | Cartographie | tous | Client |
| `/residuals` | Registre des reliquats et lots | tous | Serveur + zones interactives |
| `/meeting` | Mode réunion | tous | Serveur + zones interactives |
| `/reports` | Générateur de rapports | tous | Serveur + zones interactives |
| `/settings` | Paramétrage | administrateur | Serveur + zones interactives |
| `/users` | Comptes utilisateurs | administrateur | Serveur + zones interactives |

Les accès non autorisés renvoient vers `/dashboard` sans afficher d'erreur technique.

> **Constat d'audit (7 décembre 2026).** L'implémentation auditée est une application monopage servie sur une URL unique, avec des sections pré-montées masquées et une fiche en boîte de dialogue. Les chemins ci-dessus ne sont donc pas des routes distinctes. Écart consigné en section 21.2 (`OBS-API-04`), sans modifier la cible.

### 5.3 Découpage des composants

| Dossier | Contenu |
|---|---|
| `components/layout` | Coquille applicative, navigation, sélecteur de langue, bandeau utilisateur |
| `components/dashboard` | Indicateurs, graphiques, zones de repli, listes de synthèse |
| `components/projects` | Liste, filtres, formulaire, onglets de fiche, entête de fiche |
| `components/follow-ups` | Formulaire de suivi, historique, galerie de pièces |
| `components/finance` | Bloc de financement, liste des paiements, justificatifs, soldes |
| `components/closeout` | Statut de clôture, formulaire de clôture simplifiée |
| `components/residuals` | Registre, formulaire d'adjudication, composition de lot, liste des lots |
| `components/documents` | Bibliothèque, filtres, aperçu |
| `components/gis` | Carte, outils de tracé, panneau latéral |
| `components/settings` | Référentiels, édition, historique |
| `components/shared` | Tableaux, badges, dialogues, champs, formatage |

### 5.4 Stratégie de rendu

| Situation | Choix | Motif |
|---|---|---|
| Affichage d'une liste ou d'une fiche | Composant serveur | Données prêtes à l'affichage, pas de chargement visible |
| Formulaire avec validation immédiate | Composant client | Réactivité |
| Carte et outils de tracé | Composant client | Dépend de l'API de cartographie du navigateur |
| Graphiques | Composant client | Interactions et animations |
| Action d'écriture | Action serveur | Évite d'exposer un point d'entrée d'écriture au navigateur |

### 5.5 Accès au service métier

L'interface n'appelle jamais le service métier depuis le navigateur. Le client interne `lib/api-client.ts` :

1. lit le cookie de session côté serveur ;
2. appelle le service métier sur le réseau interne avec ce cookie ;
3. normalise les erreurs en un objet `{ code, message, details }` ;
4. ne journalise jamais le cookie ni le mot de passe.

Cette disposition garantit que le service métier n'a pas besoin d'être exposé publiquement et que la logique d'autorisation reste en un seul endroit.

### 5.6 Session à l'écran

| Réf. | Règle |
|---|---|
| UI-S1 | Le cookie de session est `httpOnly`, `Secure` en production, `SameSite=Lax`, de portée `/`. |
| UI-S2 | Le nom de l'utilisateur et son profil sont lus côté serveur à chaque rendu. |
| UI-S3 | Une session expirée redirige vers `/login` avec un message neutre. |
| UI-S4 | Les éléments d'action non autorisés ne sont pas rendus, sans se substituer au contrôle serveur. |

### 5.7 Internationalisation

| Réf. | Règle |
|---|---|
| UI-I1 | La langue est portée par un cookie `pm_locale` valable un an. |
| UI-I2 | La balise racine reçoit `lang` et `dir` selon la langue : `fr` avec `ltr`, `ar` avec `rtl`. |
| UI-I3 | Les dictionnaires sont des fichiers de messages par domaine, jamais des chaînes en dur dans les composants. |
| UI-I4 | Les libellés issus des référentiels utilisent le libellé arabe en mode arabe, avec repli sur le français. |
| UI-I5 | Les données saisies ne sont jamais traduites ni translittérées. |
| UI-I6 | Les composants utilisent des propriétés logiques de mise en page afin que le sens inversé ne casse pas la disposition. |
| UI-I7 | Les montants et dates sont formatés par une fonction unique, jamais localement dans un composant. |

### 5.8 Formats d'affichage

| Donnée | Format | Exemple |
|---|---|---|
| Montant | trois décimales, séparateur d'espace, unité dinar | `1 250 000,000 DT` |
| Date | jour, mois abrégé, année | `15 mars 2026` |
| Pourcentage | entier | `62 %` |
| Code projet | tel quel, police à chasse fixe | `PM-2024-0012` |
| Référence de lot | tel quel, police à chasse fixe | `REA-2026-3F7A9C21` |

### 5.9 Gestion des erreurs à l'écran

| Réf. | Règle |
|---|---|
| UI-E1 | Une erreur de validation s'affiche au niveau du champ concerné. |
| UI-E2 | Un refus d'autorisation affiche un message neutre, sans révéler l'existence de la ressource. |
| UI-E3 | Une erreur inattendue affiche un identifiant d'incident, jamais une trace technique. |
| UI-E4 | Un échec partiel — suivi enregistré mais pièces refusées — affiche un message distinct du succès complet. |

---

## 6. Architecture du service métier

### 6.1 Principe

Le service métier est une application NestJS organisée en modules par domaine fonctionnel. Chaque module possède un contrôleur, un service, des schémas d'entrée et, si nécessaire, des politiques métier dédiées.

### 6.2 Couches

| Couche | Responsabilité | Interdiction |
|---|---|---|
| Contrôleur | Recevoir la requête, vérifier le format, déléguer | Aucun calcul, aucun accès direct aux données |
| Service | Appliquer les règles, orchestrer, décider | Aucune connaissance du protocole HTTP |
| Politique métier | Encapsuler une règle réutilisable : clôture, reliquat, réaffectation | Aucun accès réseau |
| Dépôt de données | Lire et écrire via le client Prisma | Aucune règle métier |
| Transaction | Délimiter les opérations composées | Aucune logique d'affichage |

### 6.3 Arborescence des modules

```
apps/api/src/
├── main.ts
├── app.module.ts
├── common/
│   ├── auth/            # Session, garde-fous, décorateurs
│   ├── errors/          # Filtre global, catalogue d'erreurs
│   ├── validation/      # Pipe de validation
│   ├── prisma/          # Client, transactions
│   ├── storage/         # Écriture, lecture, suppression des pièces
│   ├── audit/           # Intercepteur d'audit
│   ├── history/         # Écriture des événements de projet
│   ├── format/          # Montants, dates, codes
│   └── policies/        # Règles transverses
└── modules/
    ├── access/
    ├── projects/
    ├── responsibilities/
    ├── follow-ups/
    ├── payments/
    ├── documents/
    ├── closeout/
    ├── residuals/
    ├── reallocations/
    ├── geographies/
    ├── dashboard/
    ├── reporting/
    ├── settings/
    └── users/
```

### 6.4 Correspondance avec les chapitres fonctionnels

| Chapitre | Module | Responsabilité principale |
|---|---|---|
| SP-ACT | `access` | Session, identification, profils, garde-fous |
| SP-NAV | aucun | Purement présentationnel |
| SP-DASH | `dashboard` | Indicateurs, replis, agrégats |
| SP-PROJ | `projects` | Liste, création, modification, suppression, codification |
| SP-FICH | `projects`, `responsibilities` | Fiche consolidée, affectations |
| SP-SUIV | `follow-ups` | Suivis, pièces jointes |
| SP-FIN | `payments` | Plan de financement, paiements, justificatifs, soldes |
| SP-CLOT | `closeout` | Statuts de clôture, clôture simplifiée |
| SP-REL | `residuals`, `reallocations` | Reliquats, lots, procès-verbaux, actualisation |
| SP-DOC | `documents` | Pièces de projet, bibliothèque |
| SP-SIG | `geographies` | Objets cartographiques |
| SP-PAR | `settings` | Référentiels, activation, historique |
| SP-CPT | `users` | Comptes |
| SP-REU | `dashboard` | Vue de réunion en lecture |
| SP-RAP | `reporting` | Données du rapport, séries, risques |
| SP-TRA | `history` | Historique de projet, journal d'audit |
| SP-FMT | `format`, paquet `i18n` | Montants, dates, libellés |
| SP-TRV | `policies` | Invariants transverses |
| SP-TEC | `infra` | Déploiement, exploitation |

### 6.5 Éléments transversaux

| Élément | Rôle | Portée |
|---|---|---|
| `SessionGuard` | Refuse toute requête sans session valide | Toutes les routes sauf connexion et santé |
| `RolesGuard` | Refuse un profil non autorisé | Routes annotées |
| `OwnershipGuard` | Vérifie que la ressource appartient au périmètre demandé | Routes à identifiant |
| `ValidationPipe` | Rejette toute charge utile non conforme au schéma | Toutes les routes d'écriture |
| `AuditInterceptor` | Écrit une ligne d'audit pour les opérations sensibles | Routes annotées |
| `HistoryWriter` | Écrit l'événement d'historique de projet | Services concernés |
| `ErrorFilter` | Convertit toute exception en réponse normalisée | Global |
| `CorrelationInterceptor` | Attribue un identifiant de requête, propagé aux journaux | Global |

### 6.6 Opérations composées et transactions

| Opération | Portée de la transaction | Verrouillage |
|---|---|---|
| Création de projet | Insertion du projet, du responsable, de l'historique, de l'audit | Verrou consultatif par année pour le code |
| Enregistrement d'un suivi | Insertion du suivi, mise à jour du projet, historique | Verrou de ligne sur le projet |
| Ajout d'un paiement | Insertion du paiement, historique | Verrou de ligne sur le projet |
| Reliquat d'adjudication | Lecture du projet, contrôle, insertion ou mise à jour, mise à jour du projet, historique | Verrou de ligne sur le projet et sur la source |
| Lot de réaffectation | Création du lot, des affectations, débit des sources, audit | Verrou de ligne sur chaque source, ordre croissant des identifiants |
| Suppression de projet | Contrôle des dépendances, suppression en cascade contrôlée, audit | Verrou de ligne sur le projet |

**Règle de verrouillage.** Toute opération qui touche un montant disponible verrouille les sources dans un ordre déterministe — identifiant croissant — afin d'éviter les blocages mutuels entre deux lots simultanés.

### 6.7 Tâches planifiées

| Tâche | Fréquence | Rôle |
|---|---|---|
| Réévaluation des reliquats réservés | À chaque lecture du registre, et une fois par jour | Libérer les reliquats dont le projet a une réception provisoire |
| Nettoyage des pièces orphelines | Hebdomadaire | Supprimer les fichiers sans enregistrement associé |
| Vérification d'intégrité du stockage | Hebdomadaire | Signaler un enregistrement sans fichier |

Aucune tâche planifiée ne crée de reliquat définitif : cette opération reste déclenchée par un utilisateur habilité, conformément à `SP-REL-27`.

---

## 7. Accès aux données

### 7.1 Principes

| Réf. | Règle |
|---|---|
| DAT-P1 | Le schéma de référence est unique et versionné. Toute évolution passe par une migration. |
| DAT-P2 | Les montants sont stockés en `numeric(18,3)` ou `numeric(15,3)` selon la table, jamais en flottant. |
| DAT-P3 | Les identifiants sont des entiers longs, exposés en chaînes de caractères. |
| DAT-P4 | Les horodatages sont stockés avec fuseau, en temps universel. |
| DAT-P5 | Les contraintes d'intégrité déclaratives sont conservées, y compris celles que l'outil de modélisation ne sait pas exprimer. |
| DAT-P6 | Aucune suppression physique n'est réalisée sur les référentiels ; seule l'activation change. |

### 7.2 Contraintes déclaratives à préserver

L'outil de modélisation ne sait pas exprimer toutes les contraintes existantes. Les migrations SQL doivent donc conserver explicitement :

| Table | Contrainte |
|---|---|
| `project_residual_sources` | `available_amount >= 0` |
| `project_residual_sources` | `available_amount <= source_amount` |
| `project_residual_sources` | `source_amount >= 0` |
| `project_residual_sources` | `source_type` limité à `adjudication` et `final` |
| `project_residual_sources` | `status` limité à `reserved`, `available`, `partially_reallocated`, `reallocated`, `exhausted` |
| `projects` | `investment_family` limité à `infrastructure`, `embellishment`, `material` |
| `projects` | `investment_category` limité à `roads`, `public_lighting`, `sanitation`, `drinking_water` |
| `projects` | Cohérence famille et catégorie : catégorie obligatoire pour l'infrastructure, interdite ailleurs |
| `projects` | `other_funding_origin` limité à `unknown`, `transferred_fund`, `other_non_transferred` |

### 7.3 Index recommandés

| Table | Index | Motif |
|---|---|---|
| `projects` | `(initial_programming_year)` | Filtre annuel du tableau de bord |
| `projects` | `(operational_status)` | Indicateurs d'état |
| `projects` | `(category, subcategory)` | Filtres budgétaires |
| `projects` | `(investment_family, investment_category)` | Analyse par famille |
| `project_payments` | `(project_id, payment_date)` | Sommes et dernier paiement |
| `project_followups` | `(project_id, followup_date)` | Historique et dernier suivi |
| `project_history` | `(project_id, created_at desc)` | Affichage de l'historique |
| `audit_logs` | `(created_at desc)` | Journal d'audit |
| `project_residual_sources` | `(project_id, source_type)` unique | Un reliquat par type et par projet |
| `reallocation_allocations` | `(source_id)` | Cumul des affectations par source |
| `reallocation_allocations` | `(batch_id)` | Détail d'un lot |

### 7.4 Requêtes de synthèse

Les indicateurs du tableau de bord et du mode réunion s'appuient sur des requêtes d'agrégation dédiées, exécutées côté service métier, et non sur un calcul dans l'interface.

| Indicateur | Source | Remarque |
|---|---|---|
| Crédits consommés | Somme des paiements, à défaut cumul historique | La règle de substitution est appliquée par le service |
| Solde provisoire | Coût actualisé moins crédits consommés | Uniquement projets achevés non clôturés |
| Reliquat définitif | Ressources réalisées moins crédits consommés | Uniquement projets achevés et clôturés |
| Statut de clôture | Calculé par la politique de clôture | Jamais stocké, afin d'éviter les valeurs obsolètes |
| Famille d'investissement | Valeur stockée, à défaut déduction par chapitre | La déduction ne modifie pas la donnée |

### 7.5 Génération des codes

| Réf. | Règle |
|---|---|
| DAT-C1 | Le code projet est généré dans la transaction de création, sous verrou consultatif par année. |
| DAT-C2 | Le numéro est le successeur du plus grand numéro existant pour l'année, sans réutilisation. |
| DAT-C3 | Une contrainte d'unicité sur le code projet garantit l'absence de doublon en dernier recours. |
| DAT-C4 | La référence de lot est générée par tirage aléatoire de huit caractères hexadécimaux, après contrôle d'unicité. |

---

## 8. Stockage des pièces

### 8.1 Principe

Les fichiers sont stockés sur un volume persistant, jamais dans la base. La base ne conserve que les métadonnées : nom d'origine, nom stocké, type, taille, auteur, date.

### 8.2 Arborescence du volume

```
/storage/documents/
├── projects/{projet}/            # Pièces techniques et financières
├── follow-ups/{suivi}/           # PV et photos de suivi
├── payments/{paiement}/          # Justificatifs
├── reallocations/{lot}/          # Procès-verbaux de réaffectation
└── tmp/                          # Dépôts en cours, purgés chaque jour
```

Le nom stocké est un identifiant aléatoire suivi de l'extension autorisée. Le nom d'origine est conservé en base et restitué au téléchargement. Aucun nom fourni par l'utilisateur n'est utilisé comme chemin.

### 8.3 Contrôles à l'entrée

| Réf. | Contrôle | Comportement en cas d'échec |
|---|---|---|
| FIL-1 | Taille maximale de 20 Mo par pièce | Rejet, message explicite |
| FIL-2 | Nombre maximal de dix pièces par envoi de suivi | Rejet de l'envoi complet |
| FIL-3 | Extension autorisée selon le contexte | Rejet |
| FIL-4 | Signature binaire réelle cohérente avec l'extension | Rejet, fichier supprimé |
| FIL-5 | Nom d'origine nettoyé, longueur bornée | Troncature contrôlée |
| FIL-6 | Écriture dans un répertoire temporaire puis déplacement atomique | Aucun fichier partiel visible |

### 8.4 Téléchargement

| Réf. | Règle |
|---|---|
| FIL-7 | Le téléchargement passe par le service métier, jamais par un accès direct au volume. |
| FIL-8 | Le profil est vérifié avant toute lecture, selon la rubrique de la pièce. |
| FIL-9 | L'aperçu intégré est servi avec un type déclaré explicitement et l'en-tête interdisant l'interprétation. |
| FIL-10 | Le nom de fichier transmis est encodé de façon à préserver les caractères arabes. |

### 8.5 Suppression et cohérence

| Réf. | Règle |
|---|---|
| FIL-11 | La suppression d'un enregistrement précède la suppression du fichier ; un fichier résiduel est purgé par la tâche hebdomadaire. |
| FIL-12 | La suppression d'un projet, d'un paiement ou d'un suivi entraîne la suppression de ses pièces. |
| FIL-13 | Un fichier absent du volume produit une erreur explicite, jamais une page vide. |

### 8.6 Sauvegarde

Le volume est sauvegardé selon la même fréquence que la base, et **de façon cohérente** : une sauvegarde de fichiers sans la base correspondante, ou l'inverse, n'est pas exploitable. La procédure est décrite en section 17.

---

## 9. Sécurité

### 9.1 Authentification

| Réf. | Règle |
|---|---|
| SEC-A1 | L'authentification se fait par identifiant et mot de passe. |
| SEC-A2 | Les mots de passe sont stockés sous forme de condensat à mémoire coûteuse, avec sel unique. |
| SEC-A3 | La comparaison est à temps constant. |
| SEC-A4 | Un compte désactivé est refusé même avec un mot de passe correct. |
| SEC-A5 | Le message d'échec est identique quel que soit le motif, afin de ne pas révéler l'existence d'un compte. |
| SEC-A6 | Le nombre de tentatives est limité par identifiant et par adresse, avec temporisation progressive. |

### 9.2 Session

| Réf. | Règle |
|---|---|
| SEC-S1 | La session est identifiée par un jeton opaque de haute entropie, transmis dans un cookie `httpOnly`. |
| SEC-S2 | La session expire au bout de huit heures, sans prolongation automatique. |
| SEC-S3 | La déconnexion invalide la session côté serveur, pas seulement le cookie. |
| SEC-S4 | Une nouvelle authentification produit un nouveau jeton ; l'ancien est invalidé. |
| SEC-S5 | Le jeton n'apparaît ni dans les journaux, ni dans une adresse, ni dans une réponse. |

### 9.3 Autorisation

| Réf. | Règle |
|---|---|
| SEC-Z1 | Chaque route déclare les profils autorisés ; l'absence de déclaration vaut refus. |
| SEC-Z2 | Le contrôle de profil est complété par un contrôle de périmètre sur la ressource demandée. |
| SEC-Z3 | La séparation technique et financière est appliquée au niveau du champ, pas seulement de l'écran. |
| SEC-Z4 | Un refus ne révèle jamais si la ressource existe. |
| SEC-Z5 | Les règles sont testées par des cas dédiés de la matrice fonctionnelle. |

### 9.4 Protection des échanges

| Réf. | Règle |
|---|---|
| SEC-W1 | Tout échange externe est chiffré. |
| SEC-W2 | Les requêtes modifiant l'état sont protégées contre les appels depuis un autre site. |
| SEC-W3 | Les en-têtes suivants sont systématiquement présents : politique de sécurité de contenu, transport sécurisé, type de contenu, politique de référent, interdiction d'encadrement. |
| SEC-W4 | Le service métier n'accepte que les appels provenant du réseau interne. |

> **Constat d'audit (7 décembre 2026).** Les en-têtes de sécurité observés sont partiels et la politique de sécurité de contenu est absente. Écart consigné en section 21.2 (`OBS-API-07`).

### 9.5 Secrets et configuration

| Réf. | Règle |
|---|---|
| SEC-K1 | Aucun secret n'est présent dans le dépôt. |
| SEC-K2 | Le démarrage échoue si un secret obligatoire est absent ou trop faible. |
| SEC-K3 | Les secrets sont injectés par l'environnement d'exécution. |
| SEC-K4 | Les journaux ne contiennent ni mot de passe, ni jeton, ni contenu de pièce. |

### 9.6 Traçabilité de sécurité

| Réf. | Règle |
|---|---|
| SEC-T1 | Les connexions réussies et refusées sont journalisées avec l'identifiant, l'adresse et l'horodatage. |
| SEC-T2 | Les opérations sensibles produisent une ligne d'audit : suppression, clôture, reliquat, réaffectation, paramétrage, comptes. |
| SEC-T3 | Le journal d'audit n'est pas modifiable depuis l'application. |

---

## 10. Catalogue des points d'entrée

### 10.1 Conventions générales

| Réf. | Règle |
|---|---|
| API-G1 | Toutes les opérations sont préfixées par `/api/v1`. |
| API-G2 | Les ressources sont nommées au pluriel, en anglais, en minuscules avec tirets. |
| API-G3 | Les identifiants de ressource acceptent indifféremment l'identifiant numérique et le code lisible lorsqu'il existe. |
| API-G4 | Toute réponse est en JSON, sauf le contenu d'une pièce. |
| API-G5 | Toute réponse d'erreur respecte le schéma `DTO-ErrorResponse`. |
| API-G6 | Les écritures renvoient la ressource complète à jour, jamais un simple accusé de réception. |
| API-G7 | Les listes sont paginées et renvoient un objet `DTO-Page`. |

> **Constat d'audit (7 décembre 2026).** L'implémentation auditée expose `/api` sans préfixe de version et renvoie la page HTML avec le statut 200 pour les chemins inconnus, y compris `/api/v1/*`. Écarts consignés en section 21.2 (`OBS-API-01`, `OBS-API-02`, `OBS-API-03`), sans modifier la cible.

### 10.2 Accès

| Réf. | Méthode | Chemin | Profils | Objet | Réponses |
|---|---|---|---|---|---|
| API-ACC-01 | POST | `/auth/sessions` | public | Ouvrir une session | 201, 401, 429 |
| API-ACC-02 | DELETE | `/auth/sessions/current` | tous | Fermer la session courante | 204 |
| API-ACC-03 | GET | `/auth/me` | tous | Profil et droits de l'utilisateur connecté | 200, 401 |

### 10.3 Projets et fiche

| Réf. | Méthode | Chemin | Profils | Objet | Réponses |
|---|---|---|---|---|---|
| API-PRJ-01 | GET | `/projects` | tous | Liste filtrée et paginée | 200 |
| API-PRJ-02 | POST | `/projects` | administrateur | Créer un projet | 201, 400, 403, 409 |
| API-PRJ-03 | GET | `/projects/{ref}` | tous | Fiche détaillée consolidée | 200, 404 |
| API-PRJ-04 | PATCH | `/projects/{ref}` | admin, technique, financier | Modification partielle contrôlée par champ | 200, 400, 403, 404 |
| API-PRJ-05 | DELETE | `/projects/{ref}` | administrateur | Supprimer un projet | 204, 403, 404, 409 |
| API-PRJ-06 | PUT | `/projects/{ref}/responsibilities` | administrateur | Affecter un responsable | 200, 400, 403, 404 |
| API-PRJ-07 | POST | `/projects/{ref}/closeout/consultation` | admin, financier | Clôture simplifiée d'une consultation | 200, 400, 403, 409 |
| API-PRJ-08 | GET | `/projects/{ref}/history` | tous | Historique du projet, paginé | 200, 404 |

### 10.4 Suivi technique

| Réf. | Méthode | Chemin | Profils | Objets | Réponses |
|---|---|---|---|---|---|
| API-FUP-01 | POST | `/projects/{ref}/follow-ups` | admin, technique | Enregistrer un suivi | 201, 400, 403, 404 |
| API-FUP-02 | POST | `/projects/{ref}/follow-ups/{id}/documents` | admin, technique | Joindre jusqu'à dix pièces | 201, 400, 403, 413, 415 |
| API-FUP-03 | GET | `/projects/{ref}/follow-ups/{id}/documents/{docId}` | admin, technique, consultation | Télécharger une pièce de suivi | 200, 403, 404 |

### 10.5 Paiements

| Réf. | Méthode | Chemin | Profils | Objet | Réponses |
|---|---|---|---|---|---|
| API-PAY-01 | POST | `/projects/{ref}/payments` | admin, financier | Enregistrer un paiement | 201, 400, 403, 404 |
| API-PAY-02 | DELETE | `/projects/{ref}/payments/{id}` | admin, financier | Supprimer un paiement | 204, 403, 404 |
| API-PAY-03 | POST | `/projects/{ref}/payments/{id}/documents` | admin, financier | Joindre un justificatif | 201, 400, 403, 413, 415 |
| API-PAY-04 | GET | `/projects/{ref}/payments/{id}/documents/{docId}` | admin, financier, consultation | Télécharger un justificatif | 200, 403, 404 |

### 10.6 Documents

| Réf. | Méthode | Chemin | Profils | Objet | Réponses |
|---|---|---|---|---|---|
| API-DOC-01 | POST | `/projects/{ref}/documents` | admin, technique, financier selon section | Déposer une pièce de projet | 201, 400, 403, 409, 413, 415 |
| API-DOC-02 | DELETE | `/projects/{ref}/documents/{id}` | admin ou profil de la section | Supprimer une pièce | 204, 403, 404 |
| API-DOC-03 | GET | `/projects/{ref}/documents/{id}/content` | selon section et profil | Télécharger ou prévisualiser | 200, 403, 404 |
| API-DOC-04 | GET | `/documents` | tous, filtré par profil | Bibliothèque documentaire | 200 |

### 10.7 Tableau de bord et réunion

| Réf. | Méthode | Chemin | Profils | Objet | Réponses |
|---|---|---|---|---|---|
| API-DSH-01 | GET | `/dashboard` | tous | Indicateurs, séries et listes de synthèse | 200 |
| API-DSH-02 | GET | `/dashboard/indicators/{code}` | tous | Projets derrière un indicateur | 200, 400 |
| API-DSH-03 | GET | `/meeting` | tous | Vue consolidée de réunion | 200 |

### 10.8 Reliquats et réaffectations

| Réf. | Méthode | Chemin | Profils | Objet | Réponses |
|---|---|---|---|---|---|
| API-RES-01 | GET | `/residual-sources` | tous | Registre des reliquats | 200 |
| API-RES-02 | POST | `/residual-sources/adjudication/{ref}` | admin, financier | Enregistrer un reliquat d'adjudication | 200, 400, 403, 404, 409 |
| API-RES-03 | POST | `/residual-sources/sync-final` | admin, financier | Actualiser les reliquats définitifs | 200, 403 |
| API-RES-04 | GET | `/reallocation-batches` | tous | Liste des lots | 200 |
| API-RES-05 | POST | `/reallocation-batches` | admin, financier | Créer un lot | 201, 400, 403, 409 |
| API-RES-06 | POST | `/reallocation-batches/{id}/pv` | admin, financier | Joindre le procès-verbal | 201, 400, 403, 404, 413, 415 |
| API-RES-07 | GET | `/reallocation-batches/{id}/pv` | tous | Télécharger le procès-verbal | 200, 404 |

### 10.9 Cartographie

| Réf. | Méthode | Chemin | Profils | Objet | Réponses |
|---|---|---|---|---|---|
| API-GIS-01 | GET | `/geographies` | tous | Objets cartographiques | 200 |
| API-GIS-02 | POST | `/projects/{ref}/geographies` | admin, technique | Créer un objet | 201, 400, 403, 404 |
| API-GIS-03 | PATCH | `/geographies/{id}` | admin, technique | Modifier un objet | 200, 400, 403, 404 |
| API-GIS-04 | DELETE | `/geographies/{id}` | admin, technique | Supprimer un objet | 204, 403, 404 |

### 10.10 Paramétrage

| Réf. | Méthode | Chemin | Profils | Objet | Réponses |
|---|---|---|---|---|---|
| API-SET-01 | GET | `/settings` | tous, inactifs pour l'administrateur | Référentiels | 200 |
| API-SET-02 | POST | `/settings` | administrateur | Créer une valeur | 201, 400, 409 |
| API-SET-03 | PATCH | `/settings/{id}` | administrateur | Modifier libellés, rattachement, ordre | 200, 400, 404 |
| API-SET-04 | PATCH | `/settings/{id}/activation` | administrateur | Activer ou désactiver | 200, 400, 404, 409 |
| API-SET-05 | GET | `/settings/history` | administrateur | Trois cents dernières opérations | 200 |

### 10.11 Comptes et références

| Réf. | Méthode | Chemin | Profils | Objet | Réponses |
|---|---|---|---|---|---|
| API-USR-01 | GET | `/users` | administrateur | Liste des comptes | 200 |
| API-USR-02 | POST | `/users` | administrateur | Créer un compte | 201, 400, 409 |
| API-REF-01 | GET | `/assignees` | tous | Comptes actifs affectables | 200 |
| API-REF-02 | GET | `/meeting/responsibles` | tous | Responsables principaux par projet | 200 |
| API-REF-03 | GET | `/reports/history` | tous | Suivis utilisés par le rapport | 200 |

### 10.12 Audit et supervision

| Réf. | Méthode | Chemin | Profils | Objet | Réponses |
|---|---|---|---|---|---|
| API-AUD-01 | GET | `/audit` | administrateur | Deux cents dernières lignes d'audit | 200 |
| API-SYS-01 | GET | `/health` | public interne | État du service et de la base | 200, 503 |

### 10.13 Récapitulatif

| Groupe | Nombre d'opérations |
|---|---|
| Accès | 3 |
| Projets et fiche | 8 |
| Suivi technique | 3 |
| Paiements | 4 |
| Documents | 4 |
| Tableau de bord et réunion | 3 |
| Reliquats et réaffectations | 7 |
| Cartographie | 4 |
| Paramétrage | 5 |
| Comptes et références | 5 |
| Audit et supervision | 2 |
| **Total** | **48** |

---

## 11. Schémas d'échange

### 11.1 Enveloppes communes

#### DTO-Page

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `items` | tableau | oui | Éléments de la page |
| `page` | entier | oui | À partir de 1 |
| `pageSize` | entier | oui | Entre 1 et 200 |
| `total` | entier | oui | Nombre total d'éléments avant pagination |
| `totalPages` | entier | oui | Arrondi supérieur de `total / pageSize` |

#### DTO-ErrorResponse

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `error.code` | chaîne | oui | Code du catalogue de la section 12 |
| `error.message` | chaîne | oui | Message en français, destiné à l'utilisateur |
| `error.details` | tableau | non | Liste `{ field, code, message }` |
| `error.correlationId` | chaîne | oui | Identifiant de la requête, présent dans les journaux |

#### DTO-Money

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| valeur | chaîne décimale | oui | Trois décimales, sans séparateur de milliers, point comme séparateur |

Exemple : `"1250000.000"`. Le montant n'est jamais transmis sous forme de nombre afin d'éviter toute perte de précision.

### 11.2 Projet

#### DTO-ProjectCreate

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `title` | chaîne | oui | 1 à 300 caractères, non vide après nettoyage |
| `year` | entier | non | 2000 à 2100 ; année courante par défaut |
| `category` | chaîne | oui | Code actif de référentiel de niveau chapitre |
| `subcategory` | chaîne | non | Code actif rattaché au chapitre choisi |
| `investmentFamily` | chaîne | oui | `infrastructure`, `embellishment`, `material` |
| `investmentCategory` | chaîne | conditionnel | Obligatoire pour `infrastructure`, interdit sinon |
| `initialCost` | DTO-Money | oui | Supérieur ou égal à zéro |
| `updatedCost` | DTO-Money | non | Zéro par défaut |
| `principalUserId` | chaîne | oui | Compte actif |
| `status` | chaîne | non | État opérationnel valide ; `not_started` par défaut |
| `stage` | chaîne | non | Étape active du référentiel |
| `observations` | chaîne | non | 2 000 caractères maximum |

#### DTO-ProjectUpdate

Même champs que la création, tous facultatifs, avec deux règles supplémentaires :

| Règle | Détail |
|---|---|
| Champ hors périmètre | Un champ technique transmis par le financier, ou inversement, produit `FORBIDDEN_FIELD` avec la liste des champs refusés |
| Cohérence famille / catégorie | Une famille non infrastructure avec une catégorie produit `PROJECT_CATEGORY_NOT_ALLOWED` |

Champs techniques : `category`, `subcategory`, `investmentFamily`, `investmentCategory`, `physicalProgress`, `operationalStatus`, `currentStage`, `programmingDate`, `startDate`, `durationMonths`, `blockedDate`, `blockageReason`, `correctiveAction`, `plannedResumptionDate`, `lastUpdateDate`, `provisionalReceptionDate`, `warrantyMonths`, `definitiveReceptionDate`.

Champs financiers : `initialCost`, `awardedAmount`, `adjudicationResidualUsed`, `updatedCost`, `selfFunding`, `loan`, `exceptionalAid`, `unassignedAid`, `assignedAid`, `otherFunding`, `otherFundingOrigin`, `otherFundingProvider`, `realizedResources`, `finalPaymentDate`, `closureDate`.

Champs administratifs : `title`, `procedureType`.

#### DTO-ProjectDetail

| Groupe | Champs |
|---|---|
| Identification | `id`, `code`, `title`, `year`, `currentYear` |
| Classement | `category`, `subcategory`, `investmentFamily`, `investmentCategory` |
| Technique | `physicalProgress`, `operationalStatus`, `currentStage`, dates et durées, blocage, reprises |
| Réception | `provisionalReceptionDate`, `warrantyMonths`, `warrantyEndDate`, `definitiveReceptionDate` |
| Financement | montants du plan, `awardedAmount`, `adjudicationResidualUsed`, `realizedResources` |
| Calculs | `consumedCredits`, `provisionalBalance`, `finalResidual`, `consumptionRate`, `absorptionRate` |
| Clôture | `closureStatus`, `closureCode`, `closureDeadline`, `financiallyClosed` |
| Responsables | `principal`, `surveyor` |
| Synthèse | `documentCount`, `followUpCount`, `paymentCount`, `geometryCount` |

Les champs de calcul sont en lecture seule et jamais acceptés en écriture.

### 11.3 Suivi technique

#### DTO-FollowUpCreate

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `followUpDate` | date | oui | Format complet |
| `physicalProgress` | décimal | non | 0 à 100 |
| `currentStage` | chaîne | non | Étape active |
| `operationalStatus` | chaîne | non | État valide |
| `blockedDate` | date | non | — |
| `blockageReason` | chaîne | non | 2 000 caractères maximum |
| `correctiveAction` | chaîne | non | 2 000 caractères maximum |
| `plannedResumptionDate` | date | non | — |
| `observations` | chaîne | non | 2 000 caractères maximum |

Un champ absent ou vide ne modifie pas la valeur portée par le projet.

### 11.4 Paiement

#### DTO-PaymentCreate

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `paymentDate` | date | oui | Format complet |
| `amount` | DTO-Money | oui | Strictement supérieur à zéro |
| `reference` | chaîne | non | 160 caractères maximum |
| `documentType` | chaîne | non | Type actif du référentiel financier |
| `observation` | chaîne | non | 2 000 caractères maximum |

### 11.5 Document

#### DTO-DocumentCreate

Requête en deux parties : métadonnées et fichier.

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `section` | chaîne | oui | `technical` ou `finance` |
| `documentType` | chaîne | oui | Type actif du référentiel de la section |
| `title` | chaîne | oui | 300 caractères maximum |
| `referenceNumber` | chaîne | non | 160 caractères maximum |
| `documentDate` | date | non | — |
| `file` | fichier | oui | PDF, JPG ou PNG ; 20 Mo maximum |

### 11.6 Reliquat d'adjudication

#### DTO-AdjudicationResidual

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `awardedAmount` | DTO-Money | oui | Supérieur ou égal à zéro, inférieur ou égal au montant initial |
| `usedAmount` | DTO-Money | non | Zéro par défaut, inférieur ou égal au reliquat |
| `decision` | chaîne | oui | `retain` ou `release` |
| `pvReference` | chaîne | conditionnel | Obligatoire si `release` |
| `pvDate` | date | conditionnel | Obligatoire si `release` |

### 11.7 Lot de réaffectation

#### DTO-ReallocationBatch

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `pvReference` | chaîne | oui | 160 caractères maximum |
| `pvDate` | date | oui | Format complet |
| `notes` | chaîne | non | 2 000 caractères maximum |
| `allocations` | tableau de DTO-Allocation | oui | Au moins une ligne |

#### DTO-Allocation

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `sourceId` | chaîne | oui | Reliquat existant et disponible |
| `beneficiaryProjectId` | chaîne | oui | Projet existant, différent du projet source |
| `amount` | DTO-Money | oui | Strictement supérieur à zéro |
| `funderName` | chaîne | conditionnel | Obligatoire pour un fonds transféré |
| `funderConsentReference` | chaîne | conditionnel | Obligatoire pour un fonds transféré |
| `funderConsentDate` | date | conditionnel | Obligatoire pour un fonds transféré |

### 11.8 Référentiel

#### DTO-SettingCreate

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `group` | chaîne | oui | Une des onze rubriques |
| `code` | chaîne | oui | 160 caractères maximum, unique dans la rubrique |
| `labelFr` | chaîne | oui | 160 caractères maximum |
| `labelAr` | chaîne | non | 160 caractères maximum |
| `parentCode` | chaîne | conditionnel | Obligatoire pour un paragraphe budgétaire |
| `sortOrder` | entier | non | Zéro par défaut |

### 11.9 Compte

#### DTO-UserCreate

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `username` | chaîne | oui | Unique, 3 à 60 caractères |
| `displayName` | chaîne | oui | 120 caractères maximum |
| `password` | chaîne | oui | 12 caractères minimum |
| `role` | chaîne | oui | `admin`, `technical`, `finance`, `viewer` |

### 11.10 Objet cartographique

#### DTO-Geometry

| Champ | Type | Obligatoire | Contrainte |
|---|---|---|---|
| `type` | chaîne | oui | `Point`, `LineString`, `Polygon` |
| `geometry` | objet | oui | Coordonnées valides pour le type |
| `label` | chaîne | oui | 1 à 200 caractères |
| `description` | chaîne | non | 2 000 caractères maximum |
| `properties.symbol` | chaîne | non | Catégorie active du référentiel cartographique |
| `properties.color` | chaîne | non | Couleur au format hexadécimal |

---

## 12. Conventions de réponse et d'erreur

### 12.1 Pagination, filtres et tri

| Réf. | Règle |
|---|---|
| API-C1 | Paramètres de pagination : `page` à partir de 1, `pageSize` entre 1 et 200, valeur par défaut 50. |
| API-C2 | Les filtres sont transmis en paramètres de requête, en minuscules avec tirets. |
| API-C3 | Un filtre vide ou absent est ignoré, il ne restreint pas le résultat. |
| API-C4 | Le tri s'exprime par `sort` et `order`, avec une liste blanche de champs triables par ressource. |
| API-C5 | `pageSize` au-delà de la borne produit `VALIDATION_FAILED`. |

### 12.2 Codes de statut

| Statut | Usage |
|---|---|
| 200 | Lecture ou mise à jour réussie |
| 201 | Création réussie |
| 204 | Suppression réussie, sans contenu |
| 400 | Donnée invalide ou règle métier non satisfaite |
| 401 | Session absente, invalide ou expirée |
| 403 | Profil non autorisé sur cette opération |
| 404 | Ressource inexistante ou hors périmètre |
| 409 | Conflit d'état : doublon, reliquat verrouillé, dépendance existante |
| 413 | Pièce trop volumineuse |
| 415 | Type de pièce non accepté |
| 429 | Trop de tentatives de connexion |
| 500 | Erreur interne, avec identifiant de corrélation |
| 503 | Service indisponible, notamment base injoignable |

### 12.3 Catalogue des codes métier

#### Accès et autorisation

| Code | Statut | Signification |
|---|---|---|
| `AUTH_INVALID_CREDENTIALS` | 401 | Identifiants incorrects |
| `AUTH_SESSION_EXPIRED` | 401 | Session expirée ou invalide |
| `AUTH_ACCOUNT_DISABLED` | 401 | Compte désactivé |
| `AUTH_RATE_LIMITED` | 429 | Trop de tentatives |
| `FORBIDDEN_ROLE` | 403 | Profil non autorisé |
| `FORBIDDEN_SECTION` | 403 | Rubrique non accessible au profil |
| `FORBIDDEN_FIELD` | 403 | Champ hors périmètre du profil |

#### Projet

| Code | Statut | Signification |
|---|---|---|
| `PROJECT_NOT_FOUND` | 404 | Projet inexistant |
| `PROJECT_TITLE_REQUIRED` | 400 | Intitulé absent |
| `PROJECT_BUDGET_CHAPTER_REQUIRED` | 400 | Chapitre budgétaire absent |
| `PROJECT_BUDGET_CHAPTER_INVALID` | 400 | Chapitre inactif ou non reconnu |
| `PROJECT_BUDGET_PARAGRAPH_MISMATCH` | 400 | Paragraphe étranger au chapitre |
| `PROJECT_FAMILY_REQUIRED` | 400 | Famille absente |
| `PROJECT_FAMILY_INVALID` | 400 | Famille inactive ou inconnue |
| `PROJECT_CATEGORY_REQUIRED` | 400 | Catégorie manquante pour l'infrastructure |
| `PROJECT_CATEGORY_NOT_ALLOWED` | 400 | Catégorie fournie hors infrastructure |
| `PROJECT_INITIAL_COST_INVALID` | 400 | Montant initial négatif ou non numérique |
| `PROJECT_PRINCIPAL_REQUIRED` | 400 | Responsable principal absent ou inactif |
| `PROJECT_CODE_CONFLICT` | 409 | Conflit de génération de code |
| `PROJECT_HAS_DEPENDENCIES` | 409 | Suppression empêchée par un reliquat ou une réaffectation |

#### Suivi et pièces

| Code | Statut | Signification |
|---|---|---|
| `FOLLOWUP_DATE_REQUIRED` | 400 | Date de suivi absente |
| `FOLLOWUP_ATTACHMENT_LIMIT` | 400 | Plus de dix pièces dans l'envoi |
| `FILE_TOO_LARGE` | 413 | Pièce de plus de 20 Mo |
| `FILE_TYPE_NOT_ALLOWED` | 415 | Extension non autorisée |
| `FILE_CONTENT_MISMATCH` | 400 | Contenu incohérent avec le format annoncé |

#### Paiement

| Code | Statut | Signification |
|---|---|---|
| `PAYMENT_AMOUNT_INVALID` | 400 | Montant nul, négatif ou non numérique |
| `PAYMENT_DATE_REQUIRED` | 400 | Date de paiement absente |
| `PAYMENT_NOT_FOUND` | 404 | Paiement inexistant pour ce projet |

#### Clôture

| Code | Statut | Signification |
|---|---|---|
| `CLOSEOUT_NOT_CONSULTATION` | 400 | Clôture simplifiée sur un marché |
| `CLOSEOUT_DATE_REQUIRED` | 400 | Date de clôture absente |
| `CLOSEOUT_BEFORE_PAYMENT` | 400 | Clôture antérieure au dernier paiement |
| `CLOSEOUT_PAYMENT_DATE_REQUIRED` | 400 | Aucune date de paiement disponible |

#### Reliquats et réaffectations

| Code | Statut | Signification |
|---|---|---|
| `RESIDUAL_INITIAL_NOT_POSITIVE` | 400 | Montant initial nul ou négatif |
| `RESIDUAL_AWARDED_EXCEEDS_INITIAL` | 400 | Montant adjugé supérieur au montant initial |
| `RESIDUAL_COMPLEMENT_EXCEEDS` | 400 | Complément supérieur au reliquat |
| `RESIDUAL_COMPLEMENT_NEGATIVE` | 400 | Complément négatif |
| `RESIDUAL_ORIGIN_LOCKED` | 409 | Reliquat déjà réaffecté, origine verrouillée |
| `RESIDUAL_PV_REQUIRED` | 400 | Procès-verbal absent pour une libération immédiate |
| `RESIDUAL_SOURCE_NOT_AVAILABLE` | 409 | Source non disponible |
| `RESIDUAL_AVAILABLE_EXCEEDED` | 409 | Montant supérieur au disponible |
| `RESIDUAL_SELF_BENEFICIARY` | 400 | Projet bénéficiaire de son propre reliquat |
| `RESIDUAL_FUNDER_CONSENT_REQUIRED` | 400 | Consentement du bailleur incomplet |
| `BATCH_PV_REQUIRED` | 400 | Référence ou date de procès-verbal absente |
| `BATCH_ALLOCATION_REQUIRED` | 400 | Aucune ligne d'affectation |
| `BATCH_ALLOCATION_INVALID` | 400 | Ligne incomplète ou montant non positif |
| `BATCH_NOT_FOUND` | 404 | Lot inexistant |

#### Documents

| Code | Statut | Signification |
|---|---|---|
| `DOCUMENT_TYPE_DUPLICATE` | 409 | Une pièce de ce type existe déjà |
| `DOCUMENT_TYPE_INVALID` | 400 | Type absent ou inactif |
| `DOCUMENT_NOT_FOUND` | 404 | Pièce inexistante |
| `DOCUMENT_FILE_MISSING` | 404 | Fichier absent du volume |

#### Cartographie

| Code | Statut | Signification |
|---|---|---|
| `GEOMETRY_LABEL_REQUIRED` | 400 | Nom absent ou trop long |
| `GEOMETRY_INVALID` | 400 | Géométrie incohérente avec le type |

#### Paramétrage et comptes

| Code | Statut | Signification |
|---|---|---|
| `SETTING_CODE_CONFLICT` | 409 | Code déjà présent dans la rubrique |
| `SETTING_SYSTEM_PROTECTED` | 400 | Valeur système non désactivable |
| `SETTING_PARENT_REQUIRED` | 400 | Chapitre parent actif absent |
| `SETTING_CHILD_ACTIVE` | 409 | Chapitre ayant encore des paragraphes actifs |
| `SETTING_GROUP_INVALID` | 400 | Rubrique inconnue |
| `USER_PASSWORD_TOO_SHORT` | 400 | Mot de passe de moins de douze caractères |
| `USER_USERNAME_CONFLICT` | 409 | Identifiant déjà utilisé |
| `USER_ROLE_INVALID` | 400 | Profil inconnu |

#### Transverse

| Code | Statut | Signification |
|---|---|---|
| `VALIDATION_FAILED` | 400 | Charge utile non conforme au schéma |
| `RESOURCE_NOT_FOUND` | 404 | Ressource générique inexistante |
| `INTERNAL_ERROR` | 500 | Erreur interne, avec identifiant de corrélation |
| `DATABASE_UNAVAILABLE` | 503 | Base injoignable |

### 12.4 Règles de message

| Réf. | Règle |
|---|---|
| API-M1 | Le message est rédigé pour l'utilisateur final, au présent, sans jargon. |
| API-M2 | Le message ne révèle ni structure de données, ni nom de table, ni trace technique. |
| API-M3 | Le code métier est stable et fait partie du contrat ; le message peut évoluer. |
| API-M4 | Un refus d'autorisation ne distingue jamais « inexistant » de « interdit ». |

---

## 13. Catalogue des tables

### 13.1 Vue d'ensemble

Le modèle comporte vingt tables, regroupées en cinq familles.

| Famille | Tables | Module | Volume attendu |
|---|---|---|---|
| Sécurité et référentiels | `app_users`, `app_settings`, `app_settings_history`, `app_settings_legacy` | `users`, `settings` | quelques centaines de références, plusieurs milliers d'événements |
| Projets | `projects`, `project_responsibilities`, `project_followups`, `project_followup_documents`, `project_payments`, `project_payment_documents`, `project_documents`, `project_geometries`, `project_history` | `projects`, `responsibilities`, `follow-ups`, `payments`, `documents`, `geographies` | quelques milliers de projets, dizaines de milliers de suivis et paiements |
| Reliquats | `project_residual_sources`, `reallocation_batches`, `reallocation_allocations`, `reallocation_batch_documents` | `residuals`, `reallocations` | quelques milliers de sources, quelques centaines de lots |
| Traçabilité | `audit_logs` | `common/audit` | plusieurs dizaines de milliers de lignes par an |
| Reprise | `migration_runs`, `project_budget_legacy_mapping` | `common`, `settings` | quelques lignes |

### 13.2 Conventions de modélisation

| Réf. | Convention |
|---|---|
| MOD-1 | Chaque table possède une clé primaire `id` de type entier long, générée par séquence. |
| MOD-2 | Les montants utilisent `numeric(18,3)` ou `numeric(15,3)` ; aucun type approximatif n'est admis. |
| MOD-3 | Les dates sans heure utilisent `date` ; les horodatages utilisent `timestamptz` avec valeur par défaut `now()`. |
| MOD-4 | Les libellés de référentiel existent en français, obligatoirement, et en arabe, facultativement. |
| MOD-5 | Les colonnes d'héritage sont conservées pour la traçabilité de la reprise, jamais exposées en écriture. |
| MOD-6 | Les clés étrangères sont explicites et nommées `fk_<table>_<cible>`. |
| MOD-7 | Les contraintes de domaine sont exprimées en base, pas seulement dans le service. |

### 13.3 `app_users`

| Colonne | Type | Contrainte | Observation |
|---|---|---|---|
| `id` | bigint | clé primaire | — |
| `username` | text | obligatoire, unique | Identifiant de connexion, insensible à la casse à la saisie |
| `display_name` | text | obligatoire | Nom affiché |
| `password_hash` | text | obligatoire | Condensat à mémoire coûteuse, jamais exposé |
| `role` | text | obligatoire, valeurs contrôlées | `admin`, `technical`, `finance`, `viewer` |
| `is_active` | boolean | obligatoire, défaut vrai | Un compte désactivé ne peut plus se connecter |
| `created_at`, `updated_at` | timestamptz | obligatoires | — |

Index : `unique (username)`.

### 13.4 `app_settings`

| Colonne | Type | Contrainte | Observation |
|---|---|---|---|
| `id` | bigint | clé primaire | — |
| `group_key` | text | obligatoire | Une des onze rubriques de la section 14 |
| `code` | text | obligatoire | Stable, jamais réaffecté |
| `label_fr` | text | obligatoire, 160 caractères maximum | — |
| `label_ar` | text | facultatif | Repli sur le français à l'affichage |
| `parent_id` | bigint | clé étrangère vers `app_settings` | Rattachement d'un paragraphe à un chapitre |
| `metadata` | jsonb | obligatoire, défaut `{}` | Porte `budget_level`, `budget_part`, `source` |
| `sort_order` | integer | obligatoire | Ordre d'affichage |
| `is_active` | boolean | obligatoire, défaut vrai | Seules les valeurs actives sont proposées en saisie |
| `is_system` | boolean | obligatoire, défaut faux | Protège les valeurs de nomenclature budgétaire et les états opérationnels |
| `created_by`, `updated_by` | bigint | clés étrangères vers `app_users` | Auteur de la création et de la dernière modification |
| `created_at`, `updated_at` | timestamptz | obligatoires | — |

Contraintes : `unique (group_key, code)` ; `parent_id` doit désigner une valeur de la rubrique `project_category` pour un paragraphe.

### 13.5 `app_settings_history`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `setting_id` | bigint | référence à la valeur, conservée même après suppression logique |
| `group_key`, `code` | text | recopiés pour lecture directe |
| `action` | text | `created`, `updated`, `activated`, `deactivated` |
| `before_data`, `after_data` | jsonb | état complet avant et après |
| `user_id` | bigint | auteur |
| `created_at` | timestamptz | horodatage |

Index : `(created_at desc)`. L'historique n'est jamais modifié ni supprimé par l'application.

### 13.6 `app_settings_legacy`

| Colonne | Type | Observation |
|---|---|---|
| `key` | text | clé primaire, libellé d'origine |
| `value` | text | valeur brute |
| `legacy_payload` | jsonb | contenu complet d'origine |

Table de conservation de la configuration héritée. Elle n'est pas exposée à l'interface.

### 13.7 `projects`

| Groupe | Colonnes | Contrainte |
|---|---|---|
| Identité | `id`, `project_code`, `title` | Code unique et immuable ; intitulé obligatoire |
| Classement | `category`, `subcategory`, `investment_family`, `investment_category` | Catégorie de niveau chapitre ; cohérence famille et catégorie |
| Programmation | `initial_programming_year`, `current_programming_year`, `programming_date` | Année à quatre chiffres |
| Coûts | `initial_cost`, `updated_cost` | `numeric(18,3)`, supérieurs ou égaux à zéro |
| Financement | `self_funding`, `loan`, `exceptional_aid`, `unassigned_aid`, `assigned_aid`, `other_funding`, `realized_resources` | `numeric(18,3)` |
| Origine des autres sources | `other_funding_origin`, `other_funding_provider` | Origine contrôlée ; bailleur de 200 caractères maximum |
| Adjudication | `awarded_amount`, `adjudication_residual_used` | `numeric(15,3)` ; utilisable inférieur ou égal au reliquat |
| Exécution | `physical_progress`, `operational_status`, `current_stage`, `start_date`, `duration_months` | Avancement de 0 à 100 |
| Blocage | `blocked_date`, `blockage_reason`, `corrective_action`, `planned_resumption_date` | Texte de 2 000 caractères maximum |
| Réception | `provisional_reception_date`, `warranty_months`, `definitive_reception_date` | Durée de garantie positive ou nulle |
| Clôture | `final_payment_date`, `closure_date`, `procedure_type` | Type de procédure contrôlé |
| Suivi éditorial | `last_update_date`, `observations` | — |
| Héritage | `legacy_id`, `legacy_version`, `legacy_payload`, `legacy_consumed_credits`, `imported_at` | Lecture seule, jamais exposé en écriture |

Contraintes : `unique (project_code)` ; `physical_progress` entre 0 et 100 ; `initial_cost >= 0` ; `updated_cost >= 0` ; famille et catégorie cohérentes.

Index : `(initial_programming_year)`, `(operational_status)`, `(category, subcategory)`, `(investment_family, investment_category)`.

### 13.8 `project_responsibilities`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `project_id` | bigint | clé étrangère, suppression en cascade |
| `user_id` | bigint | clé étrangère vers `app_users` |
| `responsibility_role` | text | `principal` ou `surveyor` |
| `assigned_by` | bigint | auteur de l'affectation |
| `assigned_at` | timestamptz | date d'affectation |
| `active` | boolean | une seule affectation active par rôle et par projet |
| `ended_at` | timestamptz | renseigné à la fin de l'affectation |

Index : `unique (project_id, responsibility_role) where active`.

### 13.9 `project_followups`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `project_id` | bigint | clé étrangère, suppression en cascade |
| `followup_date` | date | obligatoire |
| `physical_progress` | numeric(7,3) | 0 à 100, facultatif |
| `consumed_credits` | numeric(18,3) | conservé, non alimenté par la saisie |
| `current_stage`, `operational_status` | text | recopiés sur le projet à l'enregistrement |
| `blocked_date`, `blockage_reason`, `corrective_action`, `planned_resumption_date` | date ou texte | report conditionnel sur le projet |
| `observations` | text | 2 000 caractères maximum |
| `created_at`, `imported_at` | timestamptz | — |

Index : `(project_id, followup_date desc)`.

### 13.10 `project_followup_documents`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `followup_id` | bigint | clé étrangère, suppression en cascade |
| `original_filename` | text | nom restitué au téléchargement |
| `stored_filename` | text | identifiant aléatoire sur le volume |
| `mime_type` | text | type réel constaté |
| `file_size` | bigint | inférieur ou égal à 20 Mo |
| `uploaded_by` | bigint | auteur |
| `created_at` | timestamptz | — |

### 13.11 `project_payments` et `project_payment_documents`

`project_payments` :

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `project_id` | bigint | clé étrangère, suppression en cascade |
| `payment_date` | date | obligatoire |
| `amount` | numeric(18,3) | strictement positif |
| `payment_reference` | text | 160 caractères maximum |
| `document_type` | text | type de référentiel financier |
| `observation` | text | 2 000 caractères maximum |
| `created_at`, `imported_at` | timestamptz | — |

`project_payment_documents` reprend les colonnes de la table précédente avec `payment_id` à la place de `followup_id`, sans limite de nombre.

Index : `(project_id, payment_date)`.

### 13.12 `project_documents`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `project_id` | bigint | clé étrangère |
| `section` | text | `technical` ou `finance` |
| `document_type` | text | type actif de la rubrique correspondante |
| `title` | text | 300 caractères maximum |
| `reference_number` | text | 160 caractères maximum |
| `document_date` | date | facultative |
| `original_filename`, `stored_filename` | text | — |
| `mime_type` | text | PDF, JPEG ou PNG |
| `file_size` | bigint | 20 Mo maximum |
| `uploaded_by`, `created_at` | — | — |

Contrainte : `unique (project_id, section, document_type)`.

### 13.13 `project_geometries`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `project_id` | bigint | clé étrangère |
| `geometry_type` | text | `Point`, `LineString`, `Polygon` |
| `geometry` | jsonb | coordonnées au format géographique |
| `label` | text | 200 caractères maximum, obligatoire |
| `description` | text | 2 000 caractères maximum |
| `properties` | jsonb | symbole, couleur |
| `created_by`, `updated_by` | bigint | auteurs |
| `created_at`, `updated_at` | timestamptz | — |

### 13.14 `project_history`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `project_id` | bigint | clé étrangère |
| `user_id` | bigint | auteur |
| `event_type` | text | création, modification, suivi, paiement, document, clôture, objet cartographique |
| `summary` | text | libellé lisible |
| `before_data`, `after_data` | jsonb | valeurs avant et après |
| `created_at` | timestamptz | — |

Index : `(project_id, created_at desc)`. Consultation limitée aux cent événements les plus récents.

### 13.15 `project_residual_sources`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `project_id` | bigint | clé étrangère |
| `source_type` | text | `adjudication` ou `final` |
| `source_amount` | numeric(15,3) | strictement positif |
| `available_amount` | numeric(15,3) | entre zéro et le montant source |
| `status` | text | `reserved`, `available`, `partially_reallocated`, `reallocated`, `exhausted` |
| `decision` | text | `retain` ou `release` |
| `pv_reference`, `pv_date` | text, date | procès-verbal de libération |
| `release_reason`, `released_at` | text, timestamptz | motif et date de libération |
| `created_by`, `created_at`, `updated_at` | — | — |

Contraintes : `unique (project_id, source_type)` ; `available_amount >= 0` ; `available_amount <= source_amount` ; `source_amount > 0` ; valeurs de `status` et `source_type` contrôlées.

Index : `(status)`, `(project_id)`.

### 13.16 `reallocation_batches`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `reference` | varchar(40) | unique, format `REA-AAAA-XXXXXXXX` |
| `pv_reference` | varchar(160) | obligatoire |
| `pv_date` | date | obligatoire |
| `notes` | text | 2 000 caractères maximum |
| `status` | text | `validated` |
| `total_amount` | numeric(15,3) | somme des affectations |
| `created_by`, `created_at` | — | — |

Contraintes : `unique (reference)` ; `total_amount > 0`.

### 13.17 `reallocation_allocations`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `batch_id` | bigint | clé étrangère |
| `source_id` | bigint | clé étrangère vers `project_residual_sources` |
| `beneficiary_project_id` | bigint | clé étrangère vers `projects` |
| `amount` | numeric(15,3) | strictement positif |
| `funder_name` | varchar(200) | obligatoire pour un fonds transféré |
| `funder_consent_reference`, `funder_consent_date` | varchar, date | obligatoires pour un fonds transféré |
| `created_at` | timestamptz | — |

Contraintes : `amount > 0` ; `beneficiary_project_id` différent du projet porteur de la source.

Index : `(source_id)`, `(batch_id)`, `(beneficiary_project_id)`.

### 13.18 `reallocation_batch_documents`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `batch_id` | bigint | clé étrangère |
| `original_filename`, `stored_filename` | varchar | — |
| `mime_type`, `file_size` | varchar, bigint | PDF, 20 Mo maximum |
| `uploaded_by`, `created_at` | — | — |

### 13.19 `audit_logs`

| Colonne | Type | Observation |
|---|---|---|
| `id` | bigint | clé primaire |
| `user_id` | bigint | auteur |
| `action` | text | verbe et cible, par exemple `project.delete` |
| `entity_type`, `entity_id` | text | ressource concernée |
| `details` | jsonb | contexte, valeurs utiles |
| `created_at` | timestamptz | — |

Index : `(created_at desc)`. Aucune opération de modification ou de suppression n'est autorisée sur cette table.

### 13.20 `migration_runs` et `project_budget_legacy_mapping`

`migration_runs` conserve la trace de chaque reprise : source, dates de début et de fin, volumes lus et importés, statut, détail. `project_budget_legacy_mapping` associe une catégorie et une sous-catégorie héritées à un chapitre et un paragraphe du référentiel courant.

### 13.21 Différences avec l'existant à corriger

| Réf. | Point | Traitement |
|---|---|---|
| MOD-8 | Les montants restent exposés en nombre dans certains échanges. | Transmis en chaîne décimale à trois décimales |
| MOD-9 | Les contraintes déclaratives ne sont pas toutes exprimées dans l'outil de modélisation. | Reprises en migration SQL explicite |
| MOD-10 | Les listes sont plafonnées sans pagination. | Pagination système de 50 éléments |
| MOD-11 | Le statut de clôture est recalculé à chaque lecture sans cache. | Conservé en calcul, avec agrégats dédiés |

---

## 14. Référentiels et données de référence

### 14.1 Les onze rubriques

| Rubrique | Libellé métier | Contenu | Parent | Valeurs système |
|---|---|---|---|---|
| `project_category` | Chapitre budgétaire | Chapitres de la nomenclature | — | Valeurs marquées système |
| `project_subcategory` | Paragraphe budgétaire | Paragraphes rattachés à un chapitre | Chapitre | Valeurs marquées système |
| `investment_family` | Famille d'investissement | Infrastructure, embellissement, matériel | — | Valeurs système |
| `investment_category` | Catégorie d'investissement | Voirie, éclairage public, assainissement, eau potable | — | Valeurs système |
| `procedure_type` | Type de procédure | Marché ou consultation | — | Valeurs système |
| `technical_stage` | Étape technique | Étapes du cycle de réalisation | — | Non |
| `operational_status` | État opérationnel | États du projet | — | Valeurs système |
| `document_type_technical` | Type de pièce technique | Rapports, plans, procès-verbaux | — | Non |
| `document_type_finance` | Type de pièce financière | Pièces comptables et justificatifs | — | Non |
| `gis_symbol` | Symbole cartographique | Catégories d'objets sur la carte | — | Non |
| `other_funding_origin` | Origine des autres sources | À qualifier, fonds transféré, autre source non transférée | — | Valeurs système |

### 14.2 Niveaux budgétaires

Le rattachement d'un projet à la nomenclature repose sur la métadonnée `budget_level` :

| Niveau | Rubrique | Métadonnée | Utilisation |
|---|---|---|---|
| Chapitre | `project_category` | `budget_level = chapter` | Obligatoire à la création d'un projet |
| Paragraphe | `project_subcategory` | `budget_level = paragraph` | Facultatif, rattaché au chapitre |

Un chapitre créé sans cette métadonnée n'est pas reconnu comme sélectionnable. Ce point relève de l'écart `SP-ECR-07` : la cible doit soit imposer la métadonnée à la création, soit la déduire automatiquement, mais jamais produire un référentiel inopérant.

### 14.3 Contenu initial

| Réf. | Règle |
|---|---|
| REF-1 | Le chargement initial reprend la nomenclature budgétaire existante, avec ses libellés français et arabes. |
| REF-2 | Les familles, catégories d'investissement, types de procédure et états opérationnels sont créés avec le marquage système. |
| REF-3 | Les valeurs système de nomenclature et les états opérationnels ne peuvent pas être désactivés. |
| REF-4 | Les autres rubriques sont livrées avec un contenu de départ minimal, complété par l'administrateur. |
| REF-5 | Le chargement est idempotent : une valeur déjà présente par couple rubrique et code est mise à jour, jamais dupliquée. |
| REF-6 | Toute insertion ou modification produit une entrée d'historique de paramétrage. |

### 14.4 Règles d'activation

| Réf. | Règle |
|---|---|
| REF-7 | Une valeur désactivée n'est plus proposée en saisie, mais reste lisible sur les enregistrements qui la portent. |
| REF-8 | Un chapitre ne peut être désactivé tant qu'un paragraphe actif y est rattaché. |
| REF-9 | Un paragraphe ne peut exister sans chapitre parent actif. |
| REF-10 | La désactivation d'une valeur encore utilisée ne bloque jamais l'enregistrement d'une fiche existante. |
| REF-11 | Aucune valeur de référentiel n'est supprimée physiquement. |

### 14.5 Table de correspondance héritée

| Réf. | Règle |
|---|---|
| REF-12 | La correspondance entre l'ancienne nomenclature et la nouvelle est stockée, jamais codée en dur. |
| REF-13 | Une correspondance absente produit une valeur « non rattaché » explicite, jamais une affectation arbitraire. |
| REF-14 | La table de correspondance est modifiable par l'administrateur et son historique est conservé. |

---

## 15. Bilinguisme et formats côté service

### 15.1 Répartition des responsabilités

| Élément | Produit par le service métier | Produit par l'interface |
|---|---|---|
| Libellé d'un référentiel | Code, libellé français, libellé arabe | Choix du libellé selon la langue |
| État opérationnel | Code stable | Libellé traduit |
| Montant | Chaîne décimale à trois décimales | Séparateurs et unité selon la langue |
| Date | Chaîne `AAAA-MM-JJ` | Présentation longue |
| Message d'erreur | Code stable et message français | Traduction arabe si disponible, repli sur le français |
| Intitulé saisi par l'utilisateur | Valeur brute | Affichage sans transformation |

### 15.2 Règles

| Réf. | Règle |
|---|---|
| I18N-1 | Aucun libellé métier n'est codé dans le service ; les codes sont stables, les libellés viennent du référentiel. |
| I18N-2 | Le service renvoie toujours les deux libellés lorsqu'ils existent, afin que l'interface puisse basculer sans nouvel appel. |
| I18N-3 | Les messages d'erreur sont identifiés par un code ; le texte français est fourni à titre de repli. |
| I18N-4 | Les valeurs numériques ne sont jamais formatées côté service : la mise en forme est une affaire d'affichage. |
| I18N-5 | Le fuseau de référence est `Africa/Tunis` ; les horodatages sont stockés en temps universel et convertis à l'affichage. |
| I18N-6 | Les noms de fichiers transmis sont encodés de façon à préserver les caractères arabes. |
| I18N-7 | Le sens de lecture est porté par l'interface ; le service n'en dépend jamais. |

---

## 16. Déploiement Docker

### 16.1 Services

| Service | Image | Rôle | Portée réseau | Volume |
|---|---|---|---|---|
| `proxy` | Nginx | Terminaison TLS, routage, en-têtes de sécurité | `edge`, `app` | configuration en lecture seule, certificats |
| `web` | Construction locale, Next.js | Interface | `app` | aucun |
| `api` | Construction locale, NestJS | Service métier | `app`, `data` | `storage` |
| `db` | PostgreSQL 16 | Données | `data` | `postgres_data` |
| `migrate` | Image du service métier | Exécution des migrations puis arrêt | `data` | aucun |
| `backup` | Image légère | Sauvegarde planifiée | `data` | `backups` |

### 16.2 Extrait de composition

```yaml
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: ${POSTGRES_DB}
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks: [data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U $${POSTGRES_USER} -d $${POSTGRES_DB}"]
      interval: 5s
      retries: 10

  api:
    build:
      context: .
      dockerfile: infra/api/Dockerfile
    environment:
      DATABASE_URL: ${DATABASE_URL}
      SESSION_SECRET: ${SESSION_SECRET}
      STORAGE_ROOT: /storage
      TZ: Africa/Tunis
    volumes:
      - storage:/storage
    networks: [app, data]
    depends_on:
      db:
        condition: service_healthy
      migrate:
        condition: service_completed_successfully
    healthcheck:
      test: ["CMD", "node", "dist/healthcheck.js"]
      interval: 30s
      retries: 3

  web:
    build:
      context: .
      dockerfile: infra/web/Dockerfile
    environment:
      API_BASE_URL: http://api:3001
      NEXT_PUBLIC_DEFAULT_LOCALE: fr
    networks: [app]
    depends_on:
      api:
        condition: service_healthy
```

### 16.3 Variables d'environnement

| Variable | Service | Obligatoire | Remarque |
|---|---|---|---|
| `POSTGRES_DB` | `db`, `api` | oui | Nom de la base |
| `POSTGRES_USER` | `db`, `api` | oui | Compte applicatif, distinct du superutilisateur |
| `POSTGRES_PASSWORD` | `db`, `api` | oui | Longueur minimale contrôlée au démarrage |
| `DATABASE_URL` | `api`, `migrate` | oui | Chaîne de connexion complète |
| `SESSION_SECRET` | `api` | oui | Clé de signature ou de chiffrement de session |
| `STORAGE_ROOT` | `api` | oui | Chemin du volume de pièces |
| `MAX_UPLOAD_BYTES` | `api` | non | 20 Mo par défaut |
| `LOG_LEVEL` | `api`, `web` | non | `info` par défaut |
| `TZ` | tous | oui | `Africa/Tunis` |
| `BACKUP_RETENTION_DAYS` | `backup` | non | 30 jours par défaut |
| `SMTP_*` | `api` | non | Réservé à une évolution de notification |

Le fichier `.env.example` documente ces variables sans valeur secrète. Le démarrage échoue si une variable obligatoire manque ou si le mot de passe est trivial.

### 16.4 Ordre de démarrage

1. `db` démarre et devient saine.
2. `migrate` applique les migrations, contrôle la version du schéma, puis s'arrête avec le code zéro.
3. `api` démarre et expose sa sonde de santé.
4. `web` démarre une fois `api` saine.
5. `proxy` démarre en dernier et publie les ports 80 et 443.

Une migration en échec interrompt le démarrage : l'interface et le service métier ne doivent jamais servir sur un schéma partiel.

### 16.5 Import initial

| Réf. | Règle |
|---|---|
| DEP-1 | L'import initial s'exécute une seule fois, sur une base vide. |
| DEP-2 | Il est déclenché explicitement, jamais automatiquement au démarrage en production. |
| DEP-3 | Il est idempotent : un second passage ne duplique aucune donnée. |
| DEP-4 | Il vérifie l'empreinte du fichier source et refuse un fichier modifié sans validation. |
| DEP-5 | Il s'exécute dans une transaction unique et écrit un enregistrement de reprise. |
| DEP-6 | Un import interrompu laisse la base dans son état antérieur. |

### 16.6 Volumes et sauvegardes

| Volume | Contenu | Sauvegarde | Restauration |
|---|---|---|---|
| `postgres_data` | Base complète | Quotidienne, dump compressé | Rechargement du dump |
| `storage` | Pièces | Quotidienne, synchronisation incrémentale | Copie du volume |
| `backups` | Sauvegardes | Conservation 30 jours | Source de restauration |
| `certs` | Certificats TLS | Hors sauvegarde automatique | Réémission |

La sauvegarde de la base et celle des pièces sont **prises au même moment**. Une restauration n'est déclarée valide qu'après vérification de cohérence entre les enregistrements et les fichiers.

### 16.7 Reverse proxy et TLS

| Réf. | Règle |
|---|---|
| DEP-7 | Seul le proxy publie des ports vers l'extérieur. |
| DEP-8 | Les en-têtes de sécurité sont ajoutés par le proxy, sans dépendre de l'application. |
| DEP-9 | Le proxy transmet l'adresse d'origine et l'identifiant de corrélation. |
| DEP-10 | La taille maximale du corps de requête est fixée à 21 Mo, marge comprise. |
| DEP-11 | Les certificats sont renouvelés automatiquement et leur expiration est surveillée. |
| DEP-12 | Le service métier refuse toute requête dont l'en-tête d'origine n'est pas celui du proxy. |

### 16.8 Ressources et limites

| Service | Mémoire indicative | Processeurs | Remarque |
|---|---|---|---|
| `db` | 2 Go | 2 | Ajustable selon la volumétrie |
| `api` | 1 Go | 2 | Traitement des pièces en flux |
| `web` | 1 Go | 1 | Rendu serveur |
| `proxy` | 256 Mo | 1 | — |

Chaque service dispose d'une limite mémoire et d'une politique de redémarrage `unless-stopped`.

---

## 17. Exploitation

### 17.1 Journaux

| Réf. | Règle |
|---|---|
| OPS-1 | Les journaux sont écrits sur la sortie standard, au format structuré. |
| OPS-2 | Chaque ligne porte l'horodatage, le niveau, le service, l'identifiant de corrélation et l'auteur lorsqu'il est connu. |
| OPS-3 | Aucun mot de passe, jeton, contenu de pièce ou donnée personnelle sensible n'est journalisé. |
| OPS-4 | Les erreurs applicatives sont journalisées avec leur identifiant de corrélation, restitué à l'utilisateur. |
| OPS-5 | La rotation et la conservation sont assurées par l'exploitant, avec une durée minimale de quatre-vingt-dix jours. |

### 17.2 Supervision

| Indicateur | Seuil d'alerte | Action |
|---|---|---|
| Disponibilité de la sonde de santé | Deux échecs consécutifs | Redémarrage automatique puis alerte |
| Espace disque du volume de pièces | 80 % d'occupation | Alerte, purge des fichiers temporaires |
| Espace disque de la base | 80 % d'occupation | Alerte, archivage |
| Échec de sauvegarde | Une occurrence | Alerte immédiate |
| Erreurs serveur | Plus de dix par heure | Analyse |
| Tentatives de connexion refusées | Pic anormal | Vérification de sécurité |

### 17.3 Procédures courantes

| Procédure | Étapes | Vérification |
|---|---|---|
| Mise à jour applicative | Sauvegarde, arrêt de `web` et `api`, nouvelles images, migrations, redémarrage, contrôle de santé | Parcours de fumée sur cinq écrans |
| Restauration | Arrêt des services, restauration de la base et du volume, redémarrage, contrôle d'intégrité | Comparaison du nombre d'enregistrements et de fichiers |
| Rotation d'un secret | Nouvelle valeur, redémarrage progressif, invalidation des sessions | Connexion réussie, ancienne session refusée |
| Purge des pièces orphelines | Exécution de la tâche, contrôle du journal | Aucune pièce référencée supprimée |
| Changement de certificat | Dépôt du nouveau certificat, rechargement du proxy | Contrôle de la chaîne et de la date |

### 17.4 Objectifs de reprise

| Indicateur | Cible |
|---|---|
| Perte de données maximale acceptable | 24 heures |
| Durée de rétablissement cible | 4 heures |
| Fréquence de test de restauration | Trimestrielle |
| Conservation des sauvegardes | 30 jours |

### 17.5 Fin de vie et archivage

| Réf. | Règle |
|---|---|
| OPS-6 | Les projets clos depuis plus de dix ans peuvent être archivés sur un export signé, sans suppression. |
| OPS-7 | L'archivage conserve la traçabilité et les pièces associées. |
| OPS-8 | Aucune donnée n'est supprimée sans décision explicite et journalisée. |

---

## 18. Stratégie de tests

### 18.1 Niveaux

| Niveau | Objet | Outil | Part de la matrice |
|---|---|---|---|
| Unitaire | Politiques métier : clôture, reliquat, réaffectation, formats | Vitest | Cas de calcul |
| Intégration | Modules avec base réelle, transactions, contraintes | Supertest, base éphémère | Cas d'erreur et de limite |
| Contrat | Conformité des schémas d'échange et des codes d'erreur | Vitest, schémas partagés | Tous les cas d'écriture |
| Bout en bout | Parcours dans un navigateur, y compris le sens arabe | Playwright | Parcours nominaux et droits |
| Fonctionnel | Matrice de tests de `docs/matrice-tests-fonctionnels.md` | Manuel ou outillé | 277 cas |
| Migration | Rejeu des migrations sur base vierge et sur copie de production | Script dédié | Contrôles de schéma |
| Restauration | Sauvegarde puis restauration complète | Script dédié | Contrôle d'intégrité |

### 18.2 Règles

| Réf. | Règle |
|---|---|
| TST-1 | Chaque cas de la matrice fonctionnelle est rattaché à au moins un test automatisé ou à une fiche d'exécution manuelle. |
| TST-2 | Les cas de type Droits sont automatisés en priorité, car ils protègent la séparation technique et financière. |
| TST-3 | Les cas de type Limite portent sur les bornes exactes : 20 Mo, 21 Mo, 25 %, 12 caractères, disponible nul. |
| TST-4 | Les jeux de données de la matrice servent de base aux tests d'intégration. |
| TST-5 | Un cas d'écart constaté porte deux résultats attendus : comportement actuel et comportement après correction. |
| TST-6 | Aucune livraison n'est acceptée si un cas de type Droits ou un cas financier est en échec. |
| TST-7 | La couverture de code n'est pas un critère suffisant ; la couverture fonctionnelle fait foi. |

### 18.3 Chaîne d'intégration continue

| Étape | Contenu | Blocage |
|---|---|---|
| 1 | Installation déterministe des dépendances | Oui |
| 2 | Vérification du typage et du format | Oui |
| 3 | Analyse statique | Oui |
| 4 | Tests unitaires | Oui |
| 5 | Construction des images | Oui |
| 6 | Démarrage de la pile de test | Oui |
| 7 | Migrations sur base vierge | Oui |
| 8 | Tests d'intégration et de contrat | Oui |
| 9 | Tests de bout en bout | Oui |
| 10 | Publication des images et rapport de couverture | Non |

### 18.4 Traçabilité

| Élément | Contenu |
|---|---|
| Référence de cas | `TC-<domaine>-<numéro>` |
| Exigence | `SP-<domaine>-<numéro>` |
| Récit | `US-<domaine>-<numéro>` |
| Test automatisé | Nom du fichier et nom du test, repris dans un tableau de correspondance |

Un tableau de correspondance cas vers test est tenu à jour dans le dépôt et vérifié en intégration continue : un cas sans test ni fiche manuelle fait échouer la vérification.

---

## 19. Décisions ouvertes

### 19.1 Décisions proposées, à confirmer

| Réf. | Sujet | Proposition | Alternative | Impact si changement |
|---|---|---|---|---|
| DEC-1 | Accès aux données | Prisma | TypeORM, SQL explicite | Réécriture de la couche de dépôt |
| DEC-2 | Exposition du service métier | Appels internes depuis le serveur Next.js | Service exposé publiquement avec jeton | Gestion de session et surface d'attaque |
| DEC-3 | Pagination | 50 éléments par défaut, 200 au maximum | Conserver les plafonds actuels | Écran de liste et contrats |
| DEC-4 | Stratégie de langue | Cookie, sans préfixe d'adresse | Préfixe `/fr` et `/ar` | Référencement et partage de liens |
| DEC-5 | Bibliothèque de composants | Composants internes | Bibliothèque tierce | Charte graphique et accessibilité |
| DEC-6 | Stockage des pièces | Volume local | Stockage objet compatible | Volume et procédure de sauvegarde |
| DEC-7 | Identité | Comptes locaux | Annuaire d'entreprise | Module d'accès |
| DEC-8 | Supervision | Journaux structurés et sonde | Chaîne complète de métriques | Exploitation |

### 19.2 Points à arbitrer avec la maîtrise d'ouvrage

| Réf. | Point | Question |
|---|---|---|
| DEC-9 | Écart `SP-ECR-07` | La métadonnée de niveau budgétaire est-elle imposée à la création ou déduite ? |
| DEC-10 | Écart `SP-ECR-09` | L'origine « à qualifier » doit-elle bloquer la réaffectation ? |
| DEC-11 | Écart `SP-ECR-13` | Quel total de crédits consommés fait foi : paiements détaillés ou cumul hérité ? |
| DEC-12 | Écart `SP-ECR-14` | La pagination est-elle acceptée comme évolution fonctionnelle ? |
| DEC-13 | Pièces de suivi | La suppression individuelle est-elle souhaitée ? |
| DEC-14 | Comptes | La modification et la désactivation sont-elles nécessaires dès la première version ? |

### 19.3 Règles de gouvernance

| Réf. | Règle |
|---|---|
| DEC-15 | Toute décision contraire à ce document est consignée, datée et motivée. |
| DEC-16 | Un changement de version majeure d'une brique fait l'objet d'une analyse d'impact. |
| DEC-17 | Les contrats d'échange sont versionnés ; une rupture de contrat impose une nouvelle version de chemin. |

---

## 20. Annexes

### 20.1 Matrice domaine, module, écran et tables

| Chapitre | Module | Écran principal | Tables |
|---|---|---|---|
| SP-CTX | — | — | — |
| SP-ACT | `access` | `/login` | `app_users` |
| SP-NAV | `web` | coquille | — |
| SP-DASH | `dashboard` | `/dashboard` | `projects`, `project_payments`, `project_followups`, `project_residual_sources` |
| SP-PROJ | `projects` | `/projects` | `projects`, `project_history` |
| SP-FICH | `projects`, `responsibilities` | `/projects/[code]` | `projects`, `project_responsibilities`, `project_history` |
| SP-SUIV | `follow-ups` | onglet technique | `project_followups`, `project_followup_documents` |
| SP-FIN | `payments` | onglet financier | `project_payments`, `project_payment_documents`, `projects` |
| SP-CLOT | `closeout` | onglet financier | `projects` |
| SP-REL | `residuals`, `reallocations` | `/residuals` | `project_residual_sources`, `reallocation_batches`, `reallocation_allocations`, `reallocation_batch_documents` |
| SP-DOC | `documents` | `/documents` | `project_documents`, `project_followup_documents`, `project_payment_documents` |
| SP-SIG | `geographies` | `/map` | `project_geometries` |
| SP-PAR | `settings` | `/settings` | `app_settings`, `app_settings_history`, `project_budget_legacy_mapping` |
| SP-CPT | `users` | `/users` | `app_users` |
| SP-REU | `dashboard` | `/meeting` | `projects`, `project_followups` |
| SP-RAP | `reporting` | `/reports` | `projects`, `project_followups`, `project_payments` |
| SP-TRA | `common/history`, `common/audit` | historique et journal | `project_history`, `audit_logs`, `app_settings_history` |
| SP-FMT | `format`, `i18n` | tous | `app_settings` |
| SP-TRV | `policies` | tous | toutes |
| SP-TEC | `infra` | — | — |

### 20.2 Glossaire technique

| Terme | Définition |
|---|---|
| Monorepo | Dépôt unique contenant plusieurs applications et paquets partagés |
| Rendu serveur | Génération de la page côté serveur avant envoi au navigateur |
| Composant serveur | Composant exécuté uniquement côté serveur, sans code envoyé au navigateur |
| Action serveur | Fonction d'écriture invoquée par l'interface mais exécutée côté serveur |
| Module | Regroupement cohérent de contrôleurs, services et schémas pour un domaine |
| Garde-fou | Contrôle exécuté avant le traitement d'une requête |
| Intercepteur | Traitement transverse autour d'une requête, par exemple l'audit |
| Transaction | Ensemble d'opérations validées ensemble ou annulées ensemble |
| Verrou consultatif | Verrou logique posé sur une clé, sans bloquer la table entière |
| Migration | Évolution versionnée et rejouable du schéma de données |
| Sonde de santé | Point d'entrée technique indiquant si le service est apte à servir |
| Identifiant de corrélation | Identifiant unique reliant une requête à ses lignes de journal |
| Volume | Espace de stockage persistant attaché à un conteneur |
| Reverse proxy | Composant qui reçoit les requêtes externes et les répartit vers les services |
| RPO | Perte de données maximale acceptable, exprimée en durée |
| RTO | Durée de rétablissement cible après incident |

### 20.3 Correspondance avec les livrables fonctionnels

| Livrable | Fichier | Lien avec ce document |
|---|---|---|
| Spécification fonctionnelle | `docs/specification-fonctionnelle.md` | Source des règles métier et des exigences `SP-TEC` |
| Récits utilisateurs | `docs/user-stories.md` | Parcours couverts par les écrans décrits |
| Matrice de tests | `docs/matrice-tests-fonctionnels.md` | Cas repris par la stratégie de tests |

### 20.4 Historique du document

| Version | Date | Nature |
|---|---|---|
| 1.0 | 1er décembre 2026 | Version initiale de la cible technique |
| 1.1 | 7 décembre 2026 | Ajout de la section 21 (état observé de l'implémentation auditée) et des renvois d'audit ; la cible des sections 1 à 20 reste inchangée |

---

## 21. État observé de l'implémentation auditée

### 21.1 Objet et statut

Cette section consigne l'état constaté lors de l'audit du **7 décembre 2026**. Elle **ne modifie pas la cible normative** décrite aux sections 1 à 20 : elle documente les écarts de contrat à arbitrer, afin que les deux applications puissent être alignées sans ambiguïté.

Les constats détaillés, leurs preuves et leur classification figurent dans `docs/audit-application-web.md` (références `F-01` à `F-20`). Les références `OBS-` sont locales à la présente section.

### 21.2 Écarts de contrat d'interface

| Réf. | Point | Cible | Observé | Conséquence | Suite |
|---|---|---|---|---|---|
| OBS-API-01 | Préfixe du contrat | `/api/v1` (§10.1, API-G1) | `/api` | Clients non versionnés, rupture de contrat non traçable | Trancher DEC-17 |
| OBS-API-02 | Chemin inconnu | `404` au format `DTO-ErrorResponse` (§12.2, §12.3) | Page HTML avec statut 200, y compris `/api/v1/*` | Succès apparent, supervision et tests de contrat aveugles | Corriger |
| OBS-API-03 | Pagination | 50 par défaut, 200 au maximum (§12.1, API-C1) | Aucune pagination | Listes tronquées sans indication | Trancher DEC-3, DEC-12 |
| OBS-API-04 | Routes d'écran | Routes distinctes par page (§5.2) | Application monopage, URL unique, sections masquées, fiche en boîte de dialogue | Pas de lien profond ni de retour arrière par page | Arbitrer |
| OBS-API-05 | Sonde de santé | `/api/v1/health` (§10.12, API-SYS-01) | `/api/health` avec `status`, `database`, `version` | Chemin hors contrat ; supervision à adapter | Aligner |
| OBS-API-06 | Cookie de session | `httpOnly`, `Secure`, `SameSite=Lax` (§9.2, SEC-S1 ; §5.6, UI-S1) | `document.cookie` vide, donc `httpOnly` ; `Secure` non vérifiable en HTTP local | Conforme sur le point observable ; reste à vérifier en production | Vérifier |
| OBS-API-07 | Politique de sécurité de contenu | Présence systématique (§9.4, SEC-W3) | Absente | Surface d'injection non réduite | Corriger |
| OBS-API-08 | En-têtes de sécurité | Jeu complet (§9.4, SEC-W3) | Partiels | Durcissement incomplet | Compléter |
| OBS-API-09 | Points d'entrée des reliquats | `/residual-sources`, `/reallocation-batches` (§10.8) | `/api/reallocations` | Nommage et découpage différents | Aligner |
| OBS-API-10 | Champs de liste des projets | Liste et détail cohérents (§10.3, §11.2) | `/api/projects` omet `start_date` et `duration_months` ; le détail les renvoie | Calcul du retard impossible depuis la liste ; compteur faux (F-05) | Corriger |

### 21.3 Modèle de données observé

| Réf. | Point | Cible | Observé | Constat | Suite |
|---|---|---|---|---|---|
| OBS-DAT-01 | Objets « marchés » | Hors périmètre (§1.1, SP-CTX-05) | Champs, table et point d'entrée `/api/projects/{id}/markets` ; action « Résilier le marché » | F-19, F-20 ; `SP-ECR-25` | Retirer ou approuver |
| OBS-DAT-02 | Doublon de chapitre | Code unique par rubrique (§13.4, §14.1) | Libellé « Études » porté par `Etudes` et `06.600` | F-17 ; `SP-ECR-24` | Fusionner ou désactiver |
| OBS-DAT-03 | Niveau budgétaire | Métadonnée `budget_level` exigée ou déduite (§14.2) | Non collectée par le paramétrage | F-04 ; `SP-ECR-07` | Trancher DEC-9 |

### 21.4 Sécurité observée

| Réf. | Vérification | Résultat | Conclusion |
|---|---|---|---|
| OBS-SEC-01 | Jeton lisible en JavaScript | `document.cookie` vide | Conforme à SEC-S1 sur le point observable |
| OBS-SEC-02 | `Secure` et `SameSite` | Non vérifiables sur `http://localhost` | À contrôler en production |
| OBS-SEC-03 | Politique de sécurité de contenu | Absente | Non conforme à SEC-W3 |
| OBS-SEC-04 | En-têtes de sécurité | Partiels | À compléter |
| OBS-SEC-05 | Test d'intrusion | Non réalisé | Hors périmètre de l'audit |

### 21.5 Conséquences sur les décisions ouvertes

| Décision | Constat | Statut |
|---|---|---|
| DEC-1 (Prisma) | Non vérifiable sans inspection du code source | UNCLEAR |
| DEC-2 (exposition du service) | Un seul service sert l'interface et l'API ; la cible prévoit des appels internes | Écart de fait, à trancher |
| DEC-3 (pagination) | Non appliquée | Ouverte |
| DEC-4 (langue par cookie) | Pas de préfixe d'adresse observé | Conforme à la proposition |
| DEC-6 (stockage des pièces) | Non vérifié | Ouverte |
| DEC-17 (versionnement du contrat) | Non appliqué | Ouverte |

### 21.6 Conclusion

L'implémentation auditée est fonctionnelle et cohérente sur les parcours nominaux, mais elle ne respecte pas encore le contrat d'interface de la cible : versionnement, erreurs normalisées, pagination, routes et en-têtes de sécurité. Ces écarts sont sans effet sur les règles métier, qui restent définies par la spécification fonctionnelle. Leur correction ou leur acceptation doit faire l'objet d'une décision consignée, conformément à `DEC-15` et `SP-TEC-07`.
