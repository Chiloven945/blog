<script lang="ts" setup>
    const props = defineProps<{ href?: string }>();

    const isExternal = computed(() => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(props.href ?? ""));

    const linkClass = [
        "text-primary font-medium transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    ].join(" ");
</script>

<template>
    <ULink
        :class="linkClass"
        :external="href?.startsWith('/images/')"
        :href="href"
        :target="isExternal ? '_blank' : undefined"
        raw
    >
        <slot />
        <AppLinkArrow
            v-if="isExternal"
            class="ms-0.5 inline-block size-3.5 align-baseline"
        />
    </ULink>
</template>
