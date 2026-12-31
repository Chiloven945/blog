<script lang="ts" setup>
    import type { ArticleCardItem } from "#shared/types/article";

    const props = defineProps<{
        article: ArticleCardItem;
    }>();

    const { t, locale } = useI18n();

    const subtype = computed(() => resolveArticleSubtype(props.article.subtype));
    const subtypeLabel = computed(() => (subtype.value ? t(subtype.value.labelKey) : null));
    const formattedDate = computed(() =>
        formatPostDate(props.article.updated || props.article.date, locale.value),
    );
</script>

<template>
    <article
        v-reveal
        class="reveal"
    >
        <NsfwRevealGuard
            :id="nsfwIdentity(article)"
            :nsfw="article.nsfw"
            mode="feature"
        >
            <NuxtLink
                :to="article.path"
                class="feature focus-ring"
            >
                <div class="copy">
                    <div class="poster-kicker flex flex-wrap items-center gap-3">
                        <NsfwBadge v-if="article.nsfw" />
                        <span v-if="subtypeLabel">{{ subtypeLabel }}</span>
                        <span v-if="article.series">{{ article.series }}</span>
                    </div>

                    <h2>{{ article.title }}</h2>
                    <p
                        v-if="article.description"
                        class="mt-4 max-w-2xl text-base/7"
                    >
                        {{ article.description }}
                    </p>
                    <time
                        :datetime="article.updated || article.date"
                        class="mt-6 block font-mono text-xs"
                    >
                        {{ formattedDate }}
                    </time>
                </div>

                <div
                    v-if="article.cover"
                    class="cover"
                >
                    <img
                        v-if="article.nsfw"
                        :alt="article.coverAlt || article.title"
                        :src="article.cover"
                        class="aspect-video w-full object-cover"
                        loading="lazy"
                    />
                    <NuxtImg
                        v-else
                        :alt="article.coverAlt || article.title"
                        :src="article.cover"
                        class="aspect-video w-full object-cover"
                        format="webp"
                        height="440"
                        loading="lazy"
                        width="704"
                    />
                </div>
                <span
                    v-else
                    aria-hidden="true"
                    class="arrow"
                >
                    <AppLinkArrow class="size-3/4" />
                </span>
            </NuxtLink>
        </NsfwRevealGuard>
    </article>
</template>

<style scoped>
    article {
        --reveal-x: -2rem;
        --reveal-y: 0;
    }

    .feature {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 30%;
        align-items: center;
        position: relative;
        isolation: isolate;
        color: var(--poster-white);
        text-decoration: none;
    }

    .feature::before,
    .feature::after {
        content: "";
        position: absolute;
        z-index: -1;
    }

    .feature::before {
        inset: 0 18% 0 -50vw;
        background: var(--poster-blue);
    }

    .feature::after {
        inset: 0 6% 20% 82%;
        background: var(--poster-navy);
    }

    .copy {
        padding-block: clamp(1.5rem, 4vw, 3.5rem);
        padding-inline-end: 8%;
        overflow-wrap: anywhere;
    }

    h2 {
        margin-top: 1rem;
        color: inherit;
        font: 720 clamp(1.75rem, 3.6vw, 3.25rem)/1.15 var(--font-display-sans);
        letter-spacing: -0.04em;
    }

    .arrow {
        display: grid;
        place-items: center;
        width: 58%;
        aspect-ratio: 1;
        margin: 15% 0 0 22%;
        background: var(--poster-yellow);
        color: var(--poster-dark);
    }

    .arrow,
    .cover {
        transition: transform var(--duration-art-fast) var(--ease-spring);
    }

    .feature:is(:hover, :focus-visible) :is(.arrow, .cover) {
        transform: translate(5%, -5%);
    }

    @media (max-width: 639px) {
        .feature {
            display: block;
        }

        .feature::before {
            right: 0;
        }

        .feature::after {
            inset: auto 7% 0 auto;
            width: 25%;
            height: 2.5rem;
        }

        h2 {
            font-size: clamp(1.375rem, 6.8vw, 1.875rem);
        }

        .copy {
            padding-bottom: 2rem;
        }

        .arrow {
            width: min(4rem, 22vw);
            position: absolute;
            bottom: 0;
            right: 0;
        }

        .feature:has(.arrow) time {
            margin-right: min(4rem, 22vw);
        }

        .cover {
            position: relative;
            margin: 0 5% 0 0;
        }
    }
</style>
