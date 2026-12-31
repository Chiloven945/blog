<script lang="ts" setup>
    import type { ProfileData } from "#shared/schemas/profile";
    import { siteConfig } from "#shared/config/site";

    const props = defineProps<{
        profile: ProfileData;
    }>();

    const motto = computed(() => props.profile.motto.split(/(?<=，)/u));
</script>

<template>
    <section
        id="identity"
        v-reveal
        class="home-section hero"
    >
        <div
            aria-hidden="true"
            class="sky"
        />
        <div
            aria-hidden="true"
            class="band"
        />
        <div class="poster-kicker imprint">
            <span>{{ siteConfig.shortName }}</span>
            <span>Personal Space</span>
        </div>

        <h1
            :aria-label="siteConfig.shortName"
            class="signature"
        >
            <span>CHI</span>
            <span>LOV</span>
            <span>EN</span>
        </h1>

        <NuxtImg
            :alt="siteConfig.author"
            class="portrait"
            fetchpriority="high"
            format="webp"
            height="432"
            loading="eager"
            sizes="400:38vw 661:28vw lg:28vw 2xl:432px"
            src="/images/avatar/avatar.png"
            width="432"
        />

        <div
            aria-hidden="true"
            class="tab"
        />
        <span class="mark">{{ siteConfig.mark }}</span>
        <span class="poster-kicker year">Since {{ siteConfig.since }}</span>
        <p
            class="motto font-display-serif"
            lang="zh-Hant"
        >
            <span
                v-for="(line, index) in motto"
                :key="index"
                >{{ line }}</span
            >
        </p>
    </section>
</template>

<style scoped>
    .hero {
        padding-block: 40.4cqw 9.375cqw;
        min-height: 56.25cqw;
    }

    .hero::before,
    .hero::after,
    .hero > :not(.motto),
    .signature span {
        position: absolute;
    }

    .hero::before,
    .hero::after {
        content: "";
        background: var(--poster-navy);
    }

    .hero::before {
        inset: -6rem 9.375% calc(100% - 12.5cqw) 65.625%;
    }

    .sky {
        inset: 12.5cqw -50vw auto 53.125%;
        height: 25cqw;
        background: var(--poster-sky);
    }

    .band {
        inset: 18.75cqw 37.5% auto -50vw;
        height: 15.625cqw;
        background: var(--poster-blue);
    }

    .hero::after {
        top: 28.125cqw;
        left: 15.625%;
        width: 25%;
        height: 21.875cqw;
        z-index: 1;
    }

    .imprint {
        display: flex;
        gap: 1.8em;
        left: 12.5%;
        top: 2.3cqw;
    }

    .signature,
    .mark {
        font: 750 15.5cqw/0.84 var(--font-display-sans);
        letter-spacing: -0.055em;
    }

    .signature {
        inset: 0;
        z-index: 2;
        pointer-events: none;
    }

    .signature span {
        pointer-events: auto;
    }

    .signature span:nth-child(1) {
        left: 11.83%;
        top: 4.88cqw;
    }

    .signature span:nth-child(2) {
        left: 24.04%;
        top: 19.3cqw;
        color: var(--poster-white);
    }

    .signature span:nth-child(3) {
        left: 17.82%;
        top: 32.9cqw;
        color: var(--poster-white);
    }

    .portrait {
        left: 56.25%;
        top: 6.25cqw;
        width: 28.125%;
        height: auto;
        aspect-ratio: 1;
        object-fit: cover;
    }

    .tab {
        inset: 31.25cqw -50vw auto 75%;
        height: 21.875cqw;
        background: var(--poster-yellow);
    }

    .mark {
        left: 68.2%;
        top: 38.25cqw;
        font-size: 13.8cqw;
        font-weight: 695;
        background: linear-gradient(to right, var(--poster-ink) 6.8cqw, var(--poster-dark) 6.8cqw);
        background-clip: text;
        color: transparent;
    }

    .year {
        left: 93.75%;
        top: 15.625cqw;
        writing-mode: vertical-rl;
    }

    .motto {
        width: fit-content;
        margin-inline: 43.75% 31.25%;
        text-align: end;
        font-size: 2.1cqw;
        font-weight: 480;
        line-height: 1.52;
        letter-spacing: 0.045em;
    }

    .motto span {
        display: block;
    }

    @media (max-width: 660px) {
        .hero {
            padding-block: 118.75cqw 3.125cqw;
            min-height: 137.5cqw;
        }

        .hero::before {
            left: 75%;
            right: 12.5%;
            bottom: calc(100% - 25cqw);
        }

        .sky {
            left: 62.5%;
            top: 25cqw;
            height: 62.5cqw;
        }

        .band {
            top: 31.25cqw;
            right: 12.5%;
            height: 28.125cqw;
        }

        .hero::after {
            left: 6.25%;
            top: 50cqw;
            width: 50%;
            height: 37.5cqw;
            z-index: 0;
        }

        .portrait,
        .tab,
        .mark {
            z-index: 1;
        }

        .imprint {
            top: 4.15cqw;
            left: 6.25%;
            gap: 1em;
            font-size: clamp(0.625rem, 2.6cqw, 0.8125rem);
        }

        .signature {
            font-size: 27.15cqw;
        }

        .signature span:nth-child(1) {
            left: 5.1%;
            top: 9.4cqw;
        }

        .signature span:nth-child(2) {
            left: 23.2%;
            top: 33.7cqw;
        }

        .signature span:nth-child(3) {
            left: 10.8%;
            top: 59.375cqw;
        }

        .portrait {
            top: 59.375cqw;
            left: 53.125%;
            width: 37.5%;
        }

        .tab {
            left: 62.5%;
            top: 93.75cqw;
        }

        .mark {
            left: 49.5%;
            top: 98.2cqw;
            font-size: 19cqw;
            background-image: linear-gradient(
                to right,
                var(--poster-ink) 13cqw,
                var(--poster-dark) 13cqw
            );
        }

        .year {
            left: 6.25%;
            top: 100cqw;
            writing-mode: horizontal-tb;
        }

        .motto {
            margin-inline: 12.5% 6.25%;
            font-size: 5.05cqw;
            line-height: 1.48;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        .hero::before {
            animation: drop-in 580ms var(--ease-out) backwards;
        }

        .sky,
        .band,
        .tab,
        .mark {
            --reveal-x: 24cqw;
            --start: 40ms;
            animation: slide-in var(--duration-art) var(--ease-out) var(--start) backwards;
        }

        .band {
            --reveal-x: -16cqw;
            --start: 0ms;
        }

        .tab,
        .mark {
            --reveal-x: 7cqw;
            --start: 155ms;
        }

        .hero::after {
            --reveal-y: 3cqw;
            animation: slide-in 600ms var(--ease-spring) 105ms backwards;
        }

        .signature span {
            --reveal-x: -4.5cqw;
            animation: slide-in 610ms var(--ease-spring) backwards;
            transition: transform 0.48s var(--ease-spring);
        }

        .signature span:nth-child(2) {
            --reveal-x: -14cqw;
            animation-delay: 85ms;
            animation-timing-function: var(--ease-out);
        }

        .signature span:nth-child(3) {
            --reveal-x: -1.75cqw;
            --reveal-y: 2.5cqw;
            animation-delay: 165ms;
        }

        .portrait {
            --reveal-y: -4cqw;
            animation: slide-in 660ms var(--ease-spring) 60ms backwards;
            transition: transform 0.55s var(--ease-spring);
        }

        .motto span {
            --reveal-y: 0.8em;
            animation: poster-enter 560ms var(--ease-out) 235ms backwards;
        }

        .motto span + span {
            animation-delay: 320ms;
        }

        .hero.is-queued:not(.is-revealed) {
            &::before,
            &::after,
            > *,
            .signature span,
            .motto span {
                animation: none;
            }
        }

        @supports (animation-timeline: view()) {
            .hero {
                view-timeline-name: --hero;
            }

            .sky,
            .band,
            .tab,
            .mark {
                animation:
                    slide-in var(--duration-art) var(--ease-out) var(--start) backwards,
                    float-out linear both;
                animation-timeline: auto, --hero;
                animation-range:
                    normal,
                    exit-crossing 0% exit-crossing 88%;
            }

            .band {
                --drift: -7cqw;
            }

            .sky {
                --drift: 12cqw;
            }

            .tab,
            .mark {
                --drift: 3cqw;
            }
        }
    }

    @keyframes float-out {
        to {
            transform: translateX(var(--drift));
        }
    }

    @media (hover: hover) and (prefers-reduced-motion: no-preference) {
        .signature span:hover {
            transform: translateX(0.14ch);
        }

        .portrait:hover {
            transform: translate(-2%, -2%) scale(1.035);
        }
    }
</style>
