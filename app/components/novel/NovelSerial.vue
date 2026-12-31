<script lang="ts" setup>
    import type { NovelCardItem } from "#shared/types/novel";
    import NovelCover from "./NovelCover.vue";

    const props = defineProps<{
        novel: NovelCardItem;
        index: number;
    }>();

    const { t, locale } = useI18n();
    const subtype = computed(() => resolveNovelSubtype(props.novel.subtype));
    const published = computed(() => formatPostDate(props.novel.date, locale.value));
</script>

<template>
    <article
        v-reveal="index * 70"
        class="reveal"
    >
        <NsfwRevealGuard
            :id="nsfwIdentity(novel)"
            :nsfw="novel.nsfw"
            mode="feature"
        >
            <NuxtLink
                :to="novel.path"
                class="serial focus-ring"
            >
                <time :datetime="novel.date">
                    <span class="sr-only">{{ published }}</span>
                    <span aria-hidden="true">{{ novel.date.slice(0, 7).replace("-", ".") }}</span>
                    <span
                        aria-hidden="true"
                        class="day"
                        >{{ novel.date.slice(8, 10) }}</span
                    >
                </time>
                <div class="copy">
                    <p class="poster-kicker">
                        <NsfwBadge
                            v-if="novel.nsfw"
                            class="me-2 align-middle"
                        />
                        <span v-if="novel.series">{{ novel.series }}</span>
                        <span v-else-if="subtype">{{ t(subtype.labelKey) }}</span>
                        <span v-if="novel.seriesOrder">
                            ·
                            {{
                                t("series.part", { n: String(novel.seriesOrder).padStart(2, "0") })
                            }}
                        </span>
                    </p>
                    <h3>{{ novel.title }}</h3>
                    <p
                        v-if="novel.description"
                        class="excerpt font-reading-serif"
                    >
                        {{ novel.description }}
                    </p>
                </div>
                <figure v-if="novel.cover">
                    <NovelCover :novel="novel" />
                </figure>
                <AppLinkArrow
                    v-else
                    class="arrow"
                />
            </NuxtLink>
        </NsfwRevealGuard>
    </article>
</template>

<style scoped>
    article {
        --reveal-x: 2rem;
        --reveal-y: 0;
        --tab: var(--poster-blue);
        --tab-ink: var(--poster-white);
        margin-left: 6.25%;
    }

    article:nth-child(2) {
        --tab: var(--poster-yellow);
        --tab-ink: var(--poster-dark);
        margin-left: 0;
    }

    article:nth-child(3) {
        --tab: var(--poster-navy);
        margin-left: 12.5%;
    }

    .serial {
        position: relative;
        isolation: isolate;
        display: grid;
        grid-template-columns: clamp(6.25rem, 11cqw, 9rem) minmax(0, 1fr) auto;
        align-items: center;
        column-gap: 4cqw;
        padding-block: 1.75rem;
        overflow-wrap: anywhere;
        color: var(--poster-ink);
        text-decoration: none;
    }

    .serial::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: 0 -50vw 0 6.25%;
        background: var(--poster-sky);
    }

    time {
        align-self: start;
        display: grid;
        justify-items: center;
        gap: 0.65rem;
        margin-top: -2.5rem;
        padding: 1.25rem 0;
        color: var(--tab-ink);
        background: var(--tab);
        font: 550 0.8125rem/1 var(--font-mono);
        letter-spacing: 0.04em;
    }

    .day {
        font-size: clamp(2.25rem, 4.5cqw, 3.5rem);
        letter-spacing: -0.06em;
    }

    h3 {
        margin-top: 0.625rem;
        font: 570 clamp(1.375rem, 2.6cqw, 2.125rem)/1.3 var(--font-display-serif);
        color: inherit;
        letter-spacing: -0.03em;
    }

    .excerpt {
        margin-top: 0.75rem;
    }

    figure {
        width: min(8cqw, 5rem);
    }

    .arrow {
        font-size: 1.625rem;
    }

    time,
    figure {
        transition: transform 0.45s var(--ease-spring);
    }

    .serial:is(:hover, :focus-visible) time {
        transform: translateY(0.625rem);
    }

    .serial:is(:hover, :focus-visible) figure {
        transform: translateX(0.5rem);
    }

    @container (width < 40rem) {
        article,
        article:nth-child(3) {
            margin-left: 0;
        }

        .serial {
            grid-template-columns: 4.75rem minmax(0, 1fr);
            row-gap: 0.875rem;
            padding-block: 1.25rem;
        }

        time {
            font-size: 0.6875rem;
            padding-block: 1rem;
            margin-top: -2rem;
        }

        .copy {
            grid-area: 1 / 2 / 3 / 3;
        }

        .day {
            font-size: 2rem;
        }

        .excerpt {
            font-size: 0.9375rem;
        }

        .arrow,
        figure {
            align-self: start;
            justify-self: center;
        }

        figure {
            width: 3rem;
        }

        .arrow {
            font-size: 1.25rem;
        }
    }

    @container (width < 17rem) {
        .serial {
            grid-template-columns: 1fr auto;
            padding-left: 12.5%;
        }

        time {
            justify-self: start;
            grid-auto-flow: column;
            align-items: baseline;
            padding: 0.75rem;
        }

        .day {
            font-size: 1.25rem;
        }

        .copy {
            grid-area: 2 / 1 / 3 / -1;
        }
    }
</style>
