<script lang="ts" setup>
    import type { ProfileData } from "#shared/schemas/profile";

    const props = defineProps<{
        trying: ProfileData["trying"];
        notes: ProfileData["notes"];
    }>();

    const { t } = useI18n();

    const noteRefs = computed(() => [
        ...new Set(
            props.trying
                .map((item) => item.note)
                .filter((id): id is string => !!id && !!props.notes[id]),
        ),
    ]);
</script>

<template>
    <section
        v-if="trying.length"
        id="process"
        class="home-section"
    >
        <header
            v-reveal
            class="reveal"
        >
            <span class="poster-kicker">06&emsp;{{ t("home.trying") }}</span>
            <h2 class="home-title">Trying</h2>
        </header>
        <div>
            <ol>
                <li
                    v-for="(item, index) in trying"
                    :key="item.text"
                    v-reveal="(index % 4) * 40"
                    class="reveal"
                >
                    <span
                        aria-hidden="true"
                        class="number"
                        >{{ String(index + 1).padStart(2, "0") }}</span
                    >
                    <span
                        v-if="item.icon"
                        aria-hidden="true"
                        >{{ item.icon }}</span
                    >
                    <p>
                        <span :class="{ 'line-through': item.struck }">{{ item.text }}</span>
                        <sup v-if="item.note && notes[item.note]">{{
                            noteRefs.indexOf(item.note) + 1
                        }}</sup>
                    </p>
                </li>
            </ol>
            <p
                v-for="(id, index) in noteRefs"
                :key="id"
                class="note"
            >
                <sup>{{ index + 1 }}</sup> {{ notes[id] }}
            </p>
        </div>
    </section>
</template>

<style scoped>
    #process {
        --number-width: 6.25cqw;
        display: grid;
        grid-template-columns: minmax(0, 1fr) 37.5cqw;
        gap: 6.25cqw;
        padding: 6.25cqw 0 6.25cqw 12.5cqw;
    }

    header {
        --reveal-x: 6.25cqw;
        --reveal-y: 0;
        position: sticky;
        top: max(7rem, 15vh);
        grid-area: 1 / 2;
        align-self: start;
        margin-top: 3.125cqw;
        padding: 6.25cqw 0 6.25cqw 4.6875cqw;
        color: var(--poster-white);
        isolation: isolate;
    }

    header::before,
    header::after {
        content: "";
        position: absolute;
        z-index: -1;
    }

    header::before {
        inset: 0 -50vw 0 0;
        background: var(--poster-navy);
    }

    header::after {
        left: 18.75cqw;
        bottom: -6.25cqw;
        width: 12.5cqw;
        height: 9.375cqw;
        background: var(--poster-yellow);
    }

    h2 {
        margin-top: 1.5cqw;
        font-family: var(--font-display-serif);
        font-size: 8cqw;
        font-weight: 500;
        letter-spacing: -0.04em;
    }

    ol {
        position: relative;
        isolation: isolate;
        border-block: 1px solid var(--poster-line);
    }

    ol::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: -1px calc(100% - var(--number-width)) -1px -50vw;
        background: var(--poster-sky);
    }

    li {
        display: flex;
        align-items: baseline;
        gap: 0.85em;
        padding-block: 0.95em;
        font-size: clamp(1rem, 1.62cqw, 1.5rem);
        font-weight: 550;
        line-height: 1.5;
    }

    li + li {
        border-top: 1px solid var(--poster-line);
    }

    .number {
        flex: none;
        width: var(--number-width);
        font: 520 1.2em/1 var(--font-display-serif);
        letter-spacing: -0.04em;
    }

    sup {
        font-family: var(--font-mono);
        margin-inline: 0.25em;
    }

    .note {
        margin-left: var(--number-width);
        font-size: clamp(0.8125rem, 1.2cqw, 1rem);
        margin-top: 0.8em;
    }

    @media (max-width: 767px) {
        #process {
            --number-width: 12.5cqw;
            display: block;
            padding: 6.25cqw 6.25cqw 12.5cqw;
        }

        header {
            position: relative;
            top: auto;
            margin: 0 0 12.5cqw 18.75cqw;
            padding: 6.25cqw;
        }

        header::after {
            left: 50cqw;
            width: 18.75cqw;
        }

        h2 {
            font-size: 13cqw;
        }

        li {
            font-size: 0.95rem;
            gap: 0.5em;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        header.is-revealed::after {
            --reveal-x: 0;
            --reveal-y: -6.25cqw;
            animation: slide-in 0.52s var(--ease-spring) 0.12s backwards;
        }
    }
</style>
