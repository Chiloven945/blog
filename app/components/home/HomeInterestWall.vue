<script lang="ts" setup>
    import type { ProfileData } from "#shared/schemas/profile";

    defineProps<{
        interests: ProfileData["interests"];
    }>();

    const { t } = useI18n();
</script>

<template>
    <section
        v-if="interests.length"
        id="interests"
        class="home-section"
    >
        <header
            v-reveal
            class="reveal"
        >
            <span class="poster-kicker">05&emsp;{{ t("home.interests") }}</span>
            <h2 class="home-title">Interests</h2>
            <span class="count">
                <span>{{ interests.length }}</span>
            </span>
        </header>

        <ul>
            <li
                v-for="(interest, index) in interests"
                :key="interest.text"
                v-reveal="(index % 2) * 50"
                class="reveal"
            >
                <span
                    v-if="interest.icon"
                    aria-hidden="true"
                    >{{ interest.icon }}</span
                >
                <p>{{ interest.text }}</p>
            </li>
        </ul>
    </section>
</template>

<style scoped>
    #interests {
        padding-block: 6.25cqw 3.125cqw;
    }

    header {
        position: relative;
        isolation: isolate;
        margin: 0 12.5cqw 3.125cqw;
    }

    .count {
        position: absolute;
        isolation: isolate;
        right: 3.125cqw;
        bottom: 0;
        font: 680 9.375cqw/1 var(--font-display-sans);
        letter-spacing: -0.06em;
    }

    .count > span {
        display: block;
        padding-right: 0.1em;
        color: transparent;
        background: linear-gradient(to right, var(--poster-ink) 0.5em, var(--poster-dark) 0.5em)
            text;
    }

    .count::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: 0 -50vw -0.12em 0.5em;
        background: var(--poster-yellow);
    }

    ul {
        display: grid;
        grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
        column-gap: 6.25cqw;
        margin-inline: 12.5cqw 6.25cqw;
        isolation: isolate;
    }

    li {
        --reveal-x: -4cqw;
        --reveal-y: 0;
        position: relative;
        display: flex;
        gap: 0.875em;
        align-items: center;
        min-height: 6.25cqw;
        padding-block: 1em;
        font-size: clamp(1rem, 1.5cqw, 1.375rem);
        line-height: 1.5;
        font-weight: 550;
    }

    li span {
        flex: none;
        font-size: 1.35em;
    }

    li:nth-child(4n + 3),
    li:nth-child(4n) {
        padding-left: 6.25cqw;
    }

    li:nth-child(4n + 3)::before,
    li:nth-child(4n)::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: 0 -50vw 0 3.125cqw;
        background: var(--poster-sky);
    }

    li:nth-child(8n + 7)::before,
    li:nth-child(8n)::before {
        inset-inline: -50vw -3.125cqw;
        background: var(--poster-blue);
    }

    li:nth-child(8n + 7),
    li:nth-child(8n) {
        color: var(--poster-white);
    }

    li:nth-child(8n + 7) span,
    li:nth-child(8n) span {
        filter: brightness(2.7);
    }

    @media (min-width: 768px) {
        li:nth-child(4n + 3) {
            margin-right: -6.25cqw;
        }

        li:nth-child(4n) {
            padding-left: 3.125cqw;
        }

        li:nth-child(4n + 3)::before {
            right: -4.5cqw;
        }

        li:nth-child(4n)::before {
            left: -4.5cqw;
        }
    }

    @media (max-width: 767px) {
        #interests {
            padding-block: 12.5cqw 6.25cqw;
        }

        header {
            margin-inline: 6.25cqw;
            margin-bottom: 6.25cqw;
        }

        .count {
            font-size: 13cqw;
        }

        ul {
            grid-template-columns: 1fr;
            margin-inline: 6.25cqw;
        }

        li {
            min-height: 3rem;
            padding-block: 0.65em;
            font-size: 0.95rem;
        }

        li p {
            text-wrap: balance;
        }
    }

    li:nth-child(even) {
        --reveal-x: 4cqw;
    }

    @media (prefers-reduced-motion: no-preference) {
        header.is-revealed .count {
            --reveal-x: 7cqw;
            animation: slide-in 0.6s var(--ease-spring) backwards;
        }
    }
</style>
