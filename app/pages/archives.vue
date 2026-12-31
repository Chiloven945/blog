<script lang="ts" setup>
    import ArchiveYear from "~/components/archives/ArchiveYear.vue";

    const { t } = useI18n();

    const { years } = await useArchives();

    usePageMeta({
        title: () => t("archives.title"),
        description: () => t("archives.description"),
    });
</script>

<template>
    <div>
        <AppPageBanner section="archives" />

        <div
            v-if="years.length"
            class="@container"
        >
            <ArchiveYear
                v-for="group in years"
                :key="group.year"
                :group="group"
            />
        </div>

        <div
            v-else
            class="empty-panel mt-10"
        >
            <p class="section-label justify-center">{{ t("archives.emptyEyebrow") }}</p>
            <p class="mt-3 text-lg font-bold text-highlighted">{{ t("archives.empty") }}</p>
        </div>
    </div>
</template>
