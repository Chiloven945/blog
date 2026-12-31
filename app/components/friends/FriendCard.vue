<script lang="ts" setup>
    import type { FriendItem } from "#shared/types/content";

    const props = defineProps<{
        friend: FriendItem;
    }>();

    const { locale } = useI18n();
    const failed = ref(false);
    const pending = ref(true);
    const avatar = useTemplateRef<HTMLImageElement>("avatar");

    onMounted(() => {
        if (avatar.value?.complete) {
            pending.value = false;
            failed.value = !avatar.value.naturalWidth;
        }
    });

    const description = computed(
        () =>
            props.friend.description?.[locale.value]
            ?? props.friend.description?.["zh-cn"]
            ?? props.friend.description?.["en"]
            ?? "",
    );

    const domain = computed(() => {
        try {
            return new URL(props.friend.url).hostname.replace(/^www\./, "");
        } catch {
            return props.friend.url;
        }
    });

    const isRemote = computed(() => /^https?:\/\//i.test(props.friend.avatar ?? ""));
</script>

<template>
    <a
        :href="friend.url"
        class="friend"
        rel="noopener noreferrer"
        target="_blank"
    >
        <div class="portrait">
            <span
                v-if="!friend.avatar || failed || (isRemote && pending)"
                aria-hidden="true"
            >
                {{ Array.from(friend.name)[0] }}
            </span>
            <img
                v-if="isRemote && !failed"
                ref="avatar"
                :src="friend.avatar"
                alt=""
                height="96"
                loading="lazy"
                referrerpolicy="no-referrer"
                width="96"
                @error="failed = true"
                @load="pending = false"
            />
            <NuxtImg
                v-else-if="friend.avatar && !failed"
                :src="friend.avatar"
                alt=""
                format="webp"
                height="96"
                loading="lazy"
                width="96"
                @error="failed = true"
            />
        </div>
        <div class="friend-copy min-w-0 wrap-anywhere">
            <p class="font-mono text-xs">{{ domain }}</p>
            <h2>{{ friend.name }}</h2>
            <p
                v-if="description"
                class="mt-2 text-sm/6"
            >
                {{ description }}
            </p>
        </div>
        <AppLinkArrow class="arrow" />
    </a>
</template>

<style scoped>
    .friend {
        --avatar: clamp(3.5rem, 7.5vw, 6rem);
        position: relative;
        isolation: isolate;
        display: grid;
        grid-template-columns: var(--avatar) 1fr auto;
        align-items: center;
        gap: clamp(0.875rem, 1.8vw, 1.75rem);
        height: 100%;
        padding: clamp(1.5rem, 3vw, 2.75rem) 5% clamp(1.5rem, 3vw, 2.75rem) 0;
        color: inherit;
    }

    .friend::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: 0 var(--right, 0) 0 var(--left, calc(var(--avatar) / 2));
        border-top: 1px solid var(--panel, var(--poster-line));
        background: var(--panel, transparent);
    }

    .portrait {
        display: grid;
        place-items: center;
        aspect-ratio: 1;
        background: var(--poster-navy);
        color: var(--poster-white);
        font: 700 2rem/1 var(--font-display-sans);
        box-shadow: -0.5rem 0.5rem var(--tab, var(--poster-sky));
    }

    .portrait > * {
        grid-area: 1 / 1;
    }

    .portrait img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    h2 {
        margin-top: 0.375rem;
        font-size: clamp(1.25rem, 2vw, 1.875rem);
        letter-spacing: -0.035em;
        color: inherit;
    }

    .arrow {
        align-self: start;
        font-size: 1.5rem;
    }

    .portrait {
        transition: transform 0.4s var(--ease-spring);
    }

    .friend:is(:hover, :focus-visible) {
        text-decoration: none;
    }

    .friend:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: -3px;
    }

    .friend:is(:hover, :focus-visible) .portrait {
        transform: translate(0.25rem, -0.25rem);
    }

    @container (width < 16rem) {
        .friend {
            grid-template-columns: 1fr auto;
            --left: -1rem;
        }

        .portrait {
            width: var(--avatar);
        }

        .friend-copy {
            grid-area: 2 / 1 / auto / -1;
        }
    }
</style>
