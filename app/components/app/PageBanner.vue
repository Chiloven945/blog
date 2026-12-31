<script lang="ts" setup>
    import { siteConfig } from "#shared/config/site";

    defineProps<{
        section?: "articles" | "novels" | "archives" | "friends" | "tags" | "search";
        title?: string;
        description?: string;
    }>();

    const { t } = useI18n();
</script>

<template>
    <header
        :data-section="section"
        class="page-banner"
    >
        <div class="banner-label">
            <slot name="label">
                <span>{{ siteConfig.shortName }}</span>
                <span v-if="section">{{ t(`${section}.label`) }}</span>
            </slot>
        </div>
        <h1>{{ title ?? (section && t(`${section}.title`)) }}</h1>
        <p v-if="description || section">
            {{ description ?? (section && t(`${section}.description`)) }}
        </p>
        <div
            aria-hidden="true"
            class="composition"
        >
            <span />
            <span />
        </div>
    </header>
</template>

<style scoped>
    .page-banner {
        isolation: isolate;
        position: relative;
        padding-block: 0.25rem 0.75rem;
        container-type: inline-size;
        color: var(--poster-ink);
    }

    .banner-label {
        display: flex;
        align-items: center;
        gap: 1.5em;
        font: 550 clamp(0.65rem, 1.05cqw, 0.825rem)/1.4 var(--font-code);
        text-transform: uppercase;
        letter-spacing: 0.12em;
    }

    .banner-label::before {
        content: "";
        position: absolute;
        right: calc(100% + clamp(0.5rem, 1.25cqw, 1.2rem));
        width: 50vw;
        height: 1.4em;
        background: var(--poster-yellow);
    }

    h1 {
        width: 63%;
        margin: 0.22em 0 0.16em -0.04em;
        font: 735 clamp(2.4rem, 8.5cqw, 6.5rem)/1.12 var(--font-display-sans);
        letter-spacing: -0.06em;
        overflow-wrap: anywhere;
    }

    p {
        max-width: min(60%, 47ch);
        color: var(--ui-text-toned);
        font-size: clamp(0.95rem, 1.5cqw, 1.2rem);
    }

    .composition {
        position: absolute;
        top: 50%;
        right: 0;
        translate: 0 -50%;
        width: 36%;
        height: min(18cqw, 15rem);
        z-index: -1;
        pointer-events: none;
    }

    .composition::before,
    .composition::after,
    .composition span {
        content: "";
        position: absolute;
    }

    .composition::before {
        inset: -60vh 0 55% 36%;
        background: var(--poster-sky);
    }

    .composition span:first-child {
        inset: 21% -50vw 26% 12%;
        background: var(--poster-blue);
    }

    .composition span:last-child {
        inset: 47% 36% 0 24%;
        background: var(--poster-navy);
    }

    .composition::after {
        inset: 67% 62% 8% 0;
        background: var(--poster-yellow);
    }

    [data-section="novels"] h1 {
        font-family: var(--font-display-serif);
        font-weight: 550;
    }

    [data-section="novels"] .composition::before {
        inset: 28% -50vw 0 6%;
        background: var(--poster-navy);
    }

    [data-section="novels"] .composition span:first-child {
        inset: -60vh 55% 0 22%;
    }

    [data-section="novels"] .composition span:last-child {
        inset: 12% 19% -8% 63%;
        background: var(--poster-sky);
    }

    [data-section="novels"] .composition::after {
        inset: 4% 37% -8% 45%;
    }

    [data-section="archives"] .composition span:first-child {
        inset: 0 -50vw 65% 12%;
    }

    [data-section="archives"] .composition span:last-child {
        inset: 35% -50vw 30% 31%;
    }

    [data-section="archives"] .composition::after {
        inset: 70% -50vw 0 54%;
    }

    [data-section="friends"] .composition::before {
        inset: 38% -50vw 0 44%;
    }

    [data-section="friends"] .composition span:first-child {
        inset: 4% 41% 26% 9%;
    }

    [data-section="friends"] .composition span:last-child {
        inset: 4% 14% 62% 59%;
    }

    [data-section="friends"] .composition::after {
        inset: 38% 41% 26% 44%;
    }

    [data-section="tags"] .composition::before {
        inset: 6% 0 45% 32%;
    }

    [data-section="tags"] .composition span:first-child {
        inset: 55% -50vw 0 60%;
    }

    [data-section="tags"] .composition span:last-child {
        inset: 27% 68% 45% 8%;
    }

    [data-section="tags"] .composition::after {
        inset: 55% 40% 14% 32%;
    }

    [data-section="search"] .composition span:first-child {
        inset: 35% -50vw 26% 0;
    }

    [data-section="search"] .composition span:last-child {
        inset: 75% 20% 0 55%;
    }

    [data-section="search"] .composition::after {
        inset: 12% 45% 12% 38%;
    }

    @media (max-width: 639px) {
        .banner-label {
            gap: 1em;
            letter-spacing: 0.06em;
        }

        h1 {
            margin-block: 0.4em 0.55em;
            font-size: 12cqw;
        }

        p {
            max-width: none;
            font-size: 0.875rem;
        }

        .composition {
            top: 2rem;
            translate: 0;
            height: 19cqw;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        .composition::before {
            animation: drop-in 540ms var(--ease-out) backwards;
        }

        .composition span,
        .composition::after {
            animation: slide-in 610ms var(--ease-spring) backwards;
            --reveal-x: 12cqw;
        }

        .composition span:last-child {
            --reveal-x: 6cqw;
            animation-delay: 65ms;
        }

        .composition::after {
            --reveal-x: -6cqw;
            animation-delay: 125ms;
        }

        h1 {
            animation: slide-in 480ms var(--ease-out) backwards;
            --reveal-x: -0.4em;
        }
    }
</style>
