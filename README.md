# Project Manager — socle technique

Monorepo de l’application de pilotage des projets d’investissement de la Commune de Tataouine. Stack cible : Next.js, NestJS, PostgreSQL, Prisma, pnpm et Nginx.

## Démarrage local

Prérequis : Node.js 22, pnpm 10.5.2 et Docker avec Compose.

```powershell
Copy-Item .env.example .env
# Remplacer POSTGRES_PASSWORD, DATABASE_URL et SESSION_SECRET par des valeurs uniques.
pnpm install
docker compose up --build
```

L’interface est disponible sur `http://localhost:3000` et `https://localhost:3443`. Le certificat auto-signé généré au premier lancement sert au développement local ; en production, le remplacer par le certificat de l’organisation. La migration s’exécute avant l’API. Pour préparer des comptes et référentiels de test, choisir un mot de passe d’au moins 12 caractères et le saisir à l’invite PowerShell :

```powershell
$seedSecret = Read-Host "Mot de passe des comptes de test" -AsSecureString
$plainSeedSecret = [System.Net.NetworkCredential]::new("", $seedSecret).Password
docker compose run --rm -e "SEED_PASSWORD=$plainSeedSecret" api pnpm prisma:seed
```

Les identifiants des comptes de test sont `admin`, `technical`, `finance` et `viewer`; ils partagent le mot de passe saisi. Ce seed est une commande explicite, à utiliser uniquement en environnement de test.

## Qualité et développement

```powershell
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
```

Migrations : `pnpm --filter @pm/api prisma:migrate:deploy`. Génération Prisma : `pnpm --filter @pm/api prisma:generate`.

## Réinitialisation locale

Cette opération supprime la base et ses données locales :

```powershell
docker compose down -v
docker compose up --build
```

Ne pas utiliser `down -v` sur un environnement qui contient des données à conserver. Les secrets réels ne doivent jamais être ajoutés au dépôt.

## État de la phase 0

Le socle inclut l’interface de connexion et le tableau de bord protégé, l’API de santé et d’authentification, le schéma Prisma/migration, les packages partagés, Compose et la CI. Les fonctions métier des phases ultérieures ne sont pas incluses.
