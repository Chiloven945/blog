<script lang="ts" setup>
    import SearchInput from "./SearchInput.vue";
    import SearchResult from "./SearchResult.vue";
    import { tokenizeSearchQuery } from "~/utils/search";

    const { t } = useI18n();
    const route = useRoute();
    const { isOpen, close } = useSearchModal();
    const { query, results, status, ensureIndex } = useSearch();
    const { isMasked } = useNsfwPreferences();

    const isMobile = useMediaQuery("(max-width: 767px)");

    const activeIndex = ref(0);
    const searchInput = useTemplateRef<{ focus: () => void }>("searchInput");
    const resultsEl = useTemplateRef<HTMLElement>("resultsEl");

    const terms = computed(() => tokenizeSearchQuery(query.value));
    const activeMasked = computed(() => {
        const item = results.value[activeIndex.value];
        return item && isMasked(item);
    });

    const activeDescendant = computed(() =>
        isOpen.value && results.value.length ? `search-result-${activeIndex.value}` : undefined,
    );

    const modalUi = computed(() => ({
        content: isMobile.value
            ? "rounded-none shadow-none max-w-none"
            : "rounded-none shadow-none max-w-xl",
    }));

    watch(
        isOpen,
        (open) => {
            if (!open) {
                activeIndex.value = 0;
                return;
            }

            void ensureIndex();
        },
        { immediate: true },
    );

    watch(query, () => {
        activeIndex.value = 0;
        resultsEl.value?.scrollTo({ top: 0 });
    });

    // When NSFW results are dropped (preference off) the selection may point past
    // the end; clamp it back to the first visible result.
    watch(
        () => results.value.length,
        () => {
            if (activeIndex.value >= results.value.length) {
                activeIndex.value = 0;
            }
        },
    );

    watch(
        () => route.fullPath,
        () => {
            if (isOpen.value) {
                close();
            }
        },
    );

    function retry() {
        searchInput.value?.focus();
        void ensureIndex();
    }

    function move(delta: number) {
        const total = results.value.length;

        if (!total) {
            return;
        }

        activeIndex.value = (activeIndex.value + delta + total) % total;
        void nextTick(() => activeOption()?.scrollIntoView({ block: "nearest" }));
    }

    function activeOption() {
        return resultsEl.value?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
    }

    function select(index: number) {
        const item = results.value[index];

        if (!item) {
            return;
        }

        close();

        navigateTo(item.anchor ? `${item.path}#${item.anchor}` : item.path);
    }

    function onKeydown(event: KeyboardEvent) {
        if (event.isComposing || event.defaultPrevented) {
            return;
        }

        switch (event.key) {
            case "ArrowDown":
                event.preventDefault();
                move(1);
                break;
            case "ArrowUp":
                event.preventDefault();
                move(-1);
                break;
            case "Enter":
                event.preventDefault();
                if (!event.repeat) {
                    activeOption()?.click();
                }
                break;
        }
    }
</script>

<template>
    <UModal
        v-model:open="isOpen"
        :description="t('search.description')"
        :fullscreen="isMobile"
        :title="t('search.title')"
        :ui="modalUi"
    >
        <template #content>
            <div class="flex min-h-0 flex-1 flex-col">
                <div
                    class="flex items-center gap-2 bg-(--poster-sky) px-3 py-3 border-b-4 border-(--poster-blue)"
                >
                    <div class="min-w-0 flex-1">
                        <SearchInput
                            ref="searchInput"
                            v-model="query"
                            :active-descendant="activeDescendant"
                            :expanded="isOpen"
                            :placeholder="t('search.placeholder')"
                            combobox
                            controls="search-results-listbox"
                            @keydown="onKeydown"
                        />
                    </div>

                    <UButton
                        :aria-label="t('search.hintClose')"
                        class="panel-close"
                        color="neutral"
                        icon="i-lucide-x"
                        variant="ghost"
                        @click="close()"
                    />
                </div>

                <div
                    ref="resultsEl"
                    :class="
                        isMobile
                            ? 'flex-1 overflow-y-auto p-2'
                            : 'max-h-[min(60vh,32rem)] min-h-24 overflow-y-auto p-2'
                    "
                    data-testid="search-results"
                >
                    <div
                        class="px-3 text-sm text-muted wrap-anywhere"
                        role="status"
                    >
                        <div
                            v-if="status === 'error'"
                            class="flex items-center justify-between gap-2 py-4"
                        >
                            {{ t("search.loadError") }}
                            <UButton @click="retry">{{ t("search.retry") }}</UButton>
                        </div>
                        <p
                            v-else-if="!query.trim()"
                            class="py-6"
                        >
                            {{ t("search.startTyping") }}
                        </p>
                        <p
                            v-else-if="status === 'loading'"
                            class="flex items-center gap-2 py-6"
                        >
                            <UIcon
                                class="size-4 animate-spin"
                                name="i-lucide-loader-circle"
                            />
                            {{ t("search.loading") }}
                        </p>
                        <p
                            v-else-if="!results.length"
                            class="py-6"
                        >
                            {{ t("search.noResults", { query: query.trim() }) }}
                        </p>
                        <p
                            v-else
                            class="section-label py-2"
                        >
                            {{ t("search.results", { count: results.length }) }}
                        </p>
                    </div>

                    <div
                        id="search-results-listbox"
                        :aria-label="t('search.title')"
                        role="listbox"
                    >
                        <SearchResult
                            v-for="(item, index) in results"
                            :key="item.id"
                            :active="index === activeIndex"
                            :index="index"
                            :item="item"
                            :terms="terms"
                            option
                            @pointermove="activeIndex = index"
                            @select="select(index)"
                        />
                    </div>
                </div>

                <div
                    class="hidden items-center justify-between gap-2 border-t border-default px-4 py-2 text-xs text-muted sm:flex"
                >
                    <span class="flex items-center gap-3">
                        <span class="flex items-center gap-1">
                            <UKbd value="arrowup" />
                            <UKbd value="arrowdown" />
                            {{ t("search.hintNavigate") }}
                        </span>

                        <span class="hidden items-center gap-1 sm:flex">
                            <UIcon name="i-lucide-corner-down-left" />
                            {{ activeMasked ? t("nsfw.reveal") : t("search.hintSelect") }}
                        </span>
                    </span>

                    <span class="flex items-center gap-1">
                        <UKbd value="escape" />
                        {{ t("search.hintClose") }}
                    </span>
                </div>
            </div>
        </template>
    </UModal>
</template>
