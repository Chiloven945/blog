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
        class="site-nav @container fixed left-1/2 top-4 z-50 hidden w-[min(96%,54rem)] -translate-x-1/2 items-center gap-1 border p-1.5 md:flex xl:hidden"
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
            class="mx-1 h-6 w-px bg-accented"
        />

        <NavigationList
            :active-key="activeKey"
            :items="items"
            variant="dock"
        />

        <span
            aria-hidden="true"
            class="mx-1 h-6 w-px bg-accented"
        />

        <SearchButton />
        <LocaleSwitcher square />
        <ThemeButton />
        <SettingsButton />
    </nav>
</template>
