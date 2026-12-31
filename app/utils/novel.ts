import { type NovelSubtype, novelSubtypes } from "#shared/config/novel-subtypes";
import { type NovelStatus, novelStatuses } from "#shared/config/statuses";
import type { NovelCardItem } from "#shared/types/novel";

/** Resolve a novel subtype key to its config, or null when unknown. */
export function resolveNovelSubtype(subtype?: string) {
    if (!subtype) {
        return null;
    }

    return novelSubtypes[subtype as NovelSubtype] ?? null;
}

/** Resolve a novel status key to its config, defaulting to `complete`. */
export function resolveNovelStatus(status?: string) {
    return novelStatuses[(status ?? "complete") as NovelStatus] ?? novelStatuses.complete;
}

/** A novel is "in progress" when it is actively being written. */
export function isNovelInProgress(status?: string): boolean {
    return status === "wip";
}

export function groupNovelSections(newestFirst: readonly NovelCardItem[]) {
    const [latest, ...others] = newestFirst;
    const writing: NovelCardItem[] = [];
    const recent: NovelCardItem[] = [];
    const series = new Set<string>();

    if (latest?.series) {
        series.add(latest.series.trim());
    }

    for (const novel of others) {
        const key = novel.series?.trim();
        if (writing.length < 3 && isNovelInProgress(novel.status) && (!key || !series.has(key))) {
            writing.push(novel);
            if (key) series.add(key);
        } else {
            recent.push(novel);
        }
    }

    return { latest, writing, recent };
}
