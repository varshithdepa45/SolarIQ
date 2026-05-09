# Git Workflow

> Trunk-based development with short-lived branches. `main` is always green and deployable.

---

## 1. Initial push (first time only)

```bash
cd /path/to/SolarIQ
git init
git branch -M main
git add .
git commit -m "chore: initial scaffold"
git remote add origin https://github.com/varshithdepa45/SolarIQ.git
git push -u origin main
```

> If the GitHub repo already has a `main` branch with files (e.g. an auto-generated README), pull first:
> ```bash
> git pull origin main --allow-unrelated-histories
> ```

---

## 2. Day-to-day branching

Branch off `main` with a typed prefix:

| Prefix    | Use for                              | Example                        |
|-----------|--------------------------------------|--------------------------------|
| `feat/`   | new user-facing capability           | `feat/rooftop-yolo-pipeline`   |
| `fix/`    | bug fix                              | `fix/bill-ocr-timeout`         |
| `chore/`  | tooling, deps, refactor              | `chore/upgrade-next-15`        |
| `docs/`   | docs only                            | `docs/setup-clerk`             |
| `test/`   | tests only                           | `test/scoring-service`         |

```bash
git checkout main
git pull --rebase
git checkout -b feat/rooftop-yolo-pipeline
```

Keep branches **≤ 3 days old**. Long-lived branches drift and merge-conflict.

---

## 3. Commit convention — Conventional Commits

```
<type>(<scope>): <subject>

<body>
```

```
feat(rooftop): add YOLOv8 segmentation pipeline
fix(ocr): handle low-contrast bill scans
chore(deps): bump next to 15.1.6
docs(setup): clarify Clerk JWKS configuration
```

Why: enables auto-changelogs, release-please, and clear PR titles.

---

## 4. Pull request lifecycle

1. Push your branch: `git push -u origin feat/<scope>`
2. Open a PR against `main`. Fill out the PR template.
3. CI runs (frontend + backend workflows). All checks must pass.
4. Request review from at least one collaborator (or self-review for solo work).
5. Squash-merge after approval.
6. Delete the remote branch.

```bash
# After merge
git checkout main
git pull --rebase
git branch -d feat/<scope>          # local cleanup
```

---

## 5. Branch protection (recommended on GitHub)

Settings → Branches → add rule for `main`:

- ✅ Require a pull request before merging
- ✅ Require status checks: `Frontend CI`, `Backend CI`
- ✅ Require branches to be up to date before merging
- ✅ Restrict who can push to matching branches
- ❌ Disallow force-push to `main`

---

## 6. Releases

Tag `main` after meaningful merges:
```bash
git tag -a v0.1.0 -m "MVP scaffold"
git push origin v0.1.0
```
Vercel + Railway both auto-deploy on `main`; tags are for human-readable history.

---

## 7. Hot-fix flow

1. Branch off `main`: `git checkout -b fix/<scope>`
2. Fix, commit, push, PR.
3. Squash-merge.
4. Tag if it's a production patch: `v0.1.1`.

Never push directly to `main`. Even hot-fixes go through a PR — CI is the safety net.
