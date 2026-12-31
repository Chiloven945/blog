<script lang="ts" setup>
    import type { ArchiveYearGroup } from "~/composables/useArchives";
    import ArchiveMonth from "./ArchiveMonth.vue";

    defineProps<{
        group: ArchiveYearGroup;
    }>();
</script>

<template>
    <section class="year">
        <h2
            v-reveal
            class="reveal"
        >
            <span>{{ group.year }}</span>
        </h2>
        <div>
            <ArchiveMonth
                v-for="month in group.months"
                :key="month.key"
                :month="month"
            />
        </div>
    </section>
</template>

<style scoped>
    .year {
        display: grid;
        grid-template-columns: 28% minmax(0, 1fr);
        gap: 6%;
        align-items: start;
        margin-block: clamp(3rem, 6vw, 5.5rem);
    }

    h2 {
        --reveal-x: -3rem;
        --reveal-y: 0;
        position: sticky;
        top: 6rem;
        isolation: isolate;
        width: max-content;
        padding-block: 0.3em;
        color: var(--poster-ink);
        font: 735 min(28cqw, clamp(3.75rem, 8.5vw, 7.25rem))/1 var(--font-display-sans);
        letter-spacing: -0.07em;
    }

    h2::before {
        content: "";
        position: absolute;
        inset: 0 28% 0 -50vw;
        z-index: -1;
        background: var(--poster-sky);
    }

    .year:nth-child(3n + 2) h2 {
        color: var(--poster-white);
    }

    .year:nth-child(3n + 2) h2::before {
        right: -0.35em;
        background: var(--poster-blue);
    }

    .year:nth-child(3n) h2::before {
        right: 49%;
        background: var(--poster-yellow);
    }

    .year:nth-child(3n) span {
        background: linear-gradient(to right, var(--poster-dark) 51%, var(--poster-ink) 51%);
        background-clip: text;
        color: transparent;
    }

    @container (width < 45rem) {
        .year {
            grid-template-columns: minmax(0, 1fr);
            gap: 1.5rem;
        }

        h2 {
            position: relative;
            top: auto;
        }
    }
</style>
