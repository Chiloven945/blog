<script lang="ts" setup>
    import type { ArticleSource } from "#shared/types/article";
    import ArticleNotice from "./ArticleNotice.vue";
    import ArticleNoticeMarkdown from "./ArticleNoticeMarkdown.vue";

    const props = defineProps<{
        source: ArticleSource;
    }>();

    const { t } = useI18n();

    const title = computed(() => props.source.title || props.source.url);
    const authors = computed(() => props.source.authors ?? []);
    const note = computed(() => props.source.note?.trim());
</script>

<template>
    <ArticleNotice
        v-if="title || authors.length || note"
        :label="t('articles.source')"
        class="source-notice"
    >
        <p
            v-if="title"
            class="font-semibold"
        >
            <a
                v-if="source.url"
                :href="source.url"
                class="link"
                rel="noopener noreferrer"
                target="_blank"
            >
                {{ title }}
            </a>
            <span v-else>{{ title }}</span>
        </p>

        <p
            v-if="authors.length"
            class="mt-0.5 text-xs text-muted"
        >
            {{ t("articles.sourceAuthors") }}: {{ authors.join(", ") }}
        </p>

        <ArticleNoticeMarkdown
            v-if="note"
            :value="note"
            class="mt-1 text-xs text-muted"
        />
    </ArticleNotice>
</template>
