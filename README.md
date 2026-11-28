# skills

Claude Code skills used across Jubstaaa projects: library-first development, the shared tooling stack, moving existing repositories to stricter presets, and a single README standard.

## Getting started

Install as a plugin:

```sh
/plugin marketplace add Jubstaaa/skills
/plugin install jubstaa-skills@jubstaa-skills
```

Or copy a folder from `skills/` into `~/.claude/skills/`.

| Skill                       | Use it for                                                               |
| --------------------------- | ------------------------------------------------------------------------ |
| `library-first`             | Searching for an existing library, action or service before writing code |
| `jubstaa-stack`             | Which shared presets and workflows to use in a new or existing project   |
| `standardize-existing-repo` | Measuring and applying strict lint and TypeScript presets safely         |
| `readme-standard`           | Section set, order and language of every README                          |

## New machine

Installing `jubstaa-skills` also installs the plugins used day to day (`agent-skills`, `code-craftsmanship`, `systems-architecture`, `cloudflare`, `context7`, `security-guidance`, `typescript-lsp`, `taste-skill`) and Cloudflare's `security-audit` skill, because they are declared as its dependencies and this marketplace allows depending on their marketplaces. Nothing is copied: each plugin keeps coming from its own repository, so updates arrive through a marketplace refresh.

If a dependency does not install because its marketplace is unknown on the machine, merge `settings.json` into `~/.claude/settings.json` first: it lists every marketplace and enabled plugin.

Two skills in `~/.claude/skills` (`reuse-before-build`, `security-audit`) are not from a marketplace this setup knows about, so they are not listed. Install them again from wherever they came from.

## License

MIT, see [LICENSE](LICENSE).
