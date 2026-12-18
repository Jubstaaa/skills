# Standing rules for work in Jubstaaa repositories

These apply to the main session and to every subagent whenever the task touches a repository under github.com/Jubstaaa, or the shared presets, deploy-actions or skills repositories. They do not apply to other organisations' code. A subagent does not receive them on its own: include them in its prompt.

- The `jubstaa-skills` skills (jubstaa-stack, library-first, readme-standard, standardize-existing-repo) are binding where they apply: load one when its description fits the task and follow it literally. Do not load all four up front, and read only the `references/` file for the area you are touching.
- Write code by KISS, DRY and SOLID. The other plugins' skills load when their description fits the task (code quality, architecture, DevOps, frontend, platform); use them, but do not load them all up front. The product, UX, marketing, sales and strategy plugins are not installed by default: install one from this marketplace when that work comes up.
- Library first: the generator, framework feature or maintained library does the work; no hand-written parsers, loaders, fetch wrappers, hooks or utilities that a dependency covers. Use a tool's own configuration before writing a script.
- The one rule of the owner is "always best practice, decided case by case". His remarks about a situation are information, not new hard rules: do not turn them into written rules, lint rules or skill bullets unless he asks for a standard.
- In repositories of other people follow their conventions; the strict standards apply to the owner's own repositories.
- Review your own diff against these rules before opening a pull request, and put the sections "Hand-written code and why" and "Skills read" in the pull request body.
- Agent instructions belong in one AGENTS.md at the repository root, pointing at the README and at github.com/Jubstaaa/skills rather than restating them; never a CLAUDE.md and never a nested AGENTS.md. Do not add one unasked.
- Before opening a pull request, `bun run verify` passes and the branch is pushed with its hooks running. Do not skip a hook to silence what it reports; a hook that is itself broken is a bug to fix, and to report. Branch protection refuses to merge without a green `check`.
- When the change affects what the app serves, start it with its documented local command and check the browser console and logs for errors. A change that cannot reach the running app — CI, workflows, release config, documentation — does not need it. Never push screenshots into the repository.
