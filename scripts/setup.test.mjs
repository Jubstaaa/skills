import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { sourceDrift } from './setup.mjs'

const manifest = JSON.parse(
    readFileSync(
        new URL('../.claude-plugin/marketplace.json', import.meta.url),
        'utf8'
    )
)

describe('sourceDrift', () => {
    it('finds a source for every marketplace that dependencies come from', () => {
        expect(
            sourceDrift(manifest.allowCrossMarketplaceDependenciesOn)
        ).toEqual({ missing: [], unused: [] })
    })

    it('reports an allowed marketplace without a source', () => {
        expect(sourceDrift(['claude-plugins-official', 'new-one'], {})).toEqual(
            { missing: ['new-one'], unused: [] }
        )
    })

    it('reports a source that no dependency uses', () => {
        expect(sourceDrift([], { old: 'owner/old' })).toEqual({
            missing: [],
            unused: ['old'],
        })
    })
})
