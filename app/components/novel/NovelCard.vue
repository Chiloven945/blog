<script lang="ts" setup>
    import type { NovelCardItem } from "#shared/types/novel";

    const props = defineProps<{
        novel: NovelCardItem;
        index?: number;
    }>();

    const { t, locale } = useI18n();

    const subtype = computed(() => resolveNovelSubtype(props.novel.subtype));
    const status = computed(() =>
        props.novel.status ? resolveNovelStatus(props.novel.status) : null,
    );
    const formatted = computed(() => formatPostDate(props.novel.date, locale.value));
</script>

<template>
    <article
        v-reveal
        :class="{ 'border-b border-default': index === undefined }"
        class="reveal"
    >
        <NsfwRevealGuard
            :id="nsfwIdentity(novel)"
            :nsfw="novel.nsfw"
            mode="card"
        >
            <NuxtLink
                :class="{ edition: index !== undefined }"
                :to="novel.path"
                class="book focus-ring"
            >
                <div class="spine">
                    <p class="poster-kicker">
                        <span
                            v-if="index !== undefined"
                            aria-hidden="true"
                            class="me-3"
                        >
                            {{ String(index + 1).padStart(2, "0") }}
                        </span>
                        <NsfwBadge
                            v-if="novel.nsfw"
                            class="me-2 align-middle"
                        />
                        <span v-if="subtype">{{ t(subtype.labelKey) }}</span>
                        <span
                            v-if="subtype && status"
                            aria-hidden="true"
                        >
                            ·
                        </span>
                        <span v-if="status">{{ t(status.labelKey) }}</span>
                    </p>

                    <h3>{{ novel.title }}</h3>
                </div>

                <div class="excerpt">
                    <p
                        v-if="novel.description"
                        class="font-reading-serif text-base/7"
                    >
                        {{ novel.description }}
                    </p>
                    <div
                        class="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-toned"
                    >
                        <time :datetime="novel.date">{{ formatted }}</time>
                        <span v-if="novel.series">{{ novel.series }}</span>
                    </div>
                </div>
            </NuxtLink>
        </NsfwRevealGuard>
    </article>
</template>

<style scoped>
    article {
        --reveal-x: -1.5rem;
        --reveal-y: 0;
        --cloth: var(--poster-sky);
        --print: var(--poster-ink);
        --width: 48%;
        container-type: inline-size;
    }

    article:nth-child(4n + 2) {
        --cloth: var(--poster-blue);
        --print: var(--poster-white);
        --width: 41%;
    }

    article:nth-child(4n + 3) {
        --cloth: var(--poster-yellow);
        --print: var(--poster-dark);
        --width: 52%;
    }

    article:nth-child(4n) {
        --cloth: var(--poster-navy);
        --print: var(--poster-white);
        --width: 44%;
    }

    .book {
        display: grid;
        color: var(--poster-ink);
        text-decoration: none;
        overflow-wrap: anywhere;
    }

    .book:not(.edition) {
        gap: 1rem;
        padding-block: 1.75rem;
    }

    h3 {
        margin-top: 0.65rem;
        font: 600 clamp(1.375rem, 2.4cqw, 1.875rem)/1.35 var(--font-display-serif);
        color: inherit;
        letter-spacing: -0.03em;
    }

    .edition {
        grid-template-columns: var(--width) 1fr;
        gap: 5%;
    }

    .edition .spine {
        display: grid;
        align-content: center;
        position: relative;
        padding: 2.75cqw 4.5cqw;
        background: var(--cloth);
        color: var(--print);
        transition: transform var(--duration-art-fast) var(--ease-spring);
    }

    .edition .spine::before {
        content: "";
        position: absolute;
        inset: 0 auto 0 1.25cqw;
        width: 1px;
        background: currentColor;
        opacity: 0.35;
    }

    .edition .excerpt {
        align-self: center;
        padding-block: 1.5rem;
    }

    .edition:is(:hover, :focus-visible) .spine {
        transform: translateX(2cqw);
    }

    .book:not(.edition):is(:hover, :focus-visible) h3 {
        text-decoration: underline;
    }

    @container (max-width: 42rem) {
        .edition {
            grid-template-columns: 1fr;
            gap: 0;
        }

        .edition .spine {
            margin-right: 3cqw;
            padding: 1.25rem min(1.5rem, 8cqw);
        }

        .edition .spine::before {
            left: 0.5rem;
        }

        .edition .excerpt {
            padding-block: 1rem 2rem;
        }
    }
</style>
