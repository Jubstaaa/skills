---
name: library-first
description: Use before writing any new tool, script, config, workflow or helper, including tooling for the repository itself. Forces a search for an existing library, action, service or standard before custom code is written.
---

# Library first

Custom code is a liability: it needs tests, maintenance and review, and it is usually less correct than a maintained library. Search before you build, every time, including for linters, CI checks, scripts and workflows.

## Procedure

1. State the need in one sentence, without naming a solution.
2. Search, in this order: the standard library and platform, the framework's own features, the existing dependencies of the repository, then registries and GitHub (npm, crates.io, PyPI, Marketplace actions). Look at maintenance (last release, open issues, archived status), license, size and how many people use it.
3. Decide and write the decision down in the pull request, not in code comments:
    - Use it as is.
    - Use it and wrap the small gap with configuration or a thin adapter.
    - Write it, with one sentence on why no option fits.
4. When you replace custom code with a library, delete the custom code in the same change.

## Red flags

- A new file that re-implements parsing, validation, retries, date handling, argument parsing, sorting, deep clone, debounce, URL building or markdown handling.
- A script that checks repository structure, file contents or formatting by hand.
- A workflow step that shells out to a hand-written script for something a maintained action does.
- A dependency that is archived, single-maintainer and unreleased for a year.

## Prefer enforcement over memory

When a rule can be checked by a tool, add it to the shared lint or policy config instead of relying on people or agents to remember it.
