<script lang="ts" setup>
    import { siteConfig } from "#shared/config/site";
    import { fallbackFonts, fontPreloadLink, resolveFontFiles } from "~/utils/fonts";

    const { t, locale } = useI18n();
    const route = useRoute();
    const head = useLocaleHead({ seo: false });

    // Restore the NSFW preference after hydration. The state is shared via
    // `useState`, so the settings UI and NSFW surfaces read the same values.
    useNsfwPreferences();

    // Once the reader opts in, start loading the lightweight NSFW metadata
    // manifest so browsing surfaces can merge it without layout chaos.
    useNsfwContentIndex();

    // Explain a blocked NSFW deep link after hydration: the edge Worker says which
    // protected path was requested, and the reader opts in from Settings -> Content.
    const { handle: handleNsfwHandoff } = useNsfwLinkHandoff();

    onMounted(() => handleNsfwHandoff());

    watch(
        () => route.query.nsfw,
        () => {
            handleNsfwHandoff();
        },
    );

    useHead(() => ({
        htmlAttrs: head.value.htmlAttrs ?? {},
        meta: [
            { property: "og:locale", content: resolveOgLocale(locale.value) },
            { property: "og:site_name", content: siteConfig.name },
        ],
        link: [
            {
                key: "fallback-fonts",
                rel: "stylesheet",
                href:
                    !import.meta.dev && route.meta.layout === "home"
                        ? `/home-fonts/${locale.value}.css`
                        : fallbackFonts(locale.value),
            },
            {
                rel: "icon",
                type: "image/png",
                href: "/favicon-32.png",
            },
            {
                rel: "icon",
                type: "image/x-icon",
                href: "/favicon.ico",
            },
            {
                rel: "apple-touch-icon",
                href: "/apple-touch-icon.png",
            },
            {
                rel: "alternate",
                type: "application/rss+xml",
                title: siteConfig.name,
                href: `${siteConfig.domain}/${locale.value}/rss.xml`,
            },
            // Only the active locale's UI sans is preloaded; the reading serif
            // is preloaded per route (see pages/articles/[slug].vue and
            // pages/novels/[slug].vue).
            fontPreloadLink(resolveFontFiles(locale.value).sans),
        ],
    }));
</script>

<template>
    <UApp>
        <a
            class="skip-link"
            href="#main"
            >{{ t("common.skipToContent") }}</a
        >

        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>

        <AppOverlays />
    </UApp>
</template>
