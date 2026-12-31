<script lang="ts" setup>
    import type { NovelCardItem } from "#shared/types/novel";
    import NovelCover from "./NovelCover.vue";

    const props = defineProps<{
        novel: NovelCardItem;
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
        class="reveal"
    >
        <NsfwRevealGuard
            :id="nsfwIdentity(novel)"
            :nsfw="novel.nsfw"
            mode="feature"
        >
            <NuxtLink
                :to="novel.path"
                class="feature focus-ring"
            >
                <div class="heading">
                    <p class="poster-kicker">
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
                        <span v-if="novel.seriesOrder">
                            ·
                            {{
                                t("series.part", { n: String(novel.seriesOrder).padStart(2, "0") })
                            }}
                        </span>
                    </p>
                    <h3>{{ novel.title }}</h3>
                </div>

                <figure>
                    <NovelCover
                        v-if="novel.cover"
                        :novel="novel"
                    />
                    <svg
                        v-else
                        aria-hidden="true"
                        fill="currentColor"
                        viewBox="0 0 160 240"
                    >
                        <path
                            d="M12 0h1v240h-1z"
                            opacity=".35"
                        />
                        <path
                            d="M36 70l23-32h19L58 70h20v42H36zm52 0 23-32h19l-20 32h20v42H88zM36 200h52v5H36z"
                        />
                    </svg>
                </figure>

                <div class="excerpt">
                    <p
                        v-if="novel.description"
                        class="font-reading-serif"
                    >
                        {{ novel.description }}
                    </p>
                    <div class="flex items-center gap-4">
                        <time
                            :datetime="novel.date"
                            class="font-mono text-xs"
                            >{{ formatted }}
                        </time>
                        <AppLinkArrow
                            class="arrow size-5"
                            horizontal
                        />
                    </div>
                </div>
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
        grid-template-columns: minmax(0, 10fr) 5fr;
        column-gap: 6.25%;
        row-gap: 1.25rem;
        position: relative;
        isolation: isolate;
        color: var(--poster-white);
        overflow-wrap: anywhere;
        text-decoration: none;
    }

    .feature::before,
    .feature::after,
    figure::before {
        content: "";
        position: absolute;
        z-index: -1;
    }

    .feature::before {
        inset: 0 21.875% 0 -50vw;
        background: var(--poster-navy);
    }

    .feature::after {
        inset: 44% -50vw 12% 78.125%;
        background: var(--poster-sky);
    }

    .heading {
        align-self: end;
        padding-top: clamp(2rem, 4cqw, 3.5rem);
    }

    .poster-kicker,
    .arrow {
        color: var(--poster-yellow);
    }

    h3 {
        margin-top: 1rem;
        font: 570 clamp(2rem, 5cqw, 4rem)/1.2 var(--font-display-serif);
        color: inherit;
        letter-spacing: -0.035em;
    }

    .excerpt {
        padding-bottom: clamp(2rem, 4cqw, 3.5rem);
    }

    .excerpt p {
        margin-bottom: 1.5rem;
        max-width: 36em;
        font-size: clamp(1rem, 1.6cqw, 1.25rem);
    }

    figure {
        grid-area: 1 / 2 / 3 / 3;
        align-self: center;
        position: relative;
        isolation: isolate;
        width: min(60%, 13.75rem);
        margin-block: 1rem;
        color: var(--poster-dark);
    }

    figure::before {
        inset: 9% -24% -4% 24%;
        background: var(--poster-blue);
    }

    figure > * {
        transition: transform var(--duration-art-fast) var(--ease-spring);
    }

    figure > svg {
        background: var(--poster-yellow);
    }

    .feature:is(:hover, :focus-visible) figure > * {
        transform: translate(-4%, -4%);
    }

    @container (width < 40rem) {
        .feature::before {
            right: 6.25%;
        }

        .feature::after {
            inset: 3rem -50vw auto 93.75%;
            height: 12cqw;
        }

        figure {
            grid-row: 1;
            justify-self: center;
            width: min(80%, 6.75rem);
            margin: -0.75rem 0 0;
        }

        .heading {
            align-self: center;
            padding-top: 1.25rem;
        }

        .excerpt {
            grid-column: 1 / -1;
            padding: 0 12.5% 1.5rem 0;
        }

        h3 {
            font-size: clamp(1.625rem, 8cqw, 2.5rem);
        }
    }
</style>
