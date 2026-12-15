# Repository settings

`protect-main` (https://github.com/Jubstaaa/protect-main) enforces them on every repository (daily and on demand); never set them by hand:

- Wiki, projects and discussions off; squash merges only, head branch deleted after merge; auto-merge and Update branch on.
- Dependabot alerts, secret scanning and push protection on.
- Actions: workflow token `read`, SHA pinning required, workflows cannot approve pull requests.
- Branch ruleset requiring exactly `check` and `title / title`. A repository without a job named `check` is reported, so add the aggregator first.
- Metadata: a description, a homepage, at least three topics.

The tool cannot judge wording: the description is one English sentence in sentence case, ending with a period, about 60 to 120 characters, saying what the project is and does (the stack belongs in the topics).
