<script lang="ts" setup>
defineProps<{
    horizontal?: boolean
    back?: boolean
}>()
</script>

<template>
    <UIcon
            :class="{horizontal, back}"
            aria-hidden="true"
            class="link-arrow"
            name="i-lucide-arrow-up-right"
    />
</template>

<style scoped>
.link-arrow {
    flex: none;
    transition: transform .4s var(--ease-spring);
}

.back {
    scale: -1 1;
}

.horizontal {
    transform: rotate(45deg);
}

:is(a, button):is(:hover, :focus-visible) .link-arrow {
    transform: translate(.125em, -.125em) rotate(45deg);
}

:is(a, button):is(:hover, :focus-visible) .horizontal {
    transform: translate(.125em, -.125em);
}
</style>
