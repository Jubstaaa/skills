import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const event = process.argv[2]
const rules = readFileSync(join(import.meta.dirname, '..', 'rules.md'), 'utf8')

process.stdout.write(
    JSON.stringify({
        hookSpecificOutput: { additionalContext: rules, hookEventName: event },
    })
)
