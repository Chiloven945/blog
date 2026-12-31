<script lang="ts" setup>
    import type { SettingsSection } from "~/composables/useSettingsModal";

    const props = withDefaults(
        defineProps<{
            variant?: "rail" | "strip";
        }>(),
        {
            variant: "rail",
        },
    );

    const { t } = useI18n();
    const { activeSection, setSection } = useSettingsModal();

    const categories: { key: SettingsSection; index: string }[] = [
        { key: "general", index: "01" },
        { key: "content", index: "02" },
        { key: "features", index: "03" },
    ];

    const items = computed(() =>
        categories.map((category) => ({
            value: category.key,
            label: t(`settings.categories.${category.key}`),
            index: category.index,
        })),
    );

    const isRail = computed(() => props.variant === "rail");

    const navUi = computed(() => ({
        root: "min-h-0 flex-1 items-stretch gap-0",
        list: isRail.value
            ? "w-48 max-w-[32%] shrink-0 flex-col gap-1 overflow-y-auto py-4 pr-3"
            : "shrink-0 p-0",
        indicator: "rounded-none shadow-none",
        trigger: isRail.value ? "w-full grow-0 justify-start py-3 pl-5" : "flex-1 px-1 py-3",
        content:
            "@container min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain p-[min(5vw,1.25rem)] sm:px-6",
    }));
</script>

<template>
    <UTabs
        :items="items"
        :model-value="activeSection"
        :orientation="isRail ? 'vertical' : 'horizontal'"
        :ui="navUi"
        variant="pill"
        @update:model-value="(value) => setSection(value as SettingsSection)"
    >
        <template #default="{ item }">
            <span
                :class="isRail ? 'flex-col items-start gap-0.5' : 'flex-row items-center gap-1.5'"
                class="flex"
            >
                <span class="hidden font-mono text-[0.65rem] tracking-[0.15em] sm:block">
                    {{ item.index }}
                </span>
                <span class="text-[min(.875rem,4.1vw)] font-medium">{{ item.label }}</span>
            </span>
        </template>

        <template #content="{ item }">
            <h3 class="section-label mb-1">{{ item.label }}</h3>
            <slot :name="item.value" />
        </template>
    </UTabs>
</template>

<style scoped>
    :deep([role="tab"]:focus-visible),
    :deep([role="tabpanel"]:focus-visible) {
        outline: 2px solid currentColor;
        outline-offset: -3px;
    }

    @container (width < 17rem) {
        :deep([role="tab"]) {
            padding-inline: 0.2rem;
            font-size: 5cqw;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        :deep([role="tabpanel"][data-state="active"]) {
            --reveal-x: 1.25rem;
            --reveal-y: 0;
            animation: poster-enter 0.32s var(--ease-out);
        }
    }
</style>
