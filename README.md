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

`settings.json` in this repository lists the marketplaces and plugins used day to day, this plugin included. Merge its two keys into `~/.claude/settings.json` on a new machine and Claude Code offers to install each marketplace and plugin on the next start. Nothing is copied: every plugin keeps coming from its own repository, so a marketplace refresh brings its updates, and new versions of this plugin arrive the same way.

Two skills in `~/.claude/skills` (`reuse-before-build`, `security-audit`) are not from a marketplace this setup knows about, so they are not listed. Install them again from wherever they came from.

## License

MIT, see [LICENSE](LICENSE).
