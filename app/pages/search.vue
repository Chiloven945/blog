<script lang="ts" setup>
    import SearchInput from "~/components/search/SearchInput.vue";
    import SearchResult from "~/components/search/SearchResult.vue";
    import { type SearchResultItem, tokenizeSearchQuery } from "~/utils/search";

    const { t } = useI18n();
    const route = useRoute();
    const router = useRouter();
    const { query, results, status, ensureIndex } = useSearch();
    const searchInput = useTemplateRef<{ focus: () => void }>("searchInput");

    const terms = computed(() => tokenizeSearchQuery(query.value));
    const hasQuery = computed(() => query.value.trim().length > 0);

    onMounted(() => {
        ensureIndex();

        const initial = typeof route.query.q === "string" ? route.query.q : "";

        if (initial && !query.value) {
            query.value = initial;
        }
    });

    watch(
        () => route.query.q,
        (value) => {
            const next = typeof value === "string" ? value : "";

            if (next !== query.value) {
                query.value = next;
            }
        },
    );

    watch(query, (value) => {
        const next = value.trim();
        const current = typeof route.query.q === "string" ? route.query.q : "";

        if (next === current) {
            return;
        }

        const nextQuery = { ...route.query };

        if (next) {
            nextQuery.q = next;
        } else {
            delete nextQuery.q;
        }

        router.replace({ query: nextQuery });
    });

    usePageMeta({
        title: () => t("search.title"),
        description: () => t("search.description"),
    });

    function retry() {
        searchInput.value?.focus();
        void ensureIndex();
    }

    function select(item: SearchResultItem) {
        navigateTo(item.anchor ? `${item.path}#${item.anchor}` : item.path);
    }
</script>

<template>
    <div>
        <AppPageBanner section="search" />

        <div class="search-query">
            <SearchInput
                ref="searchInput"
                v-model="query"
                :placeholder="t('search.placeholder')"
            />
        </div>

        <section
            class="mt-10 max-w-4xl md:ml-[8%]"
            data-testid="search-page-results"
        >
            <div role="status">
                <div
                    v-if="status === 'error'"
                    class="empty-panel"
                >
                    <p class="text-lg font-bold text-highlighted">{{ t("search.loadError") }}</p>
                    <UButton
                        class="mt-3"
                        @click="retry"
                        >{{ t("search.retry") }}</UButton
                    >
                </div>
                <div
                    v-else-if="hasQuery && status === 'loading'"
                    class="empty-panel flex items-center justify-center gap-2 text-sm text-muted"
                >
                    <UIcon
                        class="size-4 animate-spin"
                        name="i-lucide-loader-circle"
                    />
                    {{ t("search.loading") }}
                </div>
                <div
                    v-else-if="!results.length"
                    class="empty-panel"
                >
                    <p class="font-mono text-xs tracking-[0.3em] text-muted uppercase">
                        {{ t("search.emptyEyebrow") }}
                    </p>
                    <p class="mt-3 text-lg font-bold text-highlighted">
                        {{
                            hasQuery
                                ? t("search.noResults", { query: query.trim() })
                                : t("search.startTyping")
                        }}
                    </p>
                </div>
                <p
                    v-else
                    class="section-label"
                >
                    {{ t("search.results", { count: results.length }) }}
                </p>
            </div>

            <div
                v-if="results.length"
                class="mt-4 divide-y divide-default"
            >
                <SearchResult
                    v-for="(item, index) in results"
                    :key="item.id"
                    :index="index"
                    :item="item"
                    :terms="terms"
                    @select="select(item)"
                />
            </div>
        </section>
    </div>
</template>

<style scoped>
    .search-query {
        width: min(92%, 56rem);
        position: relative;
        margin-top: clamp(1.5rem, 4vw, 3rem);
        padding: 0.7rem;
        background-color: var(--poster-sky);
        border-block-end: 0.3rem solid var(--poster-blue);
        transition: border-color var(--duration-base);
    }

    .search-query::before,
    .search-query::after {
        content: "";
        position: absolute;
        inset: 0 100% -0.3rem -50vw;
        background: var(--poster-blue);
    }

    .search-query::after {
        inset: auto auto -0.3rem 100%;
        width: 7%;
        height: 75%;
        background: var(--poster-yellow);
        transform-origin: bottom;
        transition: transform 0.45s var(--ease-spring);
    }

    .search-query:focus-within {
        border-color: var(--poster-yellow);
    }

    .search-query:focus-within::after {
        transform: scaleY(1.6);
    }

    .search-query :deep(input) {
        padding-block: 0.8rem;
        font-size: 1.1rem;
    }
</style>
