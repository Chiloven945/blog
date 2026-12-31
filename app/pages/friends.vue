<script lang="ts" setup>
    import type { FriendItem } from "#shared/types/content";
    import FriendGrid from "~/components/friends/FriendGrid.vue";
    import FriendInvite from "~/components/friends/FriendInvite.vue";
    import { seededShuffle } from "~/utils/shuffle";

    const { t } = useI18n();

    const { data } = await useAsyncData("friends-page", () => queryCollection("friends").first());
    const visitSeed = ref<number>();

    onMounted(() => {
        visitSeed.value = Math.floor(Math.random() * 2 ** 32);
    });

    const friends = computed<FriendItem[]>(() => {
        const items = (data.value?.items ?? []) as FriendItem[];

        return visitSeed.value === undefined ? items : seededShuffle(items, visitSeed.value);
    });

    usePageMeta({
        title: () => t("friends.title"),
        description: () => t("friends.description"),
    });
</script>

<template>
    <div class="@container">
        <AppPageBanner section="friends" />
        <FriendGrid
            v-if="friends.length"
            :class="{ 'awaiting-shuffle': visitSeed === undefined }"
            :friends="friends"
        />

        <div
            v-else
            class="empty-panel mt-10"
        >
            <p class="section-label justify-center">{{ t("friends.emptyEyebrow") }}</p>
            <p class="mt-3 text-lg font-bold text-highlighted">{{ t("friends.empty") }}</p>
        </div>

        <FriendInvite />
    </div>
</template>

<style scoped>
    @media screen and (scripting: enabled) {
        .awaiting-shuffle {
            animation: show-fallback 1.5s step-end !important;
        }
    }

    @keyframes show-fallback {
        from {
            visibility: hidden;
        }
    }
</style>
