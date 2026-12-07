# Ticket de démarrage — Socle technique

## Variante « spécification de tâche »

| Rubrique | Valeur |
|---|---|
| Identifiant | `DEV-000` |
| Titre | Initialiser le socle technique de l'application |
| Type | Tâche technique structurante |
| Priorité | Haute |
| Dépend de | Aucune |
| Bloque | `DEV-001` à `DEV-005` |
| Références | `SP-TEC-01` à `SP-TEC-07`, `docs/architecture-technique.md` |
| Documents liés | `docs/specification-fonctionnelle.md`, `docs/user-stories.md`, `docs/matrice-tests-fonctionnels.md`, `docs/audit-application-web.md` |
| Nature | Technique ; aucune règle métier nouvelle |

---

## 1. Contexte

L'application actuelle est un serveur unique avec une interface statique. La cible retenue est une architecture séparée : interface Next.js, service métier NestJS, base PostgreSQL, déploiement Docker Compose. Cette tâche construit le socle sur lequel toutes les fonctionnalités métier seront développées.

Le dépôt contient déjà les quatre documents de référence et le fichier de reprise `data/dump_01_12_2026.sql`. Aucun code cible n'existe encore.

## 2. Objectif

Livrer un socle exécutable, testé et documenté qui permet de démarrer, se connecter, vérifier son profil et poser les fondations des contrats d'échange, sans implémenter de fonctionnalité métier.

## 3. Périmètre inclus

| Réf. | Élément | Attendu |
|---|---|---|
| `DEV-000-01` | Monorepo | `apps/web`, `apps/api`, `packages/contracts`, `packages/i18n`, `packages/config`, `infra/` |
| `DEV-000-02` | Déploiement | `compose.yaml` avec `db`, `migrate`, `api`, `web`, `proxy` ; réseaux et volumes |
| `DEV-000-03` | Configuration | `.env.example`, échec au démarrage si un secret obligatoire manque |
| `DEV-000-04` | Modèle de données | 20 tables Prisma, contraintes déclaratives conservées |
| `DEV-000-05` | Migration | Migration initiale rejouable sur base vide |
| `DEV-000-06` | Données de référence | 11 rubriques de paramétrage, 4 comptes de test, un par profil |
| `DEV-000-07` | Authentification | Session de 8 heures, cookie `httpOnly`, compte désactivé refusé |
| `DEV-000-08` | Contrôle d'accès | Garde-fous de profil et de périmètre |
| `DEV-000-09` | Contrats techniques | Filtre d'erreurs, validation, identifiant de corrélation, sonde de santé |
| `DEV-000-10` | Interface | Connexion, tableau de bord vide protégé, bascule français / arabe |
| `DEV-000-11` | Chaîne de qualité | Typage, format, lint, tests, construction des images, intégration continue |
| `DEV-000-12` | Documentation d'usage | `README.md` avec démarrage, tests et réinitialisation |

## 4. Hors périmètre

- Toute fonctionnalité métier : projets, suivis, paiements, clôture, reliquats, documents, carte, tableaux de bord, rapports.
- Toute reprise de données réelle : seul le schéma et le jeu de référence sont concernés.
- Toute reprise du code existant comme architecture cible.
- Toute modification des documents de spécification, d'architecture, de récits ou de tests.

## 5. Contraintes

| Réf. | Contrainte |
|---|---|
| `C-01` | Stack imposée : Next.js 15, NestJS 11, PostgreSQL 16, Prisma 6, pnpm, Docker Compose, Nginx. |
| `C-02` | Aucune règle métier et aucun accès aux données dans l'interface. |
| `C-03` | Montants transmis en chaînes décimales à trois décimales ; en base, type numérique exact. |
| `C-04` | Quatre profils : administrateur, technique, financier, consultation seule. |
| `C-05` | Séparation technique / financier appliquée au champ, pas seulement à l'écran. |
| `C-06` | Pièces stockées hors base, sur un volume persistant, 20 Mo maximum. |
| `C-07` | Toute erreur respecte le format normalisé et un code métier stable. |
| `C-08` | Toute écriture est historisée ; les opérations sensibles sont auditées. |
| `C-09` | Aucun secret dans le dépôt ; les secrets viennent de l'environnement. |
| `C-10` | Identifiants techniques en anglais, libellés utilisateur en français et en arabe. |

## 6. Critères d'acceptation

| Réf. | Critère | Vérification |
|---|---|---|
| `CA-01` | La pile démarre sur un poste vierge | `pnpm install` puis `docker compose up --build` ; les cinq services deviennent sains |
| `CA-02` | La migration s'applique sur une base vide | Exécution de `migrate`, contrôle de la version de schéma |
| `CA-03` | La sonde de santé est fiable | 200 avec base disponible ; 503 avec base arrêtée |
| `CA-04` | La connexion fonctionne | Un compte de test ouvre une session ; le cookie est `httpOnly` |
| `CA-05` | La session expire | Au-delà de huit heures, toute action est refusée |
| `CA-06` | Un compte désactivé est refusé | Connexion refusée malgré un mot de passe correct |
| `CA-07` | Les profils sont contrôlés | Une route réservée refuse un profil non autorisé |
| `CA-08` | Les champs sont séparés | Un champ technique envoyé par le financier est refusé et nommé |
| `CA-09` | Le service ne fait pas confiance à l'interface | Une écriture invalide adressée directement au service est refusée |
| `CA-10` | Le format d'erreur est unique | Toute erreur contient code, message, détails et identifiant de corrélation |
| `CA-11` | La qualité est vérifiée | Typage, lint, tests unitaires et tests d'intégration passent |
| `CA-12` | Le dépôt est propre | Aucun secret, aucune donnée de démonstration en production |

## 7. Livrables

| Livrable | Emplacement |
|---|---|
| Monorepo et configuration | Racine, `apps/`, `packages/`, `infra/` |
| Composition Docker | `compose.yaml`, `infra/` |
| Schéma et migration | `apps/api/prisma/` |
| Jeu de référence | `apps/api/prisma/seed/` |
| Contrat partagé | `packages/contracts/` |
| Interface de connexion | `apps/web/src/app/login/` |
| Chaîne d'intégration continue | `.github/workflows/` ou équivalent |
| Documentation d'usage | `README.md` |

## 8. Définition de terminé

- Le code compile, les tests passent, les critères d'acceptation sont vérifiés.
- Le rapport de fin de tâche liste les fichiers créés, les commandes exécutées et leurs résultats.
- Les écarts éventuels sont documentés, jamais masqués.
- La tâche s'arrête à la fin du socle ; la phase suivante attend une validation.

## 9. Risques et points d'attention

| Risque | Prévention |
|---|---|
| Contraintes déclaratives perdues à la modélisation | Migration SQL explicite et contrôle comparatif avec le dump |
| Session exposée au navigateur | Cookie `httpOnly`, appels internes depuis le serveur Next |
| Règle métier dupliquée dans l'interface | Revue de code et test dédié `TC-TEC-02` |
| Secrets dans les images | Injection par l'environnement, `.env` exclu du dépôt |
| Démarrage sur schéma partiel | Le service métier ne démarre qu'après migration réussie |
| Reprise des écarts d'audit comme cible | Les constats `F-01` à `F-20` sont des constats, pas des exigences : les arbitrer avant toute implémentation |

## 10. Consigne d'exécution

Lire les quatre documents de référence, produire un plan de moins de vingt lignes, implémenter uniquement le périmètre ci-dessus, exécuter les vérifications, puis présenter un rapport et s'arrêter.
