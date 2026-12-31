<script lang="ts" setup>
    import type { ArticleSource } from "#shared/types/article";

    const props = defineProps<{
        source: ArticleSource;
    }>();

    const { t } = useI18n();

    const authors = computed(() => props.source.authors ?? []);
</script>

<template>
    <aside class="source-notice text-sm">
        <p class="section-label">
            {{ t("articles.source") }}
        </p>

        <p class="font-semibold">
            <a
                v-if="source.url"
                :href="source.url"
                class="link"
                rel="noopener noreferrer"
                target="_blank"
            >
                {{ source.title || source.url }}
            </a>
            <span v-else>{{ source.title }}</span>
        </p>

        <p
            v-if="authors.length"
            class="mt-0.5 text-xs text-muted"
        >
            {{ t("articles.sourceAuthors") }}: {{ authors.join(", ") }}
        </p>

        <p
            v-if="source.note"
            class="mt-1 text-xs text-muted"
        >
            {{ source.note }}
        </p>
    </aside>
</template>

<style scoped>
    .source-notice {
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
        .section-label {
            grid-row: 1 / span 3;
        }

        .source-notice > :not(.section-label) {
            grid-column: 2;
        }
    }
</style>
