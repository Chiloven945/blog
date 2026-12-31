<script lang="ts" setup>
    import type { NovelCardItem } from "#shared/types/novel";
    import { resolveNovelStatus, resolveNovelSubtype } from "~/utils/novel";

    const props = defineProps<{
        novels: NovelCardItem[];
    }>();

    const { t, locale } = useI18n();
    const localePath = useLocalePath();

    const { effectiveBlur, isRevealed } = useNsfwPreferences();
    const selected = ref("");
    const current = computed(
        () => props.novels.find((novel) => novel.path === selected.value) ?? props.novels[0],
    );

    function subtypeLabel(item: NovelCardItem): string {
        const subtype = resolveNovelSubtype(item.subtype);
        return subtype ? t(subtype.labelKey) : t("novels.kind");
    }
</script>

<template>
    <section
        id="fiction"
        class="home-section fiction"
    >
        <header
            v-reveal
            class="reveal"
        >
            <NuxtLink
                :to="localePath('/novels')"
                class="fiction-index"
            >
                <span class="poster-kicker">04&emsp;{{ t("home.fiction") }}</span>
                <h2 class="font-display-serif">Fiction</h2>
                <span class="poster-kicker inline-flex items-center gap-2">
                    {{ t("novels.all") }}
                    <AppLinkArrow
                        class="size-4"
                        horizontal
                    />
                </span>
            </NuxtLink>
            <div
                v-if="novels.length"
                class="previews"
            >
                <div
                    v-for="novel in novels"
                    :key="novel.path"
                    :class="{ invisible: current?.path !== novel.path }"
                    class="preview"
                >
                    <NsfwBadge
                        v-if="novel.nsfw && effectiveBlur && !isRevealed(nsfwIdentity(novel))"
                    />
                    <template v-else>
                        <p class="meta">
                            <NsfwBadge v-if="novel.nsfw" />
                            <span
                                >{{ subtypeLabel(novel) }} ·
                                {{ t(resolveNovelStatus(novel.status).labelKey) }}</span
                            >
                            <time :datetime="novel.date"
                                >{{ formatPostDate(novel.date, locale) }}
                            </time>
                            <span v-if="novel.series">{{ novel.series }}</span>
                        </p>
                        <p class="font-display-serif">{{ novel.title }}</p>
                        <p
                            v-if="novel.description"
                            class="line-clamp-2 font-display-serif text-sm opacity-80"
                        >
                            {{ novel.description }}
                        </p>
                    </template>
                </div>
            </div>
            <p v-else>{{ t("novels.empty") }}</p>
        </header>

        <ol
            v-if="novels.length"
            class="shelf"
        >
            <li
                v-for="(novel, index) in novels"
                :key="novel.path"
                v-reveal="index * 80"
                :class="{ 'is-active': current?.path === novel.path }"
                class="book reveal"
                @focusin="selected = novel.path"
                @mouseenter="selected = novel.path"
            >
                <NsfwRevealGuard
                    :id="nsfwIdentity(novel)"
                    :nsfw="novel.nsfw"
                >
                    <NuxtLink
                        :to="novel.path"
                        class="spine"
                    >
                        <span
                            aria-hidden="true"
                            class="poster-kicker"
                            >{{ String(index + 1).padStart(2, "0") }}</span
                        >
                        <NsfwBadge v-if="novel.nsfw" />
                        <h3 class="font-display-serif">{{ novel.title }}</h3>
                    </NuxtLink>
                </NsfwRevealGuard>
            </li>
        </ol>
    </section>
</template>

<style scoped>
    .fiction {
        display: grid;
        grid-template-columns: 34.375cqw 1fr;
        gap: 3.125cqw;
        padding-inline: 12.5cqw 6.25cqw;
        color: var(--poster-white);
    }

    .fiction::before,
    .fiction::after {
        content: "";
        position: absolute;
        z-index: -1;
    }

    .fiction::before {
        inset: 6.25cqw -50vw 0;
        background: var(--poster-navy);
    }

    .fiction::after {
        inset: auto auto 0 -50vw;
        width: calc(50vw + 18.75cqw);
        height: 6.25cqw;
        background: var(--poster-blue);
    }

    header {
        --reveal-x: -3cqw;
        --reveal-y: 0;
        align-self: center;
        margin-block: 9.375cqw 7.5cqw;
    }

    .fiction-index {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 1cqw;
        color: inherit;
        text-decoration: none;
        margin-bottom: 2cqw;
    }

    h2 {
        grid-area: 2 / 1 / 3 / -1;
        font-size: 7.5cqw;
        color: inherit;
        font-weight: 480;
        letter-spacing: -0.048em;
    }

    .fiction-index:hover .poster-kicker:last-child {
        text-decoration: underline;
    }

    .previews {
        display: grid;
    }

    .preview {
        grid-area: 1 / 1;
        display: grid;
        align-content: start;
        justify-items: start;
        gap: 0.5rem;
        font-size: clamp(1rem, 1.55cqw, 1.5rem);
        line-height: 1.5;
        overflow-wrap: anywhere;
    }

    .meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem 1rem;
        font-size: clamp(0.75rem, 1cqw, 0.9375rem);
    }

    .shelf {
        overflow: clip;
        display: flex;
        min-width: 0;
        min-height: max(37.5cqw, 24rem);
    }

    .book {
        --reveal-y: 24%;
        flex: 1;
        min-width: 0;
        margin-block-start: 6.25cqw;
        background: var(--poster-blue);
        color: var(--poster-white);
        transition:
            margin-block-start 0.4s var(--ease-out),
            flex-grow 0.4s var(--ease-out),
            background-color var(--duration-slow),
            color var(--duration-slow);
    }

    .book:nth-child(2) {
        margin-block-start: 9.375cqw;
        background: var(--poster-sky);
        color: var(--poster-ink);
    }

    .book:nth-child(3) {
        background: var(--poster-dark);
    }

    .book.is-active {
        flex-grow: 1.4;
        margin-block-start: 0;
        color: var(--poster-dark);
        background: var(--poster-yellow);
    }

    .book :deep(.nsfw-guard),
    .book :deep(.nsfw-guard__content) {
        height: 100%;
    }

    .book :deep(.nsfw-guard__reveal) {
        flex-wrap: wrap;
        padding-inline: 0.25rem;
    }

    .spine {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.5cqw;
        height: 100%;
        padding: 2.5cqw 1.875cqw;
        color: inherit;
        text-decoration: none;
    }

    .spine::before {
        content: "";
        position: absolute;
        inset: 0 auto 0 1.25cqw;
        width: 1px;
        background: currentColor;
        opacity: 0.3;
    }

    .spine::after {
        content: "";
        width: 32%;
        height: max(3px, 0.5cqw);
        background: currentColor;
        margin-top: auto;
        flex-shrink: 0;
    }

    .spine:focus-visible {
        outline-color: currentColor;
        outline-offset: -4px;
    }

    h3 {
        writing-mode: vertical-rl;
        color: inherit;
        font-weight: 550;
        font-size: clamp(0.9375rem, 1.75cqw, 1.75rem);
        letter-spacing: 0.035em;
        line-height: 1.4;
        min-inline-size: 0;
        max-block-size: 100%;
        text-wrap: wrap;
        overflow-wrap: anywhere;
        overflow: hidden;
    }

    @media (max-width: 767px) {
        .fiction {
            grid-template-columns: minmax(0, 1fr);
            padding-inline: 6.25cqw;
            gap: 4.6875cqw;
        }

        .fiction::before {
            top: 0;
        }

        .fiction::after {
            top: 0;
            width: calc(50vw + 25cqw);
        }

        header {
            margin: 10cqw 0 0;
            display: grid;
            grid-template-columns: 43.75cqw 1fr;
            gap: 3.125cqw;
            align-items: center;
        }

        .fiction-index {
            margin: 0;
            grid-template-columns: 1fr;
        }

        .fiction-index .poster-kicker:last-child {
            grid-row: 3;
        }

        .preview {
            align-content: center;
        }

        h2 {
            font-size: 11.75cqw;
        }

        .shelf {
            min-height: max(56.25cqw, 19rem);
            margin-inline-start: 6.25cqw;
        }

        .spine {
            padding: 4cqw 2.5cqw;
            gap: 3cqw;
        }

        h3 {
            font-size: clamp(0.875rem, 2.875cqw, 1.2rem);
            line-height: 1.3;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        .preview:not(.invisible) {
            --reveal-x: 0;
            --reveal-y: 0.65em;
            animation: poster-enter 0.32s var(--ease-out);
        }
    }
</style>
