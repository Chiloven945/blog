<script lang="ts" setup>
    import NavigationList from "./NavigationList.vue";
    import NavigationMore from "./NavigationMore.vue";

    const { t } = useI18n();
    const items = useSiteNavigation();
    const activeKey = useActiveNavKey();
    const route = useRoute();
    const localePath = useLocalePath();
    const settings = useSettingsModal();
    const mobile = useMediaQuery("(max-width: 767px)");

    const dockItems = computed(() =>
        items.value.filter((item) => ["home", "articles", "novels", "friends"].includes(item.key)),
    );
    const moreOpen = ref(false);
    const moreActive = computed(
        () =>
            activeKey.value === "tags"
            || activeKey.value === "archives"
            || route.path === localePath("/search"),
    );
    let settingsRequested = false;

    watch([mobile, () => route.path], () => {
        moreOpen.value = false;
    });

    function showSettings() {
        settingsRequested = true;
        moreOpen.value = false;
    }

    function onCloseAutoFocus() {
        if (settingsRequested) {
            settingsRequested = false;
            void nextTick(() => settings.open());
        }
    }
</script>

<template>
    <nav
        :aria-label="t('nav.primary')"
        class="site-nav fixed inset-x-[min(3vw,.75rem)] bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 flex items-stretch gap-1 border p-1.5 md:hidden"
    >
        <NavigationList
            :active-key="activeKey"
            :items="dockItems"
            variant="mobile"
        />

        <USlideover
            v-model:open="moreOpen"
            :content="{ onCloseAutoFocus }"
            :description="t('site.description')"
            :title="t('common.more')"
            :ui="{
                header: 'shrink-0',
                description: 'sr-only',
                body: 'overscroll-contain pb-[calc(1rem+env(safe-area-inset-bottom))]',
            }"
            side="bottom"
        >
            <button
                :aria-label="t('common.more')"
                :class="
                    moreActive
                        ? 'bg-(--poster-blue) text-(--poster-white) shadow-[inset_0_-3px_var(--poster-yellow)]'
                        : 'text-muted hover:bg-elevated hover:text-highlighted'
                "
                class="flex min-w-0 flex-1 flex-col items-center gap-0.5 py-1.5 text-[min(.75rem,3.8vw)] font-medium transition-ui focus-ring"
                type="button"
            >
                <UIcon
                    class="size-5 shrink-0"
                    name="i-lucide-ellipsis"
                />
                <span class="max-w-full truncate">{{ t("common.more") }}</span>
            </button>

            <template #body>
                <NavigationMore
                    @navigate="moreOpen = false"
                    @settings="showSettings"
                />
            </template>
        </USlideover>
    </nav>
</template>
