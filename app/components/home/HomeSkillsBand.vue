<script lang="ts" setup>
    import type { ProfileData } from "#shared/schemas/profile";

    const props = defineProps<{
        skills: ProfileData["skills"];
    }>();

    const { t } = useI18n();
    const image = useTemplateRef<HTMLImageElement>("image");
    const failed = ref(false);
    const pending = ref(false);
    const tools = computed(() => {
        const query = new URLSearchParams(props.skills.image.split("?")[1]);
        return query.get("i")?.split(",") ?? [];
    });

    onMounted(() => {
        if (!image.value) return;

        pending.value = !image.value.complete;
        failed.value = image.value.complete && !image.value.naturalWidth;
    });
</script>

<template>
    <section
        id="tools"
        aria-labelledby="tools-title"
        class="home-section tools"
    >
        <header
            v-reveal
            class="reveal"
        >
            <span class="poster-kicker">08&emsp;{{ t("home.tools") }}</span>
            <h2
                id="tools-title"
                class="home-title"
            >
                Tools
            </h2>
            <p
                v-if="skills.description"
                class="mt-5"
            >
                {{ skills.description }}
            </p>
        </header>
        <div
            v-reveal
            class="toolbox reveal"
        >
            <div
                v-if="skills.image && !failed"
                class="plate"
            >
                <img
                    ref="image"
                    :alt="tools.join(', ') || t('home.tools')"
                    :src="skills.image"
                    class="w-full"
                    height="2356"
                    loading="lazy"
                    width="3556"
                    @error="failed = true"
                    @load="pending = false"
                />
                <div
                    v-if="pending"
                    aria-hidden="true"
                    class="loading"
                >
                    <span />
                    <span />
                    <span />
                </div>
            </div>
            <details v-else-if="tools.length">
                <summary class="cursor-pointer py-3 font-semibold">
                    {{ t("home.tools") }} ({{ tools.length }})
                </summary>
                <p class="font-mono text-sm">{{ tools.join(" · ") }}</p>
            </details>
            <p v-else>{{ t("home.tools") }}</p>
        </div>
    </section>
</template>

<style scoped>
    .tools {
        display: grid;
        grid-template-columns: 43.75cqw 31.25cqw;
        align-items: center;
        gap: 6.25cqw;
        padding-inline: 12.5cqw 6.25cqw;
        color: var(--poster-white);
    }

    .tools::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: 3.125cqw -50vw -3.125cqw 50%;
        background: var(--poster-blue);
    }

    .tools::after {
        content: "";
        position: absolute;
        inset: 0 -50vw auto 87.5%;
        height: 6.25cqw;
        background: var(--poster-yellow);
    }

    header {
        --reveal-x: 3.125cqw;
        --reveal-y: 0;
        padding-top: 6.25cqw;
        font-size: clamp(1rem, 1.45cqw, 1.25rem);
    }

    .toolbox {
        --reveal-x: -6.25cqw;
        --reveal-y: 0;
        order: -1;
        margin-left: -50vw;
        padding: 3.125cqw 3.125cqw 3.125cqw 50vw;
        background: var(--poster-navy);
    }

    .plate {
        grid-template-columns: minmax(0, 1fr);
        display: grid;
        place-items: center;
    }

    .plate > * {
        grid-area: 1 / 1;
    }

    .loading {
        display: flex;
        gap: 0.35em;
        font-size: clamp(1rem, 2cqw, 2rem);
    }

    .loading span {
        width: 1em;
        height: 1em;
        background: var(--poster-blue);
    }

    .loading span:nth-child(2) {
        background: var(--poster-yellow);
        animation-delay: 0.12s;
    }

    .loading span:last-child {
        background: var(--poster-white);
        animation-delay: 0.24s;
    }

    @media (prefers-reduced-motion: no-preference) {
        .toolbox.is-revealed .loading span {
            animation-name: lift;
            animation-duration: 0.9s;
            animation-iteration-count: 4;
        }
    }

    @keyframes lift {
        35% {
            translate: 0 -60%;
        }
        70% {
            translate: 0;
        }
    }

    details:not([open]) {
        aspect-ratio: 3556 / 2356;
        align-content: center;
    }

    @media (max-width: 767px) {
        .tools {
            grid-template-columns: 1fr;
        }

        .tools::before {
            inset: 0 -50vw 12.5cqw 6.25cqw;
        }

        .tools::after {
            top: -3.125cqw;
        }

        .toolbox {
            order: 0;
            margin-left: -12.5cqw;
            padding: 6.25cqw;
        }
    }
</style>
