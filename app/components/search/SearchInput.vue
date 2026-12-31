<script lang="ts" setup>
    const props = defineProps<{
        modelValue: string;
        placeholder?: string;
        variant?: "none" | "outline" | "soft" | "subtle" | "ghost";
        combobox?: boolean;
        expanded?: boolean;
        controls?: string;
        activeDescendant?: string;
    }>();

    const emit = defineEmits<{
        "update:modelValue": [value: string];
    }>();

    const input = useTemplateRef<{ inputRef: HTMLInputElement | null }>("input");

    defineExpose({ focus: () => input.value?.inputRef?.focus() });

    function onInput(value: string | number) {
        emit("update:modelValue", String(value));
    }
</script>

<template>
    <UInput
        ref="input"
        :aria-activedescendant="props.combobox ? props.activeDescendant : undefined"
        :aria-autocomplete="props.combobox ? 'list' : undefined"
        :aria-controls="props.combobox ? props.controls : undefined"
        :aria-expanded="props.combobox ? props.expanded : undefined"
        :aria-label="props.placeholder"
        :model-value="props.modelValue"
        :placeholder="props.placeholder"
        :role="props.combobox ? 'combobox' : undefined"
        :ui="{ base: 'text-base placeholder:text-toned' }"
        :variant="props.variant ?? 'none'"
        autocomplete="off"
        autofocus
        class="w-full"
        icon="i-lucide-search"
        size="lg"
        type="search"
        @update:model-value="onInput"
    />
</template>
