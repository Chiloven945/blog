<script lang="ts" setup>
    import SettingsCategoryNav from "./SettingsCategoryNav.vue";
    import SettingsLanguage from "./SettingsLanguage.vue";
    import SettingsColorMode from "./SettingsColorMode.vue";
    import SettingsNsfw from "./SettingsNsfw.vue";
    import SettingsNovelReading from "./SettingsNovelReading.vue";

    const { t } = useI18n();
    const route = useRoute();
    const isMobile = useMediaQuery("(max-width: 767px)");
    const { isOpen, close } = useSettingsModal();

    // Close on route changes (e.g. a language switch) so modal state does not
    // survive a full localized navigation.
    watch(
        () => route.fullPath,
        () => {
            if (isOpen.value) {
                close();
            }
        },
    );

    const modalUi = computed(() => ({
        content: isMobile.value
            ? "rounded-none shadow-none"
            : "h-[min(42rem,82vh)] max-w-5xl rounded-none shadow-none",
    }));
</script>

<template>
    <UModal
        v-model:open="isOpen"
        :description="t('settings.subtitle')"
        :fullscreen="isMobile"
        :title="t('settings.title')"
        :ui="modalUi"
    >
        <template #content>
            <div class="flex min-h-0 flex-1 flex-col">
                <header
                    class="panel-heading flex items-center justify-between gap-2 px-[min(5vw,1.25rem)] py-4"
                >
                    <div>
                        <p class="font-mono text-[min(.75rem,3.75vw)] tracking-[0.2em] uppercase">
                            {{ t("settings.eyebrow") }}
                        </p>
                        <h2
                            class="mt-1 text-[min(1.875rem,9vw)] leading-tight font-bold text-inherit"
                        >
                            {{ t("settings.title") }}
                        </h2>
                    </div>

                    <UButton
                        :aria-label="t('settings.close')"
                        class="panel-close"
                        color="neutral"
                        icon="i-lucide-x"
                        variant="ghost"
                        @click="close()"
                    />
                </header>

                <SettingsCategoryNav :variant="isMobile ? 'strip' : 'rail'">
                    <template #general>
                        <SettingsLanguage />
                        <SettingsColorMode />
                    </template>
                    <template #content>
                        <SettingsNsfw />
                    </template>
                    <template #features>
                        <SettingsNovelReading />
                    </template>
                </SettingsCategoryNav>
            </div>
        </template>
    </UModal>
</template>

<style scoped>
    @media (max-height: 25rem) {
        .panel-heading {
            padding-block: 0.5rem;
        }

        .panel-heading p {
            display: none;
        }
    }
</style>
