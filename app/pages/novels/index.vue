<script lang="ts" setup>
    import type { NovelCardItem } from "#shared/types/novel";
    import NovelCard from "~/components/novel/NovelCard.vue";
    import NovelFeature from "~/components/novel/NovelFeature.vue";
    import NovelSerial from "~/components/novel/NovelSerial.vue";

    const route = useRoute();
    const router = useRouter();
    const { t } = useI18n();

    const active = useActiveContentCollection();

    const { data } = await useAsyncData<NovelCardItem[]>(
        () => `novels-index-${active.value.novels}`,
        async () => {
            const fields = [
                "path",
                "title",
                "description",
                "date",
                "updated",
                "subtype",
                "status",
                "tags",
                "series",
                "seriesOrder",
                "cover",
                "coverAlt",
                "featured",
            ] as const;

            const items = await applyPublicStatus(
                queryCollection(active.value.novels).select(...fields),
            )
                .order("date", "DESC")
                .all();

            return items as unknown as NovelCardItem[];
        },
    );

    const novels = useVisibleNovels(computed(() => data.value ?? []));
    const subtypeOptions = useNovelSubtypes();
    const statusOptions = useNovelStatuses();

    const availableSubtypes = computed(() => {
        const present = new Set(novels.value.map((novel) => novel.subtype));
        return subtypeOptions.value.filter((option) => present.has(option.value));
    });

    const availableStatuses = computed(() => {
        const present = new Set(novels.value.map((novel) => novel.status));
        return statusOptions.value.filter((option) => present.has(option.value));
    });

    const subtypeCounts = computed(() => {
        const counts = new Map<string, number>();
        for (const novel of novels.value) {
            const key = novel.subtype ?? "";
            counts.set(key, (counts.get(key) ?? 0) + 1);
        }
        return counts;
    });

    const statusCounts = computed(() => {
        const counts = new Map<string, number>();
        for (const novel of novels.value) {
            const key = novel.status ?? "";
            counts.set(key, (counts.get(key) ?? 0) + 1);
        }
        return counts;
    });

    function validQuery(key: "type" | "status", options: Array<{ value: string }>) {
        const value = typeof route.query[key] === "string" ? route.query[key] : "all";

        return options.some((option) => option.value === value) ? value : "all";
    }

    const activeType = computed(() => validQuery("type", availableSubtypes.value));
    const activeStatus = computed(() => validQuery("status", availableStatuses.value));

    const filters = computed(
        () =>
            [
                {
                    key: "type",
                    label: t("novels.subtypeLabel"),
                    active: activeType.value,
                    options: availableSubtypes.value,
                    counts: subtypeCounts.value,
                },
                {
                    key: "status",
                    label: t("novels.statusLabel"),
                    active: activeStatus.value,
                    options: availableStatuses.value,
                    counts: statusCounts.value,
                },
            ] as const,
    );

    const filtered = computed(() =>
        novels.value.filter(
            (novel) =>
                (activeType.value === "all" || novel.subtype === activeType.value)
                && (activeStatus.value === "all" || novel.status === activeStatus.value),
        ),
    );

    const sections = computed(() => groupNovelSections(filtered.value));

    function setFilter(key: "type" | "status" | "all", value = "all") {
        const next =
            key === "all"
                ? { type: undefined, status: undefined }
                : {
                      [key]: value === "all" ? undefined : value,
                  };
        router.push({ query: { ...route.query, ...next } });
    }

    if (import.meta.client) {
        watch(
            [activeType, activeStatus],
            ([type, status]) => {
                const query = { ...route.query };
                let changed = false;

                if ((query.type ?? "all") !== type) {
                    if (type === "all") delete query.type;
                    else query.type = type;
                    changed = true;
                }

                if ((query.status ?? "all") !== status) {
                    if (status === "all") delete query.status;
                    else query.status = status;
                    changed = true;
                }

                if (changed) {
                    router.replace({ query });
                }
            },
            { immediate: true },
        );
    }

    usePageMeta({
        title: () => t("novels.title"),
        description: () => t("novels.description"),
    });
</script>

<template>
    <div class="@container">
        <AppPageBanner section="novels" />

        <div
            v-reveal
            class="reveal mt-6 grid grid-cols-1 gap-3 text-sm/6 @xs:grid-cols-[auto_1fr]"
        >
            <template
                v-for="filter in filters"
                :key="filter.key"
            >
                <span class="poster-kicker mt-3.5">{{ filter.label }}</span>
                <div
                    :aria-label="filter.label"
                    class="filter-group flex flex-wrap gap-2"
                    role="group"
                >
                    <button
                        :aria-pressed="filter.active === 'all'"
                        type="button"
                        @click="setFilter(filter.key)"
                    >
                        {{ t("novels.all") }}
                        <span class="ms-1.5 tabular-nums">{{ novels.length }}</span>
                    </button>
                    <button
                        v-for="option in filter.options"
                        :key="option.value"
                        :aria-pressed="filter.active === option.value"
                        type="button"
                        @click="setFilter(filter.key, option.value)"
                    >
                        {{ option.label }}
                        <span class="ms-1.5 tabular-nums">{{
                            filter.counts.get(option.value) ?? 0
                        }}</span>
                    </button>
                </div>
            </template>
        </div>

        <section
            v-if="sections.latest"
            class="mt-12"
        >
            <h2 class="section-label">{{ t("novels.latest") }}</h2>
            <NovelFeature
                :key="sections.latest.path"
                :novel="sections.latest"
                class="mt-5"
            />
        </section>

        <section
            v-if="sections.writing.length"
            class="mt-14"
        >
            <h2 class="section-label">{{ t("novels.currentlyWriting") }}</h2>

            <div class="mt-7 space-y-7">
                <NovelSerial
                    v-for="(novel, index) in sections.writing"
                    :key="novel.path"
                    :index="index"
                    :novel="novel"
                />
            </div>
        </section>

        <section
            v-if="sections.recent.length"
            class="mt-14"
        >
            <h2 class="section-label">{{ t("novels.recent") }}</h2>

            <div class="mt-5">
                <NovelCard
                    v-for="(novel, index) in sections.recent"
                    :key="novel.path"
                    :index="index"
                    :novel="novel"
                />
            </div>
        </section>

        <section
            v-if="!filtered.length"
            class="empty-panel mt-16"
        >
            <p class="font-mono text-xs tracking-[0.3em] text-muted uppercase">
                {{ t("novels.emptyEyebrow") }}
            </p>
            <p class="mt-4 font-display-serif text-2xl font-bold text-highlighted">
                {{ t("novels.empty") }}
            </p>
            <p class="mt-3 font-reading-serif text-base text-muted">
                {{ t("novels.emptyDescription") }}
            </p>

            <UButton
                v-if="activeType !== 'all' || activeStatus !== 'all'"
                class="mt-6"
                variant="outline"
                @click="setFilter('all')"
            >
                {{ t("novels.all") }}
            </UButton>
        </section>
    </div>
</template>

<style scoped>
    @container (width < 30rem) {
        .filter-group button {
            padding-inline: 0.5625rem;
        }

        .filter-group:lang(en):has(> :nth-child(4)) button {
            flex: 1 0 40%;
        }
    }
</style>
