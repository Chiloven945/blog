<script lang="ts" setup>
    import type { NavigationItem } from "#shared/types/navigation";

    const props = withDefaults(
        defineProps<{
            item: NavigationItem;
            active?: boolean;
            indicator?: boolean;
            variant?: "rail" | "dock" | "mobile" | "row";
        }>(),
        {
            active: false,
            indicator: false,
            variant: "rail",
        },
    );

    const { t } = useI18n();

    const base = "group relative flex items-center font-medium transition-ui focus-ring";

    const variantClass = computed(() => {
        switch (props.variant) {
            case "rail":
                return "size-10 justify-center rounded-sm";
            case "dock":
                return "h-10 min-w-0 grow justify-center gap-2 rounded-sm text-sm";
            case "row":
                return "w-full min-h-11 gap-3 rounded-sm px-3 py-2.5 text-sm";
            default:
                return "min-w-0 flex-1 flex-col gap-0.5 rounded-sm py-1.5 text-[min(.75rem,3.8vw)]";
        }
    });

    const stateClass = computed(() => {
        if (props.active) {
            return props.indicator ? "text-(--poster-white)" : "bg-primary text-inverted";
        }

        if (!props.item.available) {
            return "cursor-not-allowed text-dimmed";
        }

        return "text-muted hover:bg-elevated hover:text-highlighted";
    });

    const labelClass = computed(() => {
        switch (props.variant) {
            case "rail":
                return "sr-only";
            case "dock":
                return "dock-label";
            default:
                return "max-w-full truncate";
        }
    });
</script>

<template>
    <NuxtLink
        v-if="item.available"
        :aria-current="active ? 'page' : undefined"
        :aria-label="item.label"
        :class="[base, variantClass, stateClass, indicator && 'z-10']"
        :data-nav-key="item.key"
        :to="item.to"
    >
        <UIcon
            v-if="item.icon"
            :name="item.icon"
            class="size-5 shrink-0"
        />
        <span :class="labelClass">{{ item.label }}</span>
    </NuxtLink>

    <span
        v-else
        :aria-disabled="true"
        :aria-label="`${item.label} · ${t('common.comingSoon')}`"
        :class="[base, variantClass, stateClass, indicator && 'z-10']"
        :data-nav-key="item.key"
        :title="`${item.label} · ${t('common.comingSoon')}`"
    >
        <UIcon
            v-if="item.icon"
            :name="item.icon"
            class="size-5 shrink-0"
        />
        <span :class="labelClass">{{ item.label }}</span>
    </span>
</template>

<style scoped>
    @container (width < 51rem) {
        .dock-label {
            position: absolute;
            top: calc(100% + 0.5rem);
            z-index: 1;
            pointer-events: none;
            font-size: 0.75rem;
            padding: 0.25rem 0.5rem;
            white-space: nowrap;
            color: var(--poster-ink);
            background: var(--poster-paper);
            border: 1px solid var(--poster-line);
            opacity: 0;
            transition: opacity var(--duration-base);
        }

        :is(:hover, :focus-visible) > .dock-label {
            opacity: 1;
        }
    }
</style>
