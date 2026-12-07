# Tests de bout en bout — Playwright

Parcours navigateur réels, y compris le sens de lecture arabe, conformément à
`docs/architecture-technique.md` §18 et à la matrice de tests
`docs/matrice-tests-fonctionnels.md`.

## Prérequis

| Élément | Valeur |
|---|---|
| Node.js | 20 ou supérieur |
| Paquets | `pnpm install` à la racine |
| Navigateur | `pnpm test:e2e:install` (Chromium, ~150 Mo) |
| Application | Pile Docker Compose démarrée, ou toute instance accessible |

Sur un poste Windows sans accès au téléchargement Chromium, on peut réutiliser
Microsoft Edge installé localement :

```sh
npx playwright install msedge   # si le canal Edge n'est pas déjà géré
```

puis forcer le canal dans `playwright.config.ts` (`channel: 'msedge'`). Ce choix
doit être documenté, car il modifie la reproductibilité de la CI (Linux).

## Commandes

| Commande | Effet |
|---|---|
| `pnpm test:e2e` | Exécute tous les projets |
| `pnpm test:e2e:ui` | Mode interactif |
| `pnpm test:e2e:ar` | Projet `chromium-ar` uniquement (arabe, RTL) |
| `pnpm test:e2e:report` | Ouvre le dernier rapport HTML |
| `pnpm test:e2e:codegen` | Générateur de tests |
| `pnpm test:e2e:install` | Installe Chromium |

## Variables d'environnement

| Variable | Obligatoire | Défaut | Rôle |
|---|---|---|---|
| `E2E_BASE_URL` | non | `http://localhost:3000` | URL de l'instance testée via le proxy |
| `CI` | non | — | Active 2 tentatives, 2 workers, rapport JUnit |

**Sans `E2E_BASE_URL`, les tests dépendant de la pile sont sautés.** C'est une
décision explicite, pas un test désactivé en cachette : le rapport Playwright
affiche `skipped` avec le motif, et la phase 0 activera la variable dans la CI.

## Projets Playwright

| Projet | Usage |
|---|---|
| `chromium` | Parcours nominaux en français, référence horaire `Africa/Tunis` |
| `chromium-ar` | Parcours en arabe via le cookie `pm_locale=ar` (UI-I1), pour vérifier `dir="rtl"` (SP-FMT-02) |

## Playwright côté agents OpenCode

Deux serveurs navigateur coexistent, avec des usages distincts :

| Serveur | Nature | Usage |
|---|---|---|
| `browse` (global) | Chrome réel, profil existant | Inspection interactive, session déjà connectée, vérification manuelle |
| `playwright` (projet) | Chromium isolé et sans état | Exploration reproductible, débogage de test, captures et traces |

Le serveur MCP `playwright` est déclaré dans `opencode.json` (version épinglée,
`--isolated`, `--headless`) et expose ses outils sous `tools.playwright.*` en
Code Mode. `playwright_browser_run_code_unsafe` est refusé par permission :
il exécute du JavaScript arbitraire dans le processus Playwright.

Les captures et traces automatiques sont écrites dans `.playwright-mcp/`,
ignoré par git.

## CI

`.github/workflows/e2e.yml` s'exécute uniquement à la demande
(`workflow_dispatch`) tant que `compose.yaml` n'existe pas. Il installe
Chromium, démarre la pile si elle est présente, exécute les tests et publie le
rapport en artefact.

## Conventions

- Un fichier de test par domaine fonctionnel, nommé `TC-<domaine>-<n°>` dans le
  titre pour rester traçable vers la matrice.
- Aucun `test.skip` permanent : tout saut doit porter un motif et une référence
  de décision.
- Ne jamais committer de secret ni d'état d'authentification (`e2e/.auth/`).
