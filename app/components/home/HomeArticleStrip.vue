<script lang="ts" setup>
    import type { ArticleCardItem } from "#shared/types/article";
    import { resolveArticleSubtype } from "~/utils/article";

    defineProps<{
        articles: ArticleCardItem[];
    }>();

    const { t, locale } = useI18n();
    const localePath = useLocalePath();

    function subtypeLabel(item: ArticleCardItem): string {
        const subtype = resolveArticleSubtype(item.subtype);
        return subtype ? t(subtype.labelKey) : t("articles.kind");
    }
</script>

<template>
    <section
        id="writing"
        class="home-section article-strip"
    >
        <header
            v-reveal
            class="reveal"
        >
            <NuxtLink
                :to="localePath('/articles')"
                class="article-index"
            >
                <span class="poster-kicker">03&emsp;{{ t("home.articles") }}</span>
                <h2 class="font-display-sans">Articles</h2>
                <span class="poster-kicker inline-flex items-center gap-2">
                    {{ t("articles.all") }} <AppLinkArrow class="size-4" />
                </span>
            </NuxtLink>
        </header>

        <ul
            v-if="articles.length"
            class="headlines"
        >
            <li
                v-for="(article, index) in articles"
                :key="article.path"
                v-reveal="index * 60"
                class="reveal entry"
            >
                <NsfwRevealGuard
                    :id="nsfwIdentity(article)"
                    :nsfw="article.nsfw"
                    mode="row"
                >
                    <NuxtLink
                        :to="article.path"
                        class="headline"
                    >
                        <div class="min-w-0">
                            <div class="byline">
                                <NsfwBadge v-if="article.nsfw" />
                                <time
                                    :datetime="article.date"
                                    class="shrink-0 font-mono"
                                >
                                    {{ formatPostDate(article.date, locale) }}
                                </time>
                                <span class="shrink-0">{{ subtypeLabel(article) }}</span>
                                <span
                                    v-if="!index && article.tags?.length"
                                    class="truncate opacity-75"
                                >
                                    #{{ article.tags.slice(0, 3).join(" #") }}
                                </span>
                            </div>
                            <h3>{{ article.title }}</h3>
                            <p
                                v-if="article.description"
                                class="truncate text-sm opacity-75"
                            >
                                {{ article.description }}
                            </p>
                        </div>
                        <img
                            v-if="!index && article.cover && article.nsfw"
                            :alt="article.coverAlt || article.title"
                            :src="article.cover"
                            class="cover"
                            loading="lazy"
                        />
                        <NuxtImg
                            v-else-if="!index && article.cover"
                            :alt="article.coverAlt || article.title"
                            :src="article.cover"
                            class="cover"
                            format="webp"
                            height="144"
                            loading="lazy"
                            width="256"
                        />
                    </NuxtLink>
                </NsfwRevealGuard>
            </li>
        </ul>
        <p
            v-else
            class="headlines"
        >
            {{ t("home.noArticles") }}
        </p>
    </section>
</template>

<style scoped>
    .article-strip {
        display: grid;
        grid-template-columns: 43.75cqw 1fr;
        align-items: center;
        gap: 3.125cqw;
        min-height: 37.5cqw;
        padding-block: 6.25cqw 3.125cqw;
        padding-inline-start: 12.5cqw;
    }

    header {
        --reveal-x: 6cqw;
        --reveal-y: 0;
        position: relative;
        grid-area: 1 / 2;
        align-self: stretch;
        isolation: isolate;
    }

    header::before,
    header::after {
        content: "";
        position: absolute;
        z-index: -1;
    }

    header::before {
        inset: 0 -50vw 3.125cqw 9.375cqw;
        background: var(--poster-blue);
    }

    header::after {
        width: 6.25cqw;
        height: 15.625cqw;
        top: calc(100% - 6.25cqw);
        right: 6.25cqw;
        background: var(--poster-yellow);
    }

    .article-index {
        display: grid;
        align-content: center;
        gap: 2.5cqw;
        min-height: 25cqw;
        color: var(--poster-white);
        text-decoration: none;
    }

    .article-index .poster-kicker {
        padding-inline-start: 15.625cqw;
    }

    .article-index:hover .poster-kicker:last-child {
        text-decoration: underline;
    }

    h2 {
        font-size: 9.4cqw;
        font-weight: 710;
        line-height: 1.08;
        letter-spacing: -0.045em;
        color: transparent;
        background: linear-gradient(
                to right,
                var(--poster-ink) 9.375cqw,
                var(--poster-white) 9.375cqw
            )
            text;
    }

    .headlines {
        min-width: 0;
        border-bottom: 1px solid var(--poster-line);
    }

    .entry {
        --reveal-x: -3cqw;
        --reveal-y: 0;
        position: relative;
        border-top: 1px solid var(--poster-line);
    }

    .entry::before {
        content: "";
        position: absolute;
        inset: 15% calc(100% + 3.125cqw) 15% -50vw;
        background: var(--poster-yellow);
        opacity: 0;
        translate: -8cqw;
        transition:
            opacity var(--duration-base),
            translate 0.4s var(--ease-spring);
    }

    .headlines:not(:has(.entry:hover, .entry:focus-within)) .entry:first-child::before,
    .entry:is(:hover, :focus-within)::before {
        opacity: 1;
        translate: 0;
    }

    .headline {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding-block: clamp(0.8rem, 1.35cqw, 1.5rem);
        min-height: 9.375cqw;
        color: inherit;
        text-decoration: none;
    }

    .byline {
        display: flex;
        align-items: center;
        gap: 1em;
        font-size: clamp(0.75rem, 1cqw, 0.9375rem);
        line-height: 1.4;
    }

    h3 {
        margin-block: 0.35rem;
        font-size: clamp(1.125rem, 1.9cqw, 2rem);
        line-height: 1.3;
        overflow-wrap: anywhere;
        color: inherit;
    }

    .headline:hover h3 {
        text-decoration: underline;
    }

    .cover {
        width: 25%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
    }

    @media (max-width: 767px) {
        .article-strip {
            grid-template-columns: minmax(0, 1fr);
            gap: 4cqw;
            padding-bottom: 6.25cqw;
        }

        header {
            grid-area: auto;
        }

        header::before {
            inset: 1.75rem -50vw 0 31.25cqw;
        }

        header::after {
            display: none;
        }

        .article-index {
            grid-template-columns: 1fr auto;
            gap: 0;
            align-items: center;
            padding-inline-end: 6.25cqw;
            min-height: 0;
        }

        .article-index .poster-kicker {
            padding-inline-start: 0;
        }

        .article-index .poster-kicker:first-child {
            grid-column: 1 / -1;
            line-height: 1.75rem;
            color: var(--poster-ink);
        }

        h2 {
            font-size: 15.5cqw;
            line-height: 1.4;
            background-image: linear-gradient(
                to right,
                var(--poster-ink) 31.25cqw,
                var(--poster-white) 31.25cqw
            );
        }

        .headlines {
            margin-inline-end: 6.25cqw;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        header.is-revealed::after {
            transform-origin: top;
            animation: extend 0.55s var(--ease-spring) 0.18s backwards;
        }
    }

    @keyframes extend {
        from {
            scale: 1 0;
        }
    }
</style>
