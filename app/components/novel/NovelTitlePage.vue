<script lang="ts" setup>
    import type { NovelDocument } from "#shared/types/novel";
    import TaxonomyLink from "~/components/taxonomy/TaxonomyLink.vue";

    const props = defineProps<{
        novel: NovelDocument;
        readingTime: number;
    }>();

    const { t, locale } = useI18n();

    const subtype = computed(() => resolveNovelSubtype(props.novel.subtype));
    const status = computed(() =>
        props.novel.status ? resolveNovelStatus(props.novel.status) : null,
    );
    const published = computed(() => formatPostDate(props.novel.date, locale.value));
</script>

<template>
    <header class="novel-title-page">
        <figure class="binding">
            <img
                v-if="novel.cover && novel.nsfw"
                :alt="novel.coverAlt || novel.title"
                :src="novel.cover"
                class="w-full"
                loading="lazy"
            />
            <NuxtImg
                v-else-if="novel.cover"
                :alt="novel.coverAlt || novel.title"
                :src="novel.cover"
                class="w-full"
                format="webp"
                height="600"
                loading="lazy"
                width="400"
            />
            <span
                v-else
                aria-hidden="true"
                class="font-display-serif"
                >Fiction</span
            >
        </figure>

        <p class="section-label">
            <NsfwBadge
                v-if="novel.nsfw"
                class="me-2"
            />
            <span>{{ t("novels.kind") }}</span>
            <span v-if="subtype"> / {{ t(subtype.labelKey) }}</span>
        </p>

        <h1 class="font-display-serif">
            {{ novel.title }}
        </h1>

        <p
            v-if="novel.description"
            class="max-w-xl font-reading-serif text-lg/relaxed text-toned"
        >
            {{ novel.description }}
        </p>

        <div
            class="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-wider text-muted uppercase"
        >
            <time :datetime="novel.date">{{ published }}</time>

            <template v-if="status">
                <span aria-hidden="true">·</span>
                <span :class="isNovelInProgress(novel.status) ? 'text-primary' : ''">
                    {{ t(status.labelKey) }}
                </span>
            </template>

            <span aria-hidden="true">·</span>
            <span>{{ t("post.readingTime", { minutes: readingTime }) }}</span>
        </div>

        <p
            v-if="novel.series"
            class="font-mono text-xs tracking-wider text-muted uppercase"
        >
            {{ novel.series }}
            <template v-if="novel.seriesOrder">
                · {{ t("series.part", { n: String(novel.seriesOrder).padStart(2, "0") }) }}
            </template>
        </p>

        <div
            v-if="novel.tags?.length"
            class="flex flex-wrap items-center gap-x-3 gap-y-1"
        >
            <TaxonomyLink
                v-for="tag in novel.tags"
                :key="tag"
                :tag="tag"
            />
        </div>
    </header>
</template>

<style scoped>
    .novel-title-page {
        display: grid;
        grid-template-columns: 22% minmax(0, 1fr);
        align-items: center;
        gap: 1.25rem 8%;
        padding-block: 2rem 5rem;
        overflow-wrap: anywhere;
    }

    .novel-title-page > :not(.binding) {
        grid-column: 2;
    }

    .binding {
        grid-area: 1 / 1 / span 4;
        position: relative;
        align-self: stretch;
        display: grid;
        place-items: center;
        min-height: 18rem;
        background: var(--poster-blue);
        color: var(--poster-white);
        isolation: isolate;
    }

    .binding::before,
    .binding::after {
        content: "";
        position: absolute;
        z-index: -1;
    }

    .binding::before {
        inset: 15% 84% 22% -50vw;
        background: var(--poster-sky);
        transform-origin: left;
        animation: spine-band var(--duration-art-fast) var(--ease-out);
    }

    .binding::after {
        inset: -2rem -12% 74% 72%;
        background: var(--poster-yellow);
        --reveal-y: -2.25rem;
        animation: slide-in var(--duration-art) var(--ease-spring);
    }

    .binding span {
        writing-mode: vertical-rl;
        font-size: clamp(2.5rem, 5vw, 4rem);
        letter-spacing: -0.05em;
        line-height: 1;
    }

    .novel-title-page .section-label {
        position: relative;
        width: fit-content;
        max-width: 100%;
        padding-block: 0.875rem;
    }

    .novel-title-page .section-label::after {
        content: "";
        position: absolute;
        inset: 30% -100vw 30% calc(100% + 2rem);
        background: var(--poster-navy);
    }

    h1 {
        font-size: clamp(2.35rem, 5vw, 3.9rem);
        font-weight: 550;
        line-height: 1.2;
        letter-spacing: -0.035em;
        --reveal-y: 0.75rem;
        animation: slide-in var(--duration-art) var(--ease-out);
    }

    @keyframes spine-band {
        from {
            transform: scaleX(0.58);
        }
    }

    @media (max-width: 639px) {
        .novel-title-page {
            grid-template-columns: 1fr;
            padding-block: 0 3rem;
            gap: 1rem;
        }

        .novel-title-page > :not(.binding) {
            grid-column: 1;
        }

        .binding {
            grid-area: auto;
            min-height: 0;
            width: 50%;
            margin-left: 7%;
        }

        .binding span {
            writing-mode: horizontal-tb;
            padding: 1rem 0;
            font-size: clamp(1.875rem, 8vw, 2.5rem);
        }

        .binding::after {
            inset: -1.25rem -8% 55% 88%;
        }

        .binding::before {
            right: 92%;
        }

        .section-label {
            flex-wrap: wrap;
        }

        h1 {
            font-size: clamp(2rem, 8vw, 3rem);
        }
    }
</style>
