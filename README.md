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

Installing `jubstaa-skills` also installs the plugins used day to day (`agent-skills`, `code-craftsmanship`, `systems-architecture`, `cloudflare`, `context7`, `security-guidance`, `typescript-lsp`, `taste-skill`), and Cloudflare's `security-audit` skill, because they are declared as its dependencies and this marketplace allows depending on their marketplaces. Nothing is copied: each plugin keeps coming from its own repository, so updates arrive through a marketplace refresh.

The plugin also carries the owner's standing rules (`rules.md`): a `SessionStart` and a `SubagentStart` hook add them to the main session and to every subagent, so the two commands above are all a new machine needs and no `CLAUDE.md` has to exist anywhere.

The plugin also starts the GitHub and DigitalOcean MCP servers (`.mcp.json`); Cloudflare's comes with the `cloudflare` dependency. Their tokens are read from the environment, never stored in a file: export `GITHUB_MCP_TOKEN` (a fine-grained GitHub token) and `DIGITALOCEAN_API_TOKEN` in the shell profile, and remove any copies of these servers from `~/.claude.json` so they are not loaded twice.

If a dependency does not install because its marketplace is unknown on the machine, merge `settings.json` into `~/.claude/settings.json` first: it lists every marketplace and enabled plugin.

`security-audit` comes from Cloudflare's `security-audit-skill` repository and is referenced by this marketplace, not copied.

## License

MIT, see [LICENSE](LICENSE).
