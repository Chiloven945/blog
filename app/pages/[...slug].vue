<script lang="ts" setup>
    const route = useRoute();
    const { t } = useI18n();

    const active = useActiveContentCollection();
    const collection = computed(() => active.value.pages);
    const path = computed(() => route.path);

    const { data: page } = await useAsyncData(
        () => `page-${collection.value}-${path.value}`,
        () => queryCollection(collection.value).path(path.value).first(),
    );

    if (!page.value) {
        throw createError({ statusCode: 404, message: t("error.pageNotFound") });
    }

    usePageMeta({
        title: () => page.value?.title,
        description: () => page.value?.description,
        image: () => page.value?.cover,
    });
</script>

<template>
    <article v-if="page">
        <AppPageBanner
            :description="page.description"
            :title="page.title"
        />
        <div class="mx-auto mt-10 max-w-3xl">
            <PostCover
                v-if="page.cover"
                :alt="page.coverAlt || page.title"
                :src="page.cover"
            />

            <div class="post-body post-body--editorial mt-8">
                <ContentRenderer :value="page" />
            </div>
        </div>
    </article>
</template>
