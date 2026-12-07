# skills

Claude Code skills used across Jubstaaa projects: library-first development, the shared tooling stack, moving existing repositories to stricter presets, and a single README standard.

## Architecture

```mermaid
flowchart LR
    market[Marketplace .claude-plugin] --> plugin[jubstaa-skills plugin]
    plugin --> skills[skills/]
    plugin --> hooks[SessionStart and SubagentStart hooks]
    hooks -->|scripts/context.mjs| rules[rules.md into every session]
    plugin --> mcp[GitHub and DigitalOcean MCP servers]
    plugin --> deps[Dependency plugins from their own marketplaces]
```

One plugin carries the skills, the owner's standing rules and the MCP servers, and declares the day-to-day plugins as dependencies instead of copying them, so each keeps updating from its own repository. The hooks add `rules.md` to the main session and every subagent, so no `CLAUDE.md` has to exist anywhere.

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

### New machine

Installing `jubstaa-skills` also installs the plugins used day to day (`agent-skills`, `code-craftsmanship`, `systems-architecture`, `cloudflare`, `context7`, `security-guidance`, `typescript-lsp`, `taste-skill`), and Cloudflare's `security-audit` skill, because they are declared as its dependencies and this marketplace allows depending on their marketplaces. Nothing is copied: each plugin keeps coming from its own repository, so updates arrive through a marketplace refresh.

The plugin also starts the GitHub and DigitalOcean MCP servers (`.mcp.json`); Cloudflare's comes with the `cloudflare` dependency. Their tokens are read from the environment, never stored in a file: export `GITHUB_MCP_TOKEN` (a fine-grained GitHub token) and `DIGITALOCEAN_API_TOKEN` in the shell profile, and remove any copies of these servers from `~/.claude.json` so they are not loaded twice.

If a dependency does not install because its marketplace is unknown on the machine, merge `settings.json` into `~/.claude/settings.json` first: it lists every marketplace and enabled plugin.

`security-audit` comes from Cloudflare's `security-audit-skill` repository and is referenced by this marketplace, not copied.

## Development

```sh
bun install
bun run format:check
```

## License

[MIT](LICENSE)
