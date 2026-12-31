<script lang="ts" setup>
    import type { ArticleDocument } from "#shared/types/article";
    import { I18nT } from "vue-i18n";
    import TaxonomyLink from "~/components/taxonomy/TaxonomyLink.vue";

    const props = defineProps<{
        article: ArticleDocument;
        headingId?: string;
        readingTime: number;
    }>();

    const { t, locale } = useI18n();

    const subtype = computed(() => resolveArticleSubtype(props.article.subtype));
    const subtypeLabel = computed(() => (subtype.value ? t(subtype.value.labelKey) : null));
    const tags = computed(() => props.article.tags ?? []);
    const published = computed(() => formatPostDate(props.article.date, locale.value));
    const updated = computed(() =>
        props.article.updated ? formatPostDate(props.article.updated, locale.value) : null,
    );
</script>

<template>
    <header class="article-masthead">
        <div class="article-kind section-label">
            <NsfwBadge v-if="article.nsfw" />
            <span>{{ t("articles.kind") }}</span>

            <template v-if="subtypeLabel">
                <span aria-hidden="true">/</span>
                <span>{{ subtypeLabel }}</span>
            </template>

            <template v-if="article.series">
                <span aria-hidden="true">/</span>
                <span>{{ article.series }}</span>
            </template>
        </div>

        <h1
            :id="headingId"
            class="font-display-sans"
        >
            {{ article.title }}
        </h1>

        <p
            v-if="article.description"
            class="max-w-prose text-base/relaxed text-toned sm:text-lg/8"
        >
            {{ article.description }}
        </p>

        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-toned">
            <time :datetime="article.date">{{ published }}</time>

            <template v-if="updated">
                <span aria-hidden="true">·</span>
                <span>{{ t("post.updated") }} {{ updated }}</span>
            </template>
        </div>

        <div
            v-if="tags.length"
            class="flex flex-wrap gap-x-3 gap-y-1"
        >
            <TaxonomyLink
                v-for="tag in tags"
                :key="tag"
                :tag="tag"
            />
        </div>

        <div class="reading-stamp">
            <I18nT
                keypath="post.readingTime"
                scope="global"
                tag="p"
            >
                <template #minutes>
                    <strong>{{ readingTime }}</strong>
                </template>
            </I18nT>
        </div>
    </header>
</template>

<style scoped>
    .article-masthead {
        isolation: isolate;
        display: grid;
        grid-template-columns: minmax(0, 1fr) clamp(10rem, 21vw, var(--toc-width));
        gap: 1.1rem 3rem;
        color: var(--poster-ink);
        overflow-wrap: anywhere;
    }

    .article-masthead > :not(.reading-stamp) {
        grid-column: 1;
    }

    .article-kind {
        position: relative;
        flex-wrap: wrap;
        gap: 0.5rem 1rem;
        width: fit-content;
        max-width: 100%;
        padding: 0.75rem 1.25rem 0.75rem 0;
        color: var(--poster-white);
        background: var(--poster-blue);
        isolation: isolate;
        --reveal-x: -1.25rem;
        animation: slide-in var(--duration-art-fast) var(--ease-spring);
    }

    .article-kind::after {
        content: "";
        position: absolute;
        inset: 0 0 0 -50vw;
        z-index: -1;
        background: var(--poster-blue);
    }

    h1 {
        font-size: clamp(2rem, 4.35vw, 3.5rem);
        font-weight: 730;
        line-height: 1.14;
        letter-spacing: -0.045em;
        color: inherit;
        --reveal-x: -0.85rem;
        animation: slide-in var(--duration-art-fast) var(--ease-out);
    }

    .reading-stamp {
        position: relative;
        grid-area: 1 / 2 / span 3;
        align-self: center;
        justify-self: start;
        min-width: 78%;
        isolation: isolate;
        --reveal-x: 2.5rem;
        --reveal-y: -1rem;
        animation: slide-in var(--duration-art) var(--ease-spring);
    }

    .reading-stamp p {
        padding: 1.3rem;
        background: var(--poster-yellow);
        color: var(--poster-dark);
        font: 540 0.8rem/1.5 var(--font-mono);
        letter-spacing: 0.08em;
        text-transform: uppercase;
    }

    .reading-stamp::before,
    .reading-stamp::after {
        content: "";
        position: absolute;
        z-index: -1;
    }

    .reading-stamp::before {
        inset: -3rem -50vw 35% 45%;
        background: var(--poster-sky);
    }

    .reading-stamp::after {
        inset: 65% -30% -2rem 72%;
        background: var(--poster-navy);
    }

    .reading-stamp strong {
        display: block;
        margin-bottom: 0.45rem;
        font: 725 clamp(3.5rem, 6vw, 5rem)/0.95 var(--font-display-sans);
        letter-spacing: -0.06em;
    }

    @media (max-width: 767px) {
        .article-masthead {
            grid-template-columns: minmax(0, 1fr) auto;
            gap: 1rem;
        }

        .article-masthead > :not(.article-kind, .reading-stamp) {
            grid-column: 1 / -1;
        }

        .article-kind {
            align-self: center;
            gap: 0.25rem 0.5rem;
            padding-right: 0.75rem;
        }

        .reading-stamp {
            grid-row: 1;
        }

        .reading-stamp p {
            padding: 0.625rem 0.875rem;
            font-size: 0.6875rem;
        }

        .reading-stamp::after {
            inset: 65% -1.1rem -0.5rem 72%;
        }

        .reading-stamp strong {
            font-size: 2.5rem;
            margin: 0;
        }
    }
</style>
