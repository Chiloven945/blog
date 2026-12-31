<script lang="ts" setup>
    import ArticleIndexRow from "~/components/article/ArticleIndexRow.vue";
    import NovelCard from "~/components/novel/NovelCard.vue";
    import { decodeTaxonomyParam } from "#shared/utils/taxonomy";

    const route = useRoute();
    const localePath = useLocalePath();
    const { t } = useI18n();

    const { tags, tagEntries } = await useTagIndex();

    const key = computed(() => decodeTaxonomyParam(String(route.params.tag ?? "")));
    const tag = computed(() => tags.value.find((item) => item.key === key.value) ?? null);
    const label = computed(
        () => tag.value?.label ?? decodeURIComponent(String(route.params.tag ?? "")),
    );
    const entries = computed(() => tagEntries(key.value));
    const hasEntries = computed(
        () => entries.value.articles.length > 0 || entries.value.novels.length > 0,
    );

    // A tag that only exists in opt-in NSFW content resolves here while the
    // preference is off, so it renders an empty state instead of a hard 404 and
    // must not be indexed.
    usePageMeta({
        title: () => `#${label.value}`,
        description: () => t("tags.description"),
        robots: () => (hasEntries.value ? undefined : "noindex, nofollow, noarchive"),
    });
</script>

<template>
    <div>
        <AppPageBanner
            :description="t('tags.entries', { count: tag?.count ?? 0 })"
            :title="`#${label}`"
            section="tags"
        >
            <template #label>
                <NuxtLink
                    :to="localePath('/tags')"
                    class="tap-target inline-flex items-center gap-2 text-inherit"
                >
                    <AppLinkArrow
                        back
                        horizontal
                    />
                    {{ t("tags.backToTags") }}
                </NuxtLink>
            </template>
        </AppPageBanner>

        <section
            v-if="entries.articles.length"
            class="mt-12"
        >
            <h2 class="section-label">
                {{ t("tags.articles") }}&emsp;{{ entries.articles.length }}
            </h2>

            <ol class="mt-4">
                <ArticleIndexRow
                    v-for="(article, index) in entries.articles"
                    :key="article.path"
                    :article="article"
                    :index="index"
                />
            </ol>
        </section>

        <section
            v-if="entries.novels.length"
            class="mt-14"
        >
            <h2 class="section-label">{{ t("tags.novels") }}&emsp;{{ entries.novels.length }}</h2>

            <div class="mt-4">
                <NovelCard
                    v-for="(novel, index) in entries.novels"
                    :key="novel.path"
                    :index="index"
                    :novel="novel"
                />
            </div>
        </section>

        <div
            v-if="!hasEntries"
            class="empty-panel mt-10"
        >
            <p class="section-label justify-center">{{ t("tags.emptyEyebrow") }}</p>
            <p class="mt-3 text-lg font-bold text-highlighted">{{ t("tags.empty") }}</p>
            <p class="mt-2 text-sm text-muted">{{ t("tags.emptyDescription") }}</p>
        </div>
    </div>
</template>
