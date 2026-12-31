<script lang="ts" setup>
    import type { FriendItem } from "#shared/types/content";
    import FriendCard from "./FriendCard.vue";

    defineProps<{
        friends: FriendItem[];
    }>();
</script>

<template>
    <ul class="friends">
        <li
            v-for="friend in friends"
            :key="friend.id"
            v-reveal
            class="reveal"
        >
            <FriendCard :friend="friend" />
        </li>
    </ul>
</template>

<style scoped>
    .friends {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: clamp(1.75rem, 3vw, 3rem) 6.25%;
        margin-block: clamp(3rem, 6vw, 6rem);
    }

    li {
        --reveal-x: -2rem;
        --reveal-y: 0;
        color: var(--poster-ink);
    }

    li:nth-child(even) {
        --reveal-x: 2rem;
        position: relative;
        top: 2rem;
    }

    li:nth-child(4n + 1) {
        --panel: var(--poster-sky);
        --left: -50vw;
    }

    li:nth-child(4n + 2) {
        --reveal-delay: 65ms;
    }

    li:nth-child(4n + 3) {
        --reveal-delay: 130ms;
        --tab: var(--poster-yellow);
    }

    li:nth-child(4n) {
        --reveal-delay: 180ms;
        --panel: var(--poster-blue);
        --right: -50vw;
        color: var(--poster-white);
    }

    @container (width < 45rem) {
        .friends {
            grid-template-columns: minmax(0, 1fr);
            gap: 1rem;
        }

        li:nth-child(even) {
            top: 0;
            margin-left: 6.25%;
        }
    }
</style>
