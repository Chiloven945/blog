<script lang="ts" setup>
    defineProps<{ label: string }>();
</script>

<template>
    <aside
        :aria-label="label"
        class="article-notice text-sm"
    >
        <p class="section-label">{{ label }}</p>
        <div class="grid min-w-0 gap-1">
            <slot />
        </div>
    </aside>
</template>

<style scoped>
    .article-notice {
        display: grid;
        gap: 0.25rem 1.5rem;
        width: fit-content;
        max-width: 100%;
        padding: 1rem 1.5rem;
        background: var(--ui-bg-elevated);
        overflow-wrap: anywhere;
    }

    .section-label {
        align-self: start;
        width: fit-content;
        background: var(--poster-yellow);
        color: var(--poster-dark);
        padding: 0.375rem 0.625rem;
        margin: -0.125rem 0 0.375rem -2rem;
    }

    .section-label::before {
        content: none;
    }

    @media (min-width: 640px) {
        .article-notice {
            grid-template-columns: auto minmax(0, 1fr);
        }
    }
</style>
