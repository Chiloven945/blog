<script lang="ts" setup>
    import type { NuxtError } from "#app";
    import { fallbackFonts } from "~/utils/fonts";

    const props = defineProps<{ error: NuxtError }>();
    const { t, locale } = useI18n();
    const localePath = useLocalePath();
    const head = useLocaleHead({ seo: false });

    const isNotFound = computed(() => props.error.statusCode === 404);
    const title = computed(() =>
        isNotFound.value ? t("error.notFoundTitle") : t("error.genericTitle"),
    );

    useHead(() => ({
        title: `${props.error.statusCode} · ${title.value.replaceAll("\n", " ")}`,
        htmlAttrs: head.value.htmlAttrs,
        meta: [{ name: "robots", content: "noindex" }],
        link: [{ key: "fallback-fonts", rel: "stylesheet", href: fallbackFonts(locale.value) }],
    }));

    function handleBackHome() {
        clearError({ redirect: localePath("/") });
    }
</script>

<template>
    <UApp>
        <div class="app-shell">
            <AppFloatingNavigation />

            <main
                id="main"
                class="container-page flex flex-1 flex-col items-start justify-center py-16"
                tabindex="-1"
            >
                <AppPageBanner
                    :description="isNotFound ? undefined : error.statusMessage"
                    :title="title"
                    class="error-banner w-full"
                >
                    <template #label>
                        {{ isNotFound ? t("error.notFoundEyebrow") : error.statusCode }}
                    </template>
                </AppPageBanner>
                <UButton
                    class="mt-8"
                    size="xl"
                    @click="handleBackHome"
                >
                    <template #leading>
                        <AppLinkArrow
                            back
                            class="size-6"
                            horizontal
                        />
                    </template>
                    {{ t("error.backHome") }}
                </UButton>
            </main>
        </div>
        <AppOverlays />
    </UApp>
</template>

<style scoped>
    .error-banner :deep(h1) {
        white-space: pre-line;
        font-family: var(--font-display-serif);
        font-size: clamp(1.25rem, 5.5cqw, 4rem);
        line-height: 1.4;
        letter-spacing: -0.03em;
    }
</style>
