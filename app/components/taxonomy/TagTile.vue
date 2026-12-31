<script lang="ts" setup>
    import type { TaxonomyTag } from "~/composables/useTagIndex";
    import { tagPath } from "#shared/utils/taxonomy";
    import { tagLabelClass, tagSpanClass, tagSurfaceClass } from "~/utils/tag-tiles";

    const props = defineProps<{
        tag: TaxonomyTag;
        index: number;
    }>();

    const localePath = useLocalePath();
    const { t } = useI18n();
    const to = computed(() => localePath(tagPath(props.tag.key)));

    const spanClass = computed(() => tagSpanClass(props.tag.count));
    const labelClass = computed(() => tagLabelClass(props.tag.count));
    const surfaceClass = computed(() => tagSurfaceClass(props.tag.count));
</script>

<template>
    <li
        v-reveal="(index % 6) * 45"
        :class="spanClass"
        class="reveal"
    >
        <NuxtLink
            :class="surfaceClass"
            :to="to"
            class="tag-block"
        >
            <span
                :class="labelClass"
                class="tag-block__label order-last"
                >#{{ tag.label }}</span
            >
            <span class="flex items-center justify-between gap-2">
                <span class="font-mono text-xs">{{ t("tags.entries", { count: tag.count }) }}</span>
                <AppLinkArrow class="text-xl" />
            </span>
        </NuxtLink>
    </li>
</template>
