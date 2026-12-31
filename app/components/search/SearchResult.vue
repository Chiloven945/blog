<script lang="ts" setup>
    import type { SearchResultItem } from "~/utils/search";
    import { highlightSegments } from "~/utils/search";

    const props = defineProps<{
        item: SearchResultItem;
        terms: string[];
        index: number;
        option?: boolean;
        active?: boolean;
    }>();

    const emit = defineEmits<{ select: [] }>();

    const { t } = useI18n();
    const { isMasked, reveal } = useNsfwPreferences();

    const typeConfig = computed(() => resolveKind(props.item.kind ?? "article"));
    const titleSegments = computed(() => highlightSegments(props.item.title, props.terms));
    const snippetSegments = computed(() => highlightSegments(props.item.snippet, props.terms));
    const breadcrumb = computed(() => props.item.titles.join(" / "));

    const blurred = computed(() => isMasked(props.item));

    // A blurred result reveals on first activation; only a revealed result
    // navigates, so keyboard and pointer share the same two-step flow.
    function activate() {
        if (blurred.value) {
            reveal(nsfwIdentity(props.item));
            return;
        }

        emit("select");
    }
</script>

<template>
    <button
        :id="option ? `search-result-${index}` : undefined"
        :aria-selected="option ? active : undefined"
        :class="blurred ? 'items-center' : 'items-start'"
        :role="option ? 'option' : undefined"
        :tabindex="option ? -1 : undefined"
        class="result flex w-full gap-2 px-3 py-3 text-left transition-colors sm:gap-3"
        data-testid="search-result"
        type="button"
        @click="activate"
        @mousedown="option && $event.preventDefault()"
        @keydown.enter="$event.repeat && $event.preventDefault()"
    >
        <UIcon
            :class="blurred ? 'absolute start-3' : 'mt-0.5'"
            :name="typeConfig.icon"
            class="hidden size-4 shrink-0 text-muted @min-[14rem]:block"
        />

        <span class="min-w-0 flex-1">
            <span
                :class="{ 'result-mask': blurred }"
                class="flex items-center gap-2 @max-[14rem]:flex-wrap"
            >
                <span
                    v-if="!blurred"
                    class="line-clamp-2 font-medium text-highlighted @max-[14rem]:line-clamp-none"
                >
                    <template
                        v-for="(segment, segmentIndex) in titleSegments"
                        :key="segmentIndex"
                    >
                        <mark
                            v-if="segment.match"
                            class="bg-(--poster-yellow) px-0.5 text-(--poster-dark)"
                            >{{ segment.text }}
                        </mark>
                        <template v-else>{{ segment.text }}</template>
                    </template>
                </span>

                <NsfwBadge
                    v-if="item.nsfw"
                    class="shrink-0"
                />

                <UBadge
                    :label="t(typeConfig.labelKey)"
                    class="shrink-0"
                    color="neutral"
                    size="sm"
                    variant="outline"
                />

                <span
                    v-if="blurred"
                    class="nsfw-guard__reveal"
                >
                    <UIcon
                        class="size-4"
                        name="i-lucide-eye"
                    />
                    <span>{{ t("nsfw.reveal") }}</span>
                </span>
            </span>

            <span
                v-if="!blurred && breadcrumb"
                class="mt-0.5 block truncate font-mono text-xs text-muted"
                >{{ breadcrumb }}</span
            >

            <span
                v-if="!blurred && snippetSegments.length"
                class="mt-1 line-clamp-2 text-sm/6 text-muted"
            >
                <template
                    v-for="(segment, segmentIndex) in snippetSegments"
                    :key="segmentIndex"
                >
                    <mark
                        v-if="segment.match"
                        class="bg-(--poster-yellow) px-0.5 text-(--poster-dark)"
                        >{{ segment.text }}
                    </mark>
                    <template v-else>{{ segment.text }}</template>
                </template>
            </span>
        </span>

        <UIcon
            v-if="option"
            :class="[blurred ? 'absolute end-3' : 'mt-1', { 'opacity-0': !active }]"
            class="hidden size-4 shrink-0 text-muted transition-opacity sm:block"
            name="i-lucide-corner-down-left"
        />
    </button>
</template>

<style scoped>
    .result {
        container-type: inline-size;
        position: relative;
        scroll-margin-block: 6rem;
        overflow-wrap: anywhere;
        cursor: pointer;
    }

    .result[role="option"] {
        scroll-margin-block: 0.25rem;
    }

    .result-mask {
        position: relative;
        isolation: isolate;
        min-height: 4.75rem;
        flex-wrap: wrap;
        justify-content: center;
    }

    @container (width >= 14rem) {
        .result-mask {
            margin-inline: 1.5rem;
        }
    }

    .result-mask::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: 0;
        color: var(--ui-text-muted);
        background:
            linear-gradient(currentColor 0 0) 0 12% / 42% 1rem,
            linear-gradient(currentColor 0 0) 0 55% / 96% 0.75rem,
            linear-gradient(currentColor 0 0) 0 92% / 74% 0.75rem;
        background-repeat: no-repeat;
        filter: blur(0.45rem);
        opacity: 0.22;
    }

    .result::before {
        content: "";
        position: absolute;
        inset: 0 auto 0 0;
        width: 0.35rem;
        background: var(--poster-blue);
        scale: 1 0;
        transition: scale 0.28s var(--ease-spring);
    }

    .result:is([aria-selected="true"], :hover, :focus-visible) {
        background: var(--ui-bg-elevated);
    }

    .result:is([aria-selected="true"], :hover, :focus-visible)::before {
        scale: 1;
    }
</style>
