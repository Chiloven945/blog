<script lang="ts" setup>
    defineProps<{
        prev: { title: string; path: string } | null;
        next: { title: string; path: string } | null;
    }>();

    const { t } = useI18n();
</script>

<template>
    <nav
        v-if="prev || next"
        class="surround mt-12 grid sm:grid-cols-2"
    >
        <NuxtLink
            v-if="prev"
            :to="prev.path"
            class="previous"
        >
            <span class="section-label"> <AppLinkArrow back /> {{ t("post.previous") }} </span>
            <span class="font-bold">
                {{ prev.title }}
            </span>
        </NuxtLink>

        <NuxtLink
            v-if="next"
            :to="next.path"
            class="next sm:col-start-2"
        >
            <span class="section-label"> {{ t("post.next") }} <AppLinkArrow /> </span>
            <span class="font-bold">
                {{ next.title }}
            </span>
        </NuxtLink>
    </nav>
</template>

<style scoped>
    .surround a {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1.25rem;
        text-decoration: none;
        overflow-wrap: anywhere;
    }

    .previous {
        background: var(--poster-sky);
        color: var(--poster-ink);
        margin-right: 1.5rem;
    }

    .next {
        background: var(--poster-blue);
        color: var(--poster-white);
        margin-left: 1.5rem;
        text-align: end;
    }

    .section-label {
        color: inherit;
        transition: transform var(--duration-slow) var(--ease-spring);
    }

    .section-label::before {
        content: none;
    }

    .next .section-label {
        align-self: end;
    }

    .surround a::before {
        content: "";
        position: absolute;
        top: 0.875rem;
        left: -0.5rem;
        width: 0.75rem;
        height: 2rem;
        background: var(--poster-yellow);
        transition: transform var(--duration-slow) var(--ease-spring);
    }

    .surround .next::before {
        left: auto;
        right: -0.5rem;
    }

    .surround a:is(:hover, :focus-visible)::before {
        transform: scaleY(1.6);
    }

    .previous:is(:hover, :focus-visible) .section-label {
        transform: translateX(-0.4rem);
    }

    .next:is(:hover, :focus-visible) .section-label {
        transform: translateX(0.4rem);
    }

    @media (min-width: 640px) {
        .previous {
            margin: 0 0 1rem;
        }

        .next {
            margin: 1rem 0 0;
        }
    }
</style>
