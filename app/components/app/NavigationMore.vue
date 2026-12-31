<script lang="ts" setup>
    import NavigationList from "./NavigationList.vue";
    import LocaleSwitcher from "./LocaleSwitcher.vue";
    import ThemeButton from "./ThemeButton.vue";

    const emit = defineEmits<{ navigate: []; settings: [] }>();
    const { t, locale } = useI18n();
    const localePath = useLocalePath();
    const items = useSiteNavigation();
    const activeKey = useActiveNavKey();
    const rssHref = computed(() => `/${locale.value}/rss.xml`);

    const moreItems = computed(() =>
        items.value.filter((item) => ["tags", "archives"].includes(item.key)),
    );
</script>

<template>
    <div class="flex flex-col gap-6 pb-2">
        <div class="flex flex-col gap-1">
            <NavigationList
                :active-key="activeKey"
                :items="moreItems"
                variant="row"
                @click="emit('navigate')"
            />

            <NuxtLink
                :aria-label="t('nav.search')"
                :to="localePath('/search')"
                class="flex min-h-11 w-full items-center gap-3 px-3 py-2.5 text-sm text-muted transition-ui hover:bg-elevated hover:text-highlighted focus-ring aria-[current=page]:bg-(--poster-blue) aria-[current=page]:text-(--poster-white)"
                @click="emit('navigate')"
            >
                <UIcon
                    class="size-5 shrink-0"
                    name="i-lucide-search"
                />
                <span class="truncate">{{ t("nav.search") }}</span>
            </NuxtLink>
        </div>

        <div class="border-t border-default pt-4">
            <p class="section-label mb-2 px-3">
                {{ t("common.settings") }}
            </p>

            <div class="flex flex-wrap items-center justify-between gap-1 px-3 py-1">
                <span class="text-sm text-default">{{ t("common.language") }}</span>
                <LocaleSwitcher size="lg" />
            </div>

            <div class="flex flex-wrap items-center justify-between gap-1 px-3 py-1">
                <span class="text-sm text-default">{{ t("common.theme") }}</span>
                <ThemeButton size="lg" />
            </div>

            <a
                :href="rssHref"
                aria-label="RSS"
                class="flex min-h-11 items-center gap-3 px-3 py-2.5 text-sm text-muted transition-ui hover:bg-elevated hover:text-highlighted focus-ring"
            >
                <UIcon
                    class="size-5 shrink-0"
                    name="i-lucide-rss"
                />
                <span>RSS</span>
            </a>

            <button
                aria-haspopup="dialog"
                class="flex min-h-11 w-full items-center justify-between gap-3 px-3 py-2.5 text-sm text-muted transition-ui hover:bg-elevated hover:text-highlighted focus-ring"
                type="button"
                @click="emit('settings')"
            >
                <span class="flex items-center gap-3">
                    <UIcon
                        class="size-5 shrink-0"
                        name="i-lucide-settings-2"
                    />
                    <span>{{ t("settings.title") }}</span>
                </span>
                <UIcon
                    class="size-4 shrink-0"
                    name="i-lucide-chevron-right"
                />
            </button>
        </div>
    </div>
</template>
