import {describe, expect, it} from 'vitest'
import {groupNovelSections} from '../../app/utils/novel'

function chapter(day: number, series?: string) {
    return {
        path: `/en/novels/${day}`,
        title: `Chapter ${day}`,
        date: `2026-12-${day}`,
        status: 'wip',
        series,
    }
}

describe('groupNovelSections', () => {
    it(
        'keeps the latest series out of the three writing slots and preserves the remaining chapters',
        () => {
            const latest = chapter(20, 'a')
            const earlier = chapter(19, 'a')
            const current = chapter(18, 'b')
            const previous = chapter(17, 'b')
            const standalone = chapter(16)
            const another = chapter(15)
            const overflow = chapter(14, 'c')

            expect(groupNovelSections([
                latest,
                earlier,
                current,
                previous,
                standalone,
                another,
                overflow
            ])).toEqual({
                latest,
                writing: [current, standalone, another],
                recent: [earlier, previous, overflow],
            })
        }
    )

    it(
        'takes the newest visible work regardless of status and only promotes active writing',
        () => {
            const latest = {...chapter(18), status: 'complete'}
            const paused = {...chapter(17), status: 'paused', subtype: 'serial'}
            const writing = {...chapter(16), featured: true}

            expect(groupNovelSections([latest, paused, writing])).toEqual({
                latest,
                writing: [writing],
                recent: [paused],
            })
        }
    )
})
