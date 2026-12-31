<script lang="ts" setup>
    import type { ArchivePost } from "~/composables/useArchives";

    defineProps<{
        post: ArchivePost;
    }>();
</script>

<template>
    <li>
        <time
            :datetime="post.date"
            class="font-mono text-sm tabular-nums"
        >
            {{ String(post.day).padStart(2, "0") }}
        </time>

        <NsfwRevealGuard
            :id="nsfwIdentity(post)"
            :nsfw="post.nsfw"
            class="min-w-0"
            mode="row"
        >
            <NuxtLink :to="post.path">
                <NsfwBadge v-if="post.nsfw" />
                <span class="min-w-0 flex-1 text-balance wrap-anywhere">{{ post.title }}</span>
                <AppLinkArrow
                    class="arrow"
                    horizontal
                />
            </NuxtLink>
        </NsfwRevealGuard>
    </li>
</template>

<style scoped>
    li {
        display: grid;
        grid-template-columns: 2.5rem minmax(0, 1fr);
        color: var(--poster-ink);
    }

    li + li {
        border-top: 1px solid var(--poster-line);
    }

    time {
        padding-top: 1.45rem;
    }

    a {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding-block: 1.25rem;
        color: inherit;
        font-size: clamp(1rem, 1.4vw, 1.25rem);
        font-weight: 600;
        line-height: 1.45;
    }

    @container (width < 28rem) {
        li {
            grid-template-columns: 1.75rem minmax(0, 1fr);
        }

        time {
            padding-top: 1.375rem;
        }
    }

    @container (width < 22rem) {
        .arrow {
            display: none;
        }
    }
</style>
