<script lang="ts" setup>
    import type { ProfileData } from "#shared/schemas/profile";

    defineProps<{
        stats: ProfileData["stats"];
    }>();

    const { t } = useI18n();
    const failed = reactive<Record<string, boolean>>({});
    const imageHeights: Record<string, number> = { github: 1232, social: 393 };
</script>

<template>
    <section
        v-if="stats.length"
        id="stats"
        class="home-section stats"
    >
        <header
            v-reveal
            class="reveal"
        >
            <span class="poster-kicker">07&emsp;{{ t("home.stats") }}</span>
            <h2 class="home-title">Stats</h2>
        </header>
        <div>
            <div
                v-for="(stat, index) in stats"
                :key="stat.id"
                v-reveal="index * 60"
                class="metric reveal"
            >
                <details>
                    <summary>
                        <span class="poster-kicker">{{ String(index + 1).padStart(2, "0") }}</span>
                        {{ stat.label }}
                        <span class="toggle"><UIcon name="i-lucide-plus" /></span>
                    </summary>
                    <img
                        v-if="stat.image && !failed[stat.id]"
                        :alt="stat.label"
                        :height="imageHeights[stat.id]"
                        :src="stat.image"
                        loading="lazy"
                        width="480"
                        @error="failed[stat.id] = true"
                    />
                    <a
                        v-else
                        :href="stat.image || stat.url"
                        class="mb-5 inline-block underline"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        {{ stat.label }}
                        <AppLinkArrow class="align-middle" />
                    </a>
                </details>
                <a
                    :aria-label="stat.label"
                    :href="stat.url"
                    class="source"
                    rel="noopener noreferrer"
                    target="_blank"
                >
                    <AppLinkArrow />
                </a>
            </div>
        </div>
    </section>
</template>

<style scoped>
    .stats {
        display: grid;
        grid-template-columns: 25cqw 1fr;
        align-items: start;
        gap: 6.25cqw;
        padding: 6.25cqw 6.25cqw 6.25cqw 12.5cqw;
    }

    header {
        --reveal-x: -6.25cqw;
        --reveal-y: 0;
        position: relative;
        isolation: isolate;
        justify-self: start;
        padding-block: 3.125cqw;
    }

    header::before {
        content: "";
        position: absolute;
        inset: 0 37.5% 0 -50vw;
        z-index: -1;
        background: var(--poster-sky);
    }

    .metric {
        position: relative;
        border-top: 1px solid var(--poster-line);
    }

    .metric:last-child {
        border-bottom: 1px solid var(--poster-line);
    }

    summary,
    .source {
        display: flex;
        align-items: center;
        gap: 3.125cqw;
        min-height: max(4rem, 7.5cqw);
        cursor: pointer;
        color: inherit;
        font-size: clamp(1.125rem, 2.3cqw, 2.25rem);
        font-weight: 650;
        letter-spacing: -0.035em;
    }

    summary {
        margin-right: max(3rem, 6.25cqw);
        list-style: none;
    }

    summary::-webkit-details-marker {
        display: none;
    }

    .toggle {
        display: grid;
        place-items: center;
        flex: none;
        width: 1.45em;
        aspect-ratio: 1;
        margin-left: auto;
    }

    .toggle > * {
        transition: transform 0.4s var(--ease-spring);
    }

    details[open] .toggle > * {
        transform: rotate(45deg);
    }

    .source {
        position: absolute;
        top: 0;
        right: 0;
        justify-content: center;
        min-width: 2.75rem;
    }

    summary:is(:hover, :focus-visible) .toggle,
    .source:is(:hover, :focus-visible) {
        background-color: var(--poster-yellow);
        color: var(--poster-dark);
    }

    .metric img {
        width: min(100%, 480px);
        margin: 0 auto 1.5rem;
    }

    @media (max-width: 767px) {
        .stats {
            grid-template-columns: 1fr;
            padding: 12.5cqw 6.25cqw;
        }

        header {
            padding-block: 6.25cqw;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        @supports (interpolate-size: allow-keywords) and selector(details::details-content) {
            details::details-content {
                interpolate-size: allow-keywords;
                overflow: clip;
                block-size: 0;
                transition:
                    block-size 0.38s var(--ease-out),
                    content-visibility 0.38s allow-discrete;
            }

            details[open]::details-content {
                block-size: auto;
            }
        }

        details[open] img {
            --reveal-y: -1rem;
            animation: poster-enter 0.36s var(--ease-out);
        }
    }
</style>
