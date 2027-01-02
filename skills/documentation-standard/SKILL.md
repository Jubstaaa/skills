---
name: documentation-standard
description: Use when creating a Jubstaaa repository, and in every change that alters a command, path, environment variable, behaviour or architectural decision. Defines the documents each repository must have, the AGENTS.md and decision record templates, and how documentation stays in step with the code.
---

# Documentation standard

Agents write most of the code, so an agent also owns the documentation of what it changed. A new repository has every required file in its first pull request; alint (`@jubstaa/config/alint.yml`) fails the gate without them.

## Required files

| File           | Purpose                                                                  | Enforced by                          |
| -------------- | ------------------------------------------------------------------------ | ------------------------------------ |
| `README.md`    | What it is, how to run it, how it ships: the `readme-standard` skill     | alint: title, License section last   |
| `AGENTS.md`    | What an agent needs before its first edit, under 60 lines                | alint: exists, sections, paths       |
| `LICENSE`      | `MIT` for public code; all rights reserved for private and client work   | alint: exists, agrees with `license` |
| `docs/adr/`    | Decisions that are expensive to reverse or look wrong without the reason | alint: name and sections             |
| `.env.example` | Every variable, placeholder values only                                  | alint: when credentials are read     |

A private or client project sets `"license": "UNLICENSED"` in `package.json`. Ask who owns the code before choosing the name in `LICENSE`.

## AGENTS.md

Four sections, in this order: `## Commands` (link to the README, name the gate command), `## Standards` (link to this repository), `## Documentation` (the rule below), `## Do not touch` (generated code, applied migrations, release files, anything that needs the owner's approval). Only `Do not touch` differs much between repositories. Never restate what a linter enforces or what the README says.

## Keeping it true

In the same pull request as the code:

1. Search `README.md`, `AGENTS.md` and `docs/adr` for every command, path, variable, default and behaviour the change touches.
2. Correct what changed and delete what no longer holds. Deleting a stale sentence is better than qualifying it.
3. Run every command you wrote or changed.
4. Fill the "Documentation" section of the pull request: the files updated, or "none" with the reason.

Generate instead of writing where a generator exists (API reference from OpenAPI, changelog from release-please).

## Decision records

`docs/adr/NNNN-short-title.md`, numbered from `0001`. Write one when choosing a datastore, host, framework or auth model, or when departing from the shared standard. Do not write one for a choice the shared standard already makes, and do not add empty records to fill the folder.

```markdown
# Title of the decision

Status: Accepted (2027-01-02)

## Context

What forced a choice, with numbers where there are any.

## Decision

What is done.

## Consequences

What gets easier, what gets harder, and when to revisit it.
```

A record is not rewritten when the decision changes: add a new one and set the old status to `Superseded by NNNN`.
