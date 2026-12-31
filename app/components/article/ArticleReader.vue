<script lang="ts" setup>
    import type { ArticleCardItem, ArticleDocument } from "#shared/types/article";
    import ArticleHeader from "./ArticleHeader.vue";
    import ArticleBody from "./ArticleBody.vue";
    import ArticleToc from "./ArticleToc.vue";
    import ArticleTools from "./ArticleTools.vue";
    import ArticleNotice from "./ArticleNotice.vue";
    import ArticleNoticeMarkdown from "./ArticleNoticeMarkdown.vue";
    import ArticleSourceNotice from "./ArticleSourceNotice.vue";
    import ArticleRelated from "./ArticleRelated.vue";

    const props = defineProps<{
        article: ArticleDocument;
        readingTime: number;
        related: ArticleCardItem[];
        surround: {
            prev: {
                title: string;
                path: string;
            } | null;
            next: {
                title: string;
                path: string;
            } | null;
        };
    }>();

    const { t } = useI18n();
    const statement = computed(() => props.article.statement?.trim());

    function containsLink(node: unknown): boolean {
        return Array.isArray(node) && (node[0] === "a" || node.slice(2).some(containsLink));
    }

    const content = computed(() => {
        const { article } = props;
        const nodes = article.body?.value;
        if (!Array.isArray(nodes)) {
            return { article };
        }

        const [first] = nodes;
        const repeatTitle =
            Array.isArray(first)
            && first[0] === "h1"
            && first.length === 3
            && first[2] === article.title;
        const value = (repeatTitle ? nodes.slice(1) : nodes).map((node) => {
            if (
                !Array.isArray(node)
                || !["h2", "h3", "h4"].includes(node[0])
                || !containsLink(node)
            ) {
                return node;
            }

            const [tag, attrs, ...children] = node;
            return [tag, { ...attrs, anchor: false }, ...children];
        });

        return {
            headingId: repeatTitle && typeof first[1]?.id === "string" ? first[1].id : undefined,
            article: { ...article, body: { ...article.body, value } },
        };
    });

    const tocLinks = computed(() => props.article.body?.toc?.links ?? []);
    const showToc = computed(() => props.article.toc !== false && tocLinks.value.length > 0);
</script>

<template>
    <article class="article-shell mx-auto">
        <ArticleHeader
            :article="article"
            :heading-id="content.headingId"
            :reading-time="readingTime"
        />

        <figure
            v-if="article.cover"
            class="mt-8"
        >
            <img
                v-if="article.nsfw"
                :alt="article.coverAlt || article.title"
                :src="article.cover"
                class="w-full"
                loading="lazy"
            />
            <NuxtImg
                v-else
                :alt="article.coverAlt || article.title"
                :src="article.cover"
                class="w-full"
                format="webp"
                height="720"
                loading="lazy"
                width="1280"
            />
        </figure>

        <ArticleSourceNotice
            v-if="article.source"
            :source="article.source"
            class="mt-8"
        />

        <ArticleNotice
            v-if="statement"
            :label="t('articles.statement')"
            class="statement-notice mt-8"
        >
            <ArticleNoticeMarkdown :value="statement" />
        </ArticleNotice>

        <div
            v-if="showToc"
            class="mt-8"
        >
            <ArticleToc
                :links="tocLinks"
                variant="mobile"
            />
        </div>

        <div
            :class="
                showToc
                    ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_var(--toc-width)] lg:items-start lg:gap-12'
                    : ''
            "
            class="mt-10"
        >
            <div
                :class="showToc ? '' : 'mx-auto'"
                class="article-column min-w-0"
            >
                <ArticleBody :article="content.article" />

                <PostLicense :license="article.license" />

                <PostSurround
                    :next="surround.next"
                    :prev="surround.prev"
                />

                <ArticleRelated :items="related" />

                <section
                    v-if="article.comments !== false"
                    class="mt-12 border-t border-default pt-6"
                >
                    <h2 class="section-label">
                        {{ t("post.comments") }}
                    </h2>

                    <PostComments />
                </section>
            </div>

            <ArticleTools
                v-if="showToc"
                :links="tocLinks"
            />
        </div>
    </article>
</template>
