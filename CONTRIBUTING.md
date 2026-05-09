# Contributing to HelioMind AI

## Branching model

We use a simplified **Trunk-Based Development** flow:

```
main          ← protected, deployable, all PRs land here
└── feat/*    ← new features (e.g. feat/rooftop-yolo-pipeline)
└── fix/*     ← bug fixes  (e.g. fix/bill-ocr-timeout)
└── chore/*   ← tooling / refactor (e.g. chore/upgrade-next-15)
└── docs/*    ← docs-only changes
```

- `main` is **always deployable**. CI must be green.
- Feature branches are **short-lived** (≤ 3 days). Long-lived branches drift.
- **Never push directly to `main`.** Always open a PR.

## Commit convention — Conventional Commits

```
<type>(<scope>): <subject>

<body>
```

| Type | Use for |
|---|---|
| `feat` | new user-facing capability |
| `fix` | bug fix |
| `chore` | tooling, deps, build |
| `refactor` | internal restructure, no behaviour change |
| `docs` | documentation only |
| `test` | tests only |
| `perf` | performance-only change |

**Examples:**
```
feat(rooftop): add YOLOv8 segmentation pipeline
fix(ocr): handle low-contrast bill scans
chore(deps): bump next to 15.1.6
```

## Pull request workflow

1. Branch off `main`: `git checkout -b feat/<scope>`
2. Commit early, commit often.
3. Run local checks: `pnpm lint && pnpm typecheck` (frontend) / `ruff check . && pytest` (backend).
4. Push and open a PR. Fill out the PR template.
5. Request review. Squash-merge after approval + green CI.
6. Delete the branch.

## Code style

- **Frontend** — ESLint + Prettier, strict TypeScript.
- **Backend** — Ruff (lint + format), MyPy strict, Pydantic v2.
- Follow the layered architecture in [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md). Keep routes thin, services pure, ML isolated.
