<script lang="ts" setup>
    import type { TocLinkLike } from "#shared/types/content";

    const props = withDefaults(
        defineProps<{
            links: TocLinkLike[];
            variant?: "desktop" | "mobile";
        }>(),
        {
            variant: "desktop",
        },
    );

    const { t } = useI18n();
    const activeId = ref("");
    const navRef = ref<HTMLElement | null>(null);
    const open = ref(false);

    const flatLinks = computed(() => {
        const result: TocLinkLike[] = [];

        const walk = (items: TocLinkLike[]) => {
            for (const item of items) {
                result.push(item);
                if (item.children?.length) {
                    walk(item.children);
                }
            }
        };

        walk(props.links);
        return result;
    });

    function updateActive() {
        if (props.variant === "desktop" ? !navRef.value?.clientHeight : !open.value) {
            return;
        }

        const padding =
            Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        let current = "";
        for (const link of flatLinks.value) {
            const element = document.getElementById(link.id);

            if (!element) {
                continue;
            }

            const top = Math.round(element.getBoundingClientRect().top);
            if (
                top > padding
                && top > padding + Number.parseFloat(getComputedStyle(element).scrollMarginTop)
            ) {
                break;
            }
            current = link.id;
        }

        activeId.value = current || flatLinks.value[0]?.id || "";
    }

    // Keep the active entry centred in the scrollable list. Browsers clamp the
    // offset, so a table of contents that fits never moves.
    function followActive() {
        const nav = navRef.value;

        if (!nav || nav.contains(document.activeElement)) {
            return;
        }

        const active = nav.querySelector<HTMLElement>('a[data-active="true"]');

        if (!active) {
            return;
        }

        const navRect = nav.getBoundingClientRect();
        const activeRect = active.getBoundingClientRect();
        const offset = activeRect.top - navRect.top - (navRect.height - activeRect.height) / 2;

        nav.scrollTop += offset;
    }

    let frame = 0;

    function onScroll() {
        if (frame) {
            return;
        }

        frame = window.requestAnimationFrame(() => {
            frame = 0;
            updateActive();
        });
    }

    watch(activeId, () => {
        nextTick(followActive);
    });

    watch(open, updateActive, { flush: "post" });

    onMounted(() => {
        updateActive();
        followActive();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", updateActive);
    });

    onBeforeUnmount(() => {
        if (frame) {
            window.cancelAnimationFrame(frame);
        }

        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", updateActive);
    });
</script>

<template>
    <nav
        v-if="variant === 'desktop'"
        ref="navRef"
        aria-label="Table of contents"
        class="min-h-0 flex-1 overflow-y-auto"
    >
        <ul class="toc-list">
            <li
                v-for="link in flatLinks"
                :key="link.id"
            >
                <a
                    :aria-current="activeId === link.id ? 'location' : undefined"
                    :data-active="activeId === link.id ? 'true' : 'false'"
                    :href="`#${link.id}`"
                    :style="{ paddingLeft: link.depth > 2 ? '1.5rem' : '0.75rem' }"
                    class="block py-1 text-sm/5"
                >
                    {{ link.text }}
                </a>
            </li>
        </ul>
    </nav>

    <UCollapsible
        v-else
        v-model:open="open"
        class="lg:hidden"
    >
        <UButton
            :label="t('post.toc')"
            block
            class="min-h-11"
            color="neutral"
            trailing-icon="i-lucide-chevron-down"
            variant="ghost"
        />

        <template #content>
            <nav :aria-label="t('post.toc')">
                <ul class="toc-list mt-2">
                    <li
                        v-for="link in flatLinks"
                        :key="link.id"
                    >
                        <a
                            :aria-current="activeId === link.id ? 'location' : undefined"
                            :href="`#${link.id}`"
                            :style="{ paddingLeft: link.depth > 2 ? '1.5rem' : '0.75rem' }"
                            class="block py-3 text-sm"
                        >
                            {{ link.text }}
                        </a>
                    </li>
                </ul>
            </nav>
        </template>
    </UCollapsible>
</template>

<style scoped>
    .toc-list a {
        position: relative;
        padding-inline-end: 0.5rem;
        color: var(--ui-text-muted);
        overflow-wrap: anywhere;
        text-decoration: none;
        outline-offset: -2px;
        transition:
            background-color var(--duration-base),
            color var(--duration-base);
    }

    .toc-list a::before {
        content: "";
        position: absolute;
        inset: 0 auto 0 0;
        width: 0.25rem;
        background: var(--poster-yellow);
        transform: scaleY(0);
        transition: transform var(--duration-slow) var(--ease-spring);
    }

    .toc-list a:is(:hover, :focus-visible) {
        background: var(--ui-bg-elevated);
        color: var(--poster-ink);
    }

    .toc-list a[aria-current] {
        background: var(--poster-blue);
        color: var(--poster-white);
    }

    .toc-list a:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: -4px;
    }

    .toc-list a:is(:hover, [aria-current])::before {
        transform: none;
    }
</style>
