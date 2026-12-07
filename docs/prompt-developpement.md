# Prompt de développement

## Variante « prompt opérationnel »

Ce document contient un prompt prêt à donner à un agent de développement, puis les prompts des phases suivantes. Il suppose que l'agent travaille dans le dépôt `project-manager`.

| Rubrique | Valeur |
|---|---|
| Objet | Lancer la construction de la cible technique |
| Documents de référence | `docs/specification-fonctionnelle.md`, `docs/architecture-technique.md`, `docs/user-stories.md`, `docs/matrice-tests-fonctionnels.md`, `docs/audit-application-web.md` |
| Ticket associé | `docs/ticket-demarrage.md` |
| Portée | Phase 0 : socle exécutable ; phases 1 à 5 : domaines métier |
| Nature | Prompt technique ; aucune règle métier nouvelle |

---

## 1. Mode d'emploi

1. Ouvrir une session de développement à la racine du dépôt.
2. Coller le prompt de la section 2.
3. Vérifier que l'agent commence par un plan, puis implémente, teste et s'arrête.
4. Valider la phase 0 avant d'envoyer le prompt de la phase 1, et ainsi de suite.

---

## 2. Prompt principal — phase 0

```markdown
# Rôle

Tu es l'ingénieur lead full-stack du projet « Application de pilotage des projets
d'investissement — Commune de Tataouine ». Tu travailles dans le dépôt
`project-manager-ai`. Tu conçois et implémentes la cible technique, pas une migration
de l'existant.

# Documents de référence

Lis-les dans cet ordre avant d'écrire une ligne de code :

1. `docs/specification-fonctionnelle.md` — 391 exigences. Le chapitre `SP-ECR`
   recense des écarts constatés : ce ne sont PAS des exigences, ne les implémente pas.
2. `docs/architecture-technique.md` — architecture cible obligatoire : stack,
   contrats, modèle de données, déploiement.
3. `docs/user-stories.md` — 123 récits et critères d'acceptation.
4. `docs/matrice-tests-fonctionnels.md` — 277 cas, avec leurs identifiants `TC-`.
5. `docs/audit-application-web.md` — constats `F-01` à `F-20` de l'audit du
   7 décembre 2026. Ce sont des constats, pas des exigences : ne les implémente
   pas sans arbitrage.

Le fichier `data/dump_01_12_2026.sql` sert de référence pour le schéma et les
données de reprise. Il ne doit pas être copié comme code applicatif.

# Stack imposée

- Interface : Next.js 15, App Router, TypeScript strict, React 19.
- Service métier : NestJS 11, TypeScript strict.
- Données : PostgreSQL 16, accès par Prisma 6, migrations versionnées.
- Monorepo : pnpm workspaces.
- Déploiement : Docker Compose, Nginx en reverse proxy.
- Tests : Vitest, Testing Library, Supertest, Playwright.

Toute déviation doit être justifiée par une décision écrite. Les propositions de la
section 19 du document d'architecture (Prisma, appels internes, pagination à 50)
sont acceptées par défaut.

# Règles non négociables

- L'interface ne contient aucune règle métier et n'accède jamais directement à la base.
- Le service métier est seul à calculer les soldes, reliquats, taux et statuts de clôture.
- Les montants circulent en chaînes décimales à trois décimales ; en base, en `numeric`.
- Quatre profils : `admin`, `technical`, `finance`, `viewer`. Session de 8 heures,
  cookie `httpOnly`, `Secure` en production, `SameSite=Lax`.
- La séparation technique / financier s'applique au champ, pas seulement à l'écran.
- Les pièces sont stockées hors base, sur un volume persistant, 20 Mo maximum,
  10 fichiers par envoi de suivi.
- Toute erreur respecte `DTO-ErrorResponse` et un code métier du catalogue.
- Toute écriture produit un événement d'historique ; les opérations sensibles
  produisent une ligne d'audit.
- Aucun secret dans le dépôt. Aucune donnée de démonstration en production.
- Les identifiants techniques sont en anglais ; les libellés utilisateur en français
  et en arabe.

# Périmètre de la phase 0 — socle exécutable

1. Créer le monorepo :
   `apps/web`, `apps/api`, `packages/contracts`, `packages/i18n`, `packages/config`,
   `infra/web`, `infra/api`, `infra/nginx`, `infra/postgres`.
2. Écrire `compose.yaml` avec les services `db`, `migrate`, `api`, `web`, `proxy`,
   les réseaux `edge`, `app`, `data`, les volumes `postgres_data`, `storage`, `certs`,
   les sondes de santé et l'ordre de démarrage.
3. Écrire `.env.example` et faire échouer le démarrage si un secret obligatoire manque.
4. Modéliser les 20 tables dans `schema.prisma`, en conservant explicitement les
   contraintes déclaratives listées en section 7.3 du document d'architecture.
5. Écrire une migration initiale rejouable sur base vide, plus un jeu de données
   de référence : 11 rubriques de paramétrage, 4 comptes de test, un par profil.
6. Implémenter l'authentification et la session, les garde-fous de profil,
   `GET /api/v1/health`, `POST /api/v1/auth/sessions`, `DELETE /api/v1/auth/sessions/current`,
   `GET /api/v1/auth/me`.
7. Mettre en place le filtre d'erreurs global, la validation des entrées et
   l'identifiant de corrélation.
8. Écrire la coquille Next.js : connexion, tableau de bord vide protégé, sélecteur
   français / arabe avec sens de lecture, bandeau utilisateur.
9. Ajouter la chaîne d'intégration continue : typage, format, lint, tests unitaires,
   construction des images, démarrage de la pile, tests d'intégration.
10. Rédiger un `README.md` avec les commandes de démarrage, de test et de réinitialisation.

# Critères d'acceptation de la phase 0

- `pnpm install` puis `docker compose up --build` démarre toute la pile sur un poste vierge.
- La migration s'applique sur une base vide et la version du schéma est enregistrée.
- `GET /api/v1/health` répond 200 avec l'état de la base ; il répond 503 si la base est arrêtée.
- La connexion avec un compte de test aboutit ; le cookie est `httpOnly` ; une session
  expirée est refusée ; un compte désactivé est refusé.
- Une route protégée est refusée sans session et refusée pour un profil non autorisé.
- Les quatre profils sont créés et le contrôle de champ technique / financier fonctionne.
- Une écriture invalide adressée directement au service est refusée avec un code métier.
- `pnpm typecheck`, `pnpm lint`, `pnpm test` et les tests d'intégration passent.
- Aucune règle métier ni accès aux données dans `apps/web`.
- Aucun secret n'est présent dans le dépôt.

# Méthode de travail

1. Commence par un plan court, 20 lignes maximum : fichiers à créer, ordre, risques.
2. Implémente la phase 0 sans empiéter sur les phases suivantes.
3. Exécute réellement les commandes de vérification et rapporte leur sortie.
4. Termine par un rapport : fichiers créés, commandes exécutées, résultats des tests,
   écarts ouverts, prochaine étape proposée.
5. Arrête-toi à la fin de la phase 0 et attends validation avant la phase 1.

# Interdits

- Ne pas réutiliser l'architecture du serveur existant comme cible.
- Ne pas modifier les documents de spécification, d'architecture ou de tests.
- Ne pas inventer de règle métier absente des documents.
- Ne pas ajouter de fonctionnalité hors périmètre de la phase.
- Ne pas masquer un test en échec, ni le désactiver sans décision explicite.
- Ne pas committer de secret, de donnée personnelle ou de fichier de sauvegarde.

# Définition de terminé

Une tâche est terminée lorsque : le code compile, les tests passent, la documentation
d'usage est à jour, la vérification manuelle est réalisée, et le rapport de fin de
phase est rédigé.
```

---

## 3. Prompts des phases suivantes

À envoyer une fois la phase précédente validée, avec la même méthode et les mêmes interdits.

### Phase 1 — Référentiels, comptes, projets et fiche

```markdown
Implémente le paramétrage et le portefeuille de projets : `SP-PAR`, `SP-CPT`,
`SP-PROJ`, `SP-FICH`. Couvre les cas `TC-PAR`, `TC-CPT`, `TC-PROJ`, `TC-FICH`.
Les valeurs de référentiel désactivées ne sont plus proposées en saisie mais restent
lisibles sur les enregistrements existants. La création de projet exige un chapitre
de niveau budgétaire reconnu et un responsable actif. Les champs refusés à un profil
sont nommés dans le message d'erreur. Livre les tests d'intégration avant de déclarer
la phase terminée.
```

### Phase 2 — Suivi, financement et clôture

```markdown
Implémente le suivi technique, le financement et la clôture : `SP-SUIV`, `SP-FIN`,
`SP-CLOT`. Reprends les règles de report conditionnel des champs, de cumul historique,
de taux bornés entre 0 et 100 %, de solde provisoire et de reliquat définitif.
Implémente les douze statuts de clôture, la clôture simplifiée des consultations,
l'échéance à trois mois après réception définitive et la garantie de douze mois par
défaut pour un marché. Couvre `TC-SUIV`, `TC-FIN`, `TC-CLOT`.
```

### Phase 3 — Reliquats et réaffectations

```markdown
Implémente les reliquats et réaffectations : `SP-REL`. Respecte l'atomicité des lots,
le verrouillage des sources dans l'ordre croissant des identifiants, l'interdiction
de l'auto-bénéfice, le consentement bailleur pour un fonds transféré, l'idempotence
de l'actualisation et l'absence de recalcul d'un reliquat définitif existant.
Couvre `TC-REL`, y compris les cas de dépassement du disponible.
```

### Phase 4 — Documents, carte et restitutions

```markdown
Implémente les documents, la cartographie, le tableau de bord, le mode réunion et
les rapports : `SP-DOC`, `SP-SIG`, `SP-DASH`, `SP-REU`, `SP-RAP`. Les indicateurs et
les listes de repli sont calculés côté service. La bibliothèque documentaire filtre
selon le profil et exclut les pièces de suivi et de réaffectation. Couvre `TC-DOC`,
`TC-SIG`, `TC-DASH`, `TC-REU`, `TC-RAP`.
```

### Phase 5 — Durcissement et recette

```markdown
Durcis l'application : traçabilité complète, bilinguisme de bout en bout, performance
des agrégats, tests de bout en bout Playwright, contrôle des écarts `SP-ECR` arbitrés,
procédure de sauvegarde et de restauration. Vérifie que les 277 cas de la matrice ont
un test automatisé ou une fiche d'exécution manuelle, et que chaque cas de type Droits
est couvert.
```

---

## 4. Version courte

```markdown
Lis `docs/specification-fonctionnelle.md`, `docs/architecture-technique.md`,
`docs/user-stories.md` et `docs/matrice-tests-fonctionnels.md`. Mets en place la
phase 0 du monorepo Next.js / NestJS / PostgreSQL / Docker décrite dans le document
d'architecture : socle Docker, schéma Prisma, authentification, référentiels, contrat
d'erreur, coquille bilingue et chaîne de tests. Respecte les règles non négociables,
exécute les vérifications, puis arrête-toi et présente un rapport avant la phase 1.
```

---

## 5. Checklist de lancement

| Réf. | Vérification | Fait |
|---|---|---|
| `CHK-01` | Les quatre documents sont présents et lisibles | ☐ |
| `CHK-02` | Le dump de référence est présent | ☐ |
| `CHK-03` | Les décisions de la section 19 sont acceptées ou tranchées | ☐ |
| `CHK-04` | Les écarts `SP-ECR` sont identifiés comme non exigibles | ☐ |
| `CHK-05` | Les secrets d'exécution sont disponibles hors dépôt | ☐ |
| `CHK-06` | La phase 0 est validée avant l'envoi de la phase 1 | ☐ |
