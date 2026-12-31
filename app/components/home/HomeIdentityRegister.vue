<script lang="ts" setup>
    import type { ProfileData } from "#shared/schemas/profile";

    defineProps<{
        names: ProfileData["names"];
        notes: ProfileData["notes"];
    }>();

    const { t } = useI18n();
</script>

<template>
    <section
        id="about"
        class="home-section names"
    >
        <header
            v-reveal
            class="reveal"
        >
            <span class="poster-kicker">01&emsp;{{ t("home.names") }}</span>
            <h2 class="home-title">Names</h2>
        </header>

        <ol>
            <li
                v-for="(name, index) in names"
                :key="name.primary"
                v-reveal="(index % 3) * 55"
                class="reveal"
            >
                <h3>
                    {{ name.primary }}
                    <span
                        v-if="name.middle"
                        class="font-display-serif font-normal italic text-toned"
                        >({{ name.middle }})</span
                    >
                    <span
                        v-if="name.suffix"
                        class="font-mono text-primary"
                        >{{ name.suffix }}</span
                    >
                </h3>
                <p
                    v-if="name.pronunciation"
                    class="phonetics font-mono"
                >
                    {{ name.pronunciation }}
                </p>
                <p
                    v-if="name.note && notes[name.note]"
                    class="origin"
                >
                    {{ notes[name.note] }}
                </p>
            </li>
        </ol>
    </section>
</template>

<style scoped>
    .names {
        padding-bottom: 6.25cqw;
    }

    header {
        --reveal-x: -3cqw;
        --reveal-y: 0;
        position: absolute;
        z-index: 1;
        left: 12.5%;
        top: 2.35cqw;
    }

    .home-title {
        margin-top: 1.45cqw;
        font-size: 5.35cqw;
    }

    header::after {
        content: "";
        position: absolute;
        top: 10.15cqw;
        right: 100%;
        width: 50vw;
        height: 6.25cqw;
        background: var(--poster-yellow);
    }

    ol {
        display: grid;
        grid-template-columns: 31.25cqw 25cqw 25cqw;
        margin-left: 12.5cqw;
    }

    li {
        min-width: 0;
        border-top: 1px solid var(--poster-line);
        padding: 2.5cqw 2cqw 0 0;
    }

    li:nth-child(-n + 2) {
        --reveal-x: 5cqw;
        --reveal-y: 0;
        grid-column: 1 / -1;
        margin-left: 18.75cqw;
        padding: 3.125cqw 6.25cqw;
        border: 0;
    }

    li:first-child {
        position: relative;
        margin-left: 25cqw;
    }

    li:first-child::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: 0 -50vw 0 0;
        background: var(--poster-sky);
    }

    h3 {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        font: 650 clamp(1.45rem, 2.65cqw, 2.75rem)/1.2 var(--font-display-sans);
        letter-spacing: -0.04em;
    }

    li:nth-child(-n + 2) h3 {
        font-size: clamp(1.5rem, 3.15cqw, 3.25rem);
    }

    .font-display-serif {
        margin-inline: 0.22em 0.04em;
        font-size: 0.94em;
        letter-spacing: -0.035em;
    }

    .phonetics {
        font-size: clamp(0.75rem, 1.05cqw, 1rem);
        opacity: 0.78;
        margin-top: 0.4rem;
    }

    .origin {
        font-size: clamp(0.9375rem, 1.26cqw, 1.2rem);
        margin-top: 0.85em;
        max-width: 50ch;
    }

    @media (max-width: 767px) {
        .names {
            padding-bottom: 12.5cqw;
        }

        header {
            top: 5cqw;
            left: 6.25%;
        }

        header .poster-kicker {
            letter-spacing: 0.06em;
        }

        .home-title {
            font-size: 7cqw;
        }

        header::after {
            top: 26.25cqw;
            right: calc(100% - 12.5cqw);
            height: 12.5cqw;
        }

        ol {
            margin-left: 6.25cqw;
            grid-template-columns: 43.75cqw 43.75cqw;
        }

        li {
            padding-block: 5cqw;
        }

        li:nth-child(-n + 2) {
            margin-left: 6.25cqw;
            padding: 6.25cqw 0 6.25cqw 6.25cqw;
        }

        li:first-child {
            margin-left: 25cqw;
        }

        li:nth-child(-n + 2) h3 {
            font-size: 5.7cqw;
        }

        li:nth-child(3) {
            grid-column: 1 / -1;
        }

        .origin {
            font-size: 0.875rem;
            line-height: 1.6;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        header.is-revealed::after {
            --reveal-x: -8cqw;
            animation: slide-in 0.54s var(--ease-spring) 80ms backwards;
        }
    }
</style>
