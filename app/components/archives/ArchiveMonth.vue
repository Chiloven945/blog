<script lang="ts" setup>
    import type { ArchiveMonthGroup } from "~/composables/useArchives";
    import ArchiveItem from "./ArchiveItem.vue";

    defineProps<{
        month: ArchiveMonthGroup;
    }>();
</script>

<template>
    <div
        v-reveal
        class="month reveal"
    >
        <h3 class="section-label">{{ month.label }}</h3>
        <ul>
            <ArchiveItem
                v-for="post in month.posts"
                :key="post.path"
                :post="post"
            />
        </ul>
    </div>
</template>

<style scoped>
    .month {
        --reveal-x: 2rem;
        --reveal-y: 0;
        display: grid;
        grid-template-columns: clamp(4.25rem, 8vw, 7rem) minmax(0, 1fr);
        border-top: 1px solid var(--poster-line);
    }

    .month:last-child {
        border-bottom: 1px solid var(--poster-line);
    }

    h3 {
        align-self: start;
        gap: 0.4em;
        padding-top: 1.55rem;
        color: var(--poster-ink);
    }

    h3::before {
        width: 0.72em;
    }

    @container (18rem <= width < 28rem) {
        .month {
            grid-template-columns: 3.625rem minmax(0, 1fr);
        }

        h3 {
            padding-top: 1.375rem;
        }
    }

    @container (width < 18rem) {
        .month {
            grid-template-columns: minmax(0, 1fr);
        }

        h3 {
            padding-top: 1rem;
        }
    }
</style>
