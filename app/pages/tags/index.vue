<script lang="ts" setup>
    import TagTile from "~/components/taxonomy/TagTile.vue";
    import { hashString, stratifiedShuffle } from "~/utils/shuffle";
    import { tagTier, tagTierCount } from "~/utils/tag-tiles";

    const { t, locale } = useI18n();
    const { tags } = await useTagIndex();

    // Stable per-locale shuffle: seeded so server render and hydration match,
    // stratified so the large bricks spread across the mosaic.
    const orderedTags = computed(() =>
        stratifiedShuffle(
            tags.value,
            (tag) => tagTier(tag.count),
            tagTierCount,
            hashString(`tags:${locale.value}`),
        ),
    );

    usePageMeta({
        title: () => t("tags.title"),
        description: () => t("tags.description"),
    });
</script>

<template>
    <div class="@container">
        <AppPageBanner section="tags" />

        <ul
            v-if="orderedTags.length"
            class="tag-mosaic mt-10"
        >
            <TagTile
                v-for="(tag, index) in orderedTags"
                :key="tag.key"
                :index="index"
                :tag="tag"
            />
        </ul>

        <div
            v-else
            class="empty-panel mt-10"
        >
            <p class="section-label justify-center">{{ t("tags.emptyEyebrow") }}</p>
            <p class="mt-3 text-lg font-bold text-highlighted">{{ t("tags.empty") }}</p>
            <p class="mt-2 text-sm text-muted">{{ t("tags.emptyDescription") }}</p>
        </div>
    </div>
</template>
