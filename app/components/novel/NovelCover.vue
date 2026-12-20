<script lang="ts" setup>
import type {NovelCardItem} from '#shared/types/novel'

defineProps<{ novel: NovelCardItem }>()
</script>

<template>
    <img
            v-if="novel.nsfw"
            :alt="novel.coverAlt || novel.title"
            :src="novel.cover"
            class="aspect-2/3 w-full object-cover"
            loading="lazy"
    >
    <NuxtImg
            v-else
            :alt="novel.coverAlt || novel.title"
            :src="novel.cover"
            class="aspect-2/3 w-full object-cover"
            format="webp"
            height="600"
            loading="lazy"
            width="400"
    />
</template>
