<script lang="ts" setup>
    import type { ProfileData } from "#shared/schemas/profile";

    defineProps<{
        facts: ProfileData["facts"];
        languages: ProfileData["languages"];
    }>();

    const { t } = useI18n();
</script>

<template>
    <section
        id="facts"
        class="home-section facts"
    >
        <div
            v-reveal
            class="profile reveal"
        >
            <span class="poster-kicker">02&emsp;{{ t("home.facts") }}</span>
            <h2 class="home-title">FYI</h2>
            <ul>
                <li
                    v-for="fact in facts"
                    :key="fact.text"
                >
                    <span aria-hidden="true">{{ fact.icon }}</span>
                    {{ fact.text }}
                </li>
            </ul>
        </div>
        <div class="languages">
            <h3 class="poster-kicker">{{ t("home.languages") }}</h3>
            <dl>
                <div
                    v-for="(language, index) in languages"
                    :key="language.name"
                    v-reveal="index * 40"
                    class="reveal"
                >
                    <dt>{{ language.name }}</dt>
                    <dd class="font-mono">{{ language.level }}</dd>
                </div>
            </dl>
        </div>
    </section>
</template>

<style scoped>
    .facts {
        display: grid;
        grid-template-columns: 50% 31.25%;
        align-items: center;
        gap: 12.5%;
        padding-bottom: 3.125cqw;
    }

    .profile {
        --reveal-x: -7cqw;
        --reveal-y: 0;
        position: relative;
        padding: 3.125cqw 5cqw 4.7cqw 12.5cqw;
        color: var(--poster-white);
    }

    .profile::before,
    .profile::after {
        content: "";
        position: absolute;
        z-index: -1;
    }

    .profile::before {
        inset: 0 0 0 -50vw;
        background: var(--poster-blue);
    }

    .profile::after {
        left: 43.75cqw;
        top: 6.25cqw;
        width: 12.5cqw;
        height: 6.25cqw;
        background: var(--poster-yellow);
    }

    .home-title {
        margin: 1.5cqw 0 3.125cqw;
        font-size: 8.25cqw;
    }

    ul {
        position: relative;
    }

    ul::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: -0.9rem calc(100% - 3.125cqw) -0.9rem -50vw;
        background: var(--poster-sky);
    }

    li {
        display: grid;
        grid-template-columns: 3.125cqw 1fr;
        gap: 1.5cqw;
        align-items: baseline;
        font-weight: 520;
        font-size: clamp(1rem, 1.55cqw, 1.5rem);
        line-height: 1.5;
        text-wrap: balance;
    }

    li + li {
        margin-top: 0.7em;
    }

    .languages {
        padding-top: 3.125cqw;
    }

    dl {
        margin-top: 1.5rem;
    }

    dl > div {
        --reveal-x: 2rem;
        --reveal-y: 0;
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 1rem;
        padding-block: 0.65em;
        border-top: 1px solid var(--poster-line);
    }

    dt {
        font-size: clamp(1.125rem, 1.75cqw, 1.625rem);
        font-weight: 625;
    }

    dd {
        font-size: clamp(0.8125rem, 1.15cqw, 1rem);
    }

    @media (max-width: 767px) {
        .facts {
            display: block;
        }

        .profile {
            width: 87.5%;
            padding: 6.25cqw 6.25cqw 9.375cqw;
        }

        .home-title {
            font-size: 14cqw;
            margin-block: 3.125cqw 6.25cqw;
        }

        .profile::after {
            inset: 9.375cqw -25cqw auto 75cqw;
            width: auto;
            height: 12.5cqw;
        }

        ul::before {
            right: calc(100% - 9.375cqw);
        }

        li {
            grid-template-columns: 9.375cqw 1fr;
            gap: 3.125cqw;
        }

        .languages {
            margin-left: 18.75cqw;
            width: 75cqw;
            padding-top: 9.375cqw;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        .profile.is-revealed::after {
            --reveal-x: 9cqw;
            animation: slide-in 0.65s var(--ease-spring) 0.1s backwards;
        }
    }
</style>
