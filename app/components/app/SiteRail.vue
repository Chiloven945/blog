<script lang="ts" setup>
    import NavigationList from "./NavigationList.vue";
    import LocaleSwitcher from "./LocaleSwitcher.vue";
    import ThemeButton from "./ThemeButton.vue";
    import SearchButton from "../search/SearchButton.vue";
    import SettingsButton from "../settings/SettingsButton.vue";
    import { siteConfig } from "#shared/config/site";

    const items = useSiteNavigation();
    const activeKey = useActiveNavKey();
    const localePath = useLocalePath();
    const { t } = useI18n();
</script>

<template>
    <nav
        :aria-label="t('nav.primary')"
        class="site-nav fixed left-4 top-1/2 z-50 hidden max-h-[calc(100dvh-1.5rem)] -translate-y-1/2 flex-col items-center gap-1 overflow-y-auto overscroll-contain border p-1.5 *:shrink-0 xl:flex"
    >
        <NuxtLink
            :aria-label="siteConfig.name"
            :to="localePath('/')"
            class="flex size-10 items-center justify-center overflow-hidden rounded-sm"
        >
            <NuxtImg
                :alt="siteConfig.name"
                class="size-full object-cover"
                format="webp"
                height="40"
                loading="lazy"
                src="/images/avatar/avatar.png"
                width="40"
            />
        </NuxtLink>

        <span
            aria-hidden="true"
            class="my-0.5 h-px w-6 bg-accented"
        />

        <NavigationList
            :active-key="activeKey"
            :items="items"
            variant="rail"
        />

        <span
            aria-hidden="true"
            class="my-0.5 h-px w-6 bg-accented"
        />

        <SearchButton
            size="lg"
            square
        />
        <LocaleSwitcher
            size="lg"
            square
        />
        <ThemeButton
            size="lg"
            square
        />
        <SettingsButton
            size="lg"
            square
        />
    </nav>
</template>
