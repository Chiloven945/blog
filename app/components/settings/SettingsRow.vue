<script lang="ts" setup>
    withDefaults(
        defineProps<{
            label: string;
            description: string;
            disabled?: boolean;
        }>(),
        {
            disabled: false,
        },
    );
</script>

<template>
    <div
        class="flex flex-col gap-2 border-b border-default py-4 last:border-b-0 @min-[30rem]:flex-row @min-[30rem]:items-center @min-[30rem]:justify-between @min-[30rem]:gap-6"
    >
        <div
            :class="disabled ? 'opacity-50' : undefined"
            class="min-w-0"
        >
            <p class="text-sm font-medium text-highlighted">{{ label }}</p>
            <p class="mt-0.5 text-sm/5 text-muted">{{ description }}</p>
        </div>

        <div class="shrink-0 sm:text-right">
            <slot />
        </div>
    </div>
</template>
