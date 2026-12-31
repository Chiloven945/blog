<script lang="ts" setup>
    import type { ArticleCardItem } from "#shared/types/article";

    const props = defineProps<{
        article: ArticleCardItem;
        index: number;
    }>();

    const { t, locale } = useI18n();

    const number = computed(() => String(props.index + 1).padStart(2, "0"));
    const subtype = computed(() => resolveArticleSubtype(props.article.subtype));
    const subtypeLabel = computed(() => (subtype.value ? t(subtype.value.labelKey) : null));
    const formattedDate = computed(() => formatPostDate(props.article.date, locale.value));
</script>

<template>
    <li
        v-reveal="Math.min(index, 4) * 40"
        class="reveal"
    >
        <NsfwRevealGuard
            :id="nsfwIdentity(article)"
            :nsfw="article.nsfw"
            mode="row"
        >
            <NuxtLink
                :to="article.path"
                class="entry focus-ring"
            >
                <span
                    aria-hidden="true"
                    class="number"
                    >{{ number }}</span
                >
                <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs">
                        <NsfwBadge
                            v-if="article.nsfw"
                            class="me-2 align-baseline"
                        />
                        <span v-if="subtypeLabel">{{ subtypeLabel }}</span>
                        <time :datetime="article.date">{{ formattedDate }}</time>
                    </div>
                    <h3>{{ article.title }}</h3>
                    <p
                        v-if="article.description"
                        class="mt-1.5 line-clamp-2 text-sm text-toned"
                    >
                        {{ article.description }}
                    </p>
                </div>
                <AppLinkArrow
                    class="arrow size-5"
                    horizontal
                />
            </NuxtLink>
        </NsfwRevealGuard>
    </li>
</template>

<style scoped>
    li {
        container-type: inline-size;
        border-top: 1px solid var(--poster-line);
        --reveal-x: -1.25rem;
        --reveal-y: 0;
    }

    .entry {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 3.125cqw;
        padding-block: clamp(1rem, 2.25cqw, 2rem);
        color: var(--poster-ink);
        text-decoration: none;
        overflow-wrap: anywhere;
    }

    .number {
        position: relative;
        padding-inline: 0.25em;
        font: 680 clamp(1.5rem, 4.25cqw, 3rem)/1 var(--font-display-sans);
        font-variant-numeric: tabular-nums;
        letter-spacing: -0.055em;
        isolation: isolate;
    }

    .number::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: -0.2em 0;
        background: var(--poster-sky);
        scale: 0.58 1;
        transform-origin: left;
        transition: scale var(--duration-art-fast) var(--ease-spring);
    }

    h3 {
        margin-top: 0.5rem;
        font: 670 clamp(1.125rem, 2.15cqw, 1.625rem)/1.3 var(--font-display-sans);
        letter-spacing: -0.025em;
    }

    .entry:is(:hover, :focus-visible) .number {
        color: var(--poster-dark);
    }

    .entry:is(:hover, :focus-visible) .number::before {
        scale: 1;
        background: var(--poster-yellow);
    }

    @container (max-width: 30rem) {
        .entry {
            align-items: start;
            grid-template-columns: auto minmax(0, 1fr);
        }

        .number {
            margin-top: 0.35rem;
        }

        .arrow {
            display: none;
        }
    }

    @container (width < 15rem) {
        .entry {
            grid-template-columns: minmax(0, 1fr);
            gap: 1rem;
        }

        .number {
            justify-self: start;
        }
    }
</style>
