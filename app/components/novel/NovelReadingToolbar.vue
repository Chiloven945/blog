<script lang="ts" setup>
    import NovelProgress from "./NovelProgress.vue";

    defineProps<{
        readingMode: boolean;
    }>();

    const emit = defineEmits<{
        "toggle-reading-mode": [];
    }>();

    const { t } = useI18n();
    const sheetOpen = ref(false);
</script>

<template>
    <!-- Desktop: compact corner controls. The trigger opens the settings
         panel; reading mode has its own quick toggle. -->
    <div
        class="novel-reading-controls fixed bottom-6 right-6 z-40 hidden items-center gap-2 lg:flex"
    >
        <UPopover
            :content="{ align: 'end', side: 'top' }"
            mode="click"
        >
            <UButton
                :aria-label="t('novel.reading.settings')"
                color="neutral"
                icon="i-lucide-sliders-horizontal"
                size="lg"
                square
                variant="outline"
            />
            <template #content>
                <div
                    class="max-h-(--reka-popover-content-available-height) w-80 overflow-y-auto overscroll-contain p-4"
                >
                    <NovelReadingSettings
                        :include-width="true"
                        :reading-mode="readingMode"
                        @toggle-reading-mode="emit('toggle-reading-mode')"
                    />
                </div>
            </template>
        </UPopover>

        <UButton
            :aria-label="readingMode ? t('novel.reading.exit') : t('novel.reading.readingMode')"
            :aria-pressed="readingMode"
            :color="readingMode ? 'primary' : 'neutral'"
            :icon="readingMode ? 'i-lucide-minimize-2' : 'i-lucide-maximize-2'"
            :variant="readingMode ? 'solid' : 'outline'"
            size="lg"
            square
            @click="emit('toggle-reading-mode')"
        />
    </div>

    <div
        class="novel-reading-controls fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-default bg-default px-4 pt-2 lg:contents"
    >
        <NovelProgress />

        <button
            :aria-label="readingMode ? t('novel.reading.exit') : t('novel.reading.readingMode')"
            :aria-pressed="readingMode"
            class="focus-ring flex size-11 items-center justify-center border border-default lg:hidden"
            type="button"
            @click="emit('toggle-reading-mode')"
        >
            <UIcon
                :name="readingMode ? 'i-lucide-minimize-2' : 'i-lucide-maximize-2'"
                class="size-5"
            />
        </button>

        <button
            :aria-label="t('novel.reading.settings')"
            class="focus-ring flex size-11 items-center justify-center border border-default lg:hidden"
            type="button"
            @click="sheetOpen = true"
        >
            <UIcon
                class="size-5"
                name="i-lucide-sliders-horizontal"
            />
        </button>
    </div>

    <USlideover
        v-model:open="sheetOpen"
        :description="t('novel.reading.settingsHint')"
        :title="t('novel.reading.settings')"
        side="bottom"
    >
        <template #body>
            <NovelReadingSettings
                :include-width="false"
                :reading-mode="readingMode"
                @toggle-reading-mode="emit('toggle-reading-mode')"
            />
        </template>
    </USlideover>
</template>
