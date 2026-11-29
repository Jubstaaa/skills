---
name: standardize-existing-repo
description: Use when moving an existing repository onto stricter shared lint, format or TypeScript presets, or when applying a large autofix. Covers measuring first, safe autofix order and the behavior changes autofixers cause.
---

# Standardize an existing repository

## 1. Measure before changing

Write the new config on a scratch branch and count errors per workspace and rule (`eslint -f json`, `tsc --noEmit`). Large counts are normal; what matters is how many are mechanical.

## 2. Check the safety net

Run the existing tests first and note failures that already exist. If a workspace has no tests, say so; autofix behavior changes there will not be caught.

## 3. Apply in this order

1. Dependencies and config files, then install.
2. `eslint --fix` per workspace, then `prettier --write`, repeated until stable (two passes is typical).
3. Run all tests, with failures reported per task, not stopping at the first.
4. Fix the remaining findings by hand, one workspace at a time. Independent workspaces can be handed to separate agents.

## 4. Known autofix hazards

- **Sorted object keys** change observable order: JSON bodies, query strings built from objects, error messages built from `Object.keys`, drizzle `select` projections read as arrays. A later computed key that must override an earlier one gets moved first, which silently drops the override. Restructure (`query.set(key, value)` after construction) instead of accepting the reorder.
- **Removed comments**: lint rules that forbid comments delete explanations. Keep any needed meaning in names, types or the pull request.
- **Removing `?.` and `??`** is only safe where the type is truly non-nullable. Data from JSON, storage, the DOM, env or a database may violate its type; fix the type instead of deleting the guard.
- **Non-null assertions** replaced by throws change failure mode; mention them in the pull request.
- **`exactOptionalPropertyTypes`** needs `| undefined` on optional props that receive `undefined`; prefer conditional spreads at call sites for third-party props.
- **Deep imports** (`../../x`) are an ESLint error: rewrite to the `@/` alias (apps) or the `imports` field `#...` (published libraries); a move never changes behavior, but run the build, since bundlers resolve the alias separately from `tsc`.
- Deprecated API rewrites (for example query client or server helpers) need a test run, not just a type check.

## 5. Verify and ship

Run format check, lint, typecheck, tests, build, knip, jscpd, depcruise, alint (`uvx alint check -c node_modules/@jubstaa/config/alint.yml`), actionlint, zizmor and hadolint: the same steps as the `quality-gate`. Do not hand-edit `standard.yml`, `release-please.yml` or `rollback.yml`: they sync from `deploy-actions`. A repository that reads credentials from the environment needs a `.env.example`. In the pull request list the behavior-relevant changes and every lint disable with its reason. For a repository that deploys on merge, get explicit approval before merging.
