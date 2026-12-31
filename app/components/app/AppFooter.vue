<script lang="ts" setup>
    import { licenses } from "#shared/config/licenses";
    import { siteConfig } from "#shared/config/site";

    const { t, locale } = useI18n();
    const { featured } = useLinks();

    const year = new Date().getFullYear();
    const cc = licenses["cc-by-nc-sa-4.0"];

    function isExternal(url: string): boolean {
        return /^https?:\/\//i.test(url);
    }
</script>

<template>
    <footer class="app-footer">
        <div class="container-page grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
            <div class="lg:col-span-7">
                <p class="font-mono text-sm tracking-[0.3em]">{{ siteConfig.mark }}</p>
                <p class="mt-3 text-2xl font-bold">{{ siteConfig.shortName }}</p>
                <p class="mt-2 text-sm opacity-75">
                    © {{ siteConfig.since }}–{{ year }} {{ siteConfig.author }}
                </p>

                <div class="mt-6 flex flex-wrap items-start gap-3">
                    <a
                        :aria-label="t('license.badgeAlt')"
                        :href="cc.url"
                        class="tap-target shrink-0"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        <img
                            :alt="t('license.badgeAlt')"
                            :src="cc.badge"
                            class="h-6 w-auto"
                            height="42"
                            loading="lazy"
                            width="120"
                        />
                    </a>

                    <div class="max-w-md flex-[1_1_15rem] text-sm leading-relaxed opacity-85">
                        <p>{{ t("license.siteLabel") }}</p>
                        <p class="mt-1">{{ t("license.siteNote") }}</p>
                    </div>
                </div>
            </div>

            <div class="lg:col-span-5">
                <p class="poster-kicker opacity-80">{{ t("common.links") }}</p>

                <ul
                    class="mt-2 grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-x-6"
                >
                    <li
                        v-for="link in featured"
                        :key="link.id"
                    >
                        <a
                            :href="localizeInternalUrl(link.url, locale)"
                            :rel="isExternal(link.url) ? 'noopener noreferrer' : undefined"
                            :target="isExternal(link.url) ? '_blank' : undefined"
                            class="inline-flex min-h-11 items-center text-sm opacity-90 transition-opacity hover:opacity-100 hover:underline"
                        >
                            {{ link.label }}
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </footer>
</template>

<style scoped>
    .app-footer {
        overflow-wrap: anywhere;
    }

    a {
        scroll-margin-block: 6rem;
    }

    a:focus-visible {
        outline-color: var(--poster-yellow);
    }
</style>
