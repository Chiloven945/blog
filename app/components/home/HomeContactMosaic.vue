<script lang="ts" setup>
    import type { LinkItem } from "#shared/schemas/links";

    const props = defineProps<{
        links: LinkItem[];
    }>();

    const { t, locale } = useI18n();
    const groups = computed(() => [
        props.links.filter((link) => !link.featured),
        props.links.filter((link) => link.featured),
    ]);

    function description(link: LinkItem): string {
        return link.description[locale.value] ?? link.description.en ?? "";
    }

    function isExternal(link: LinkItem): boolean {
        return /^https?:\/\//i.test(link.url);
    }
</script>

<template>
    <section
        id="links"
        class="home-section contact"
    >
        <header
            v-reveal
            class="reveal"
        >
            <span class="poster-kicker">09&emsp;{{ t("home.contact") }}</span>
            <h2 class="home-title">Contact</h2>
        </header>
        <ul
            v-for="(group, index) in groups"
            :key="index"
            :class="{ featured: index === 1 }"
        >
            <li
                v-for="(link, order) in group"
                :key="link.id"
                v-reveal="order * 60"
                class="reveal"
            >
                <a
                    :href="localizeInternalUrl(link.url, locale)"
                    :rel="isExternal(link) ? 'noopener noreferrer' : undefined"
                    :target="isExternal(link) ? '_blank' : undefined"
                >
                    <NuxtImg
                        v-if="link.image"
                        :src="link.image"
                        alt=""
                        class="mark"
                        format="webp"
                        height="36"
                        loading="lazy"
                        width="36"
                    />
                    <UIcon
                        v-else-if="link.icon"
                        :name="link.icon"
                        class="mark"
                    />
                    <strong>{{ link.label }}</strong>
                    <span class="description">{{ description(link) }}</span>
                    <AppLinkArrow
                        class="arrow"
                        horizontal
                    />
                </a>
            </li>
        </ul>
    </section>
</template>

<style scoped>
    .contact {
        display: grid;
        grid-template-columns: 37.5cqw 37.5cqw;
        gap: 3.125cqw 6.25cqw;
        padding: 12.5cqw 6.25cqw 6.25cqw 12.5cqw;
    }

    li {
        border-top: 1px solid var(--poster-line);
    }

    a {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        column-gap: 1rem;
        padding-block: 1rem;
        line-height: 1.4;
    }

    .mark {
        grid-row: 1 / 3;
        width: 1.25em;
        height: 1.25em;
        object-fit: contain;
    }

    strong {
        grid-column: 2;
        font-size: clamp(1.125rem, 1.65cqw, 1.5rem);
        letter-spacing: -0.025em;
    }

    .description {
        grid-column: 2;
        font-size: clamp(0.875rem, 1.1cqw, 1rem);
        text-wrap: balance;
    }

    .description:lang(zh) {
        word-break: keep-all;
    }

    .arrow {
        grid-area: 1 / 3 / 3;
        font-size: 1.25em;
    }

    a:hover {
        text-decoration: none;
    }

    a:is(:hover, :focus-visible) strong {
        text-decoration: underline;
    }

    .featured {
        grid-area: 1 / 2 / 3;
        align-self: center;
    }

    .featured li {
        --reveal-x: 9cqw;
        --reveal-y: 0;
        transition: transform 0.45s var(--ease-spring);
        margin-right: -50vw;
        padding-right: 50vw;
        border: none;
        background: var(--poster-blue);
        color: var(--poster-white);
    }

    .featured li:nth-child(3n + 2) {
        margin-left: 6.25cqw;
        background: var(--poster-sky);
        color: var(--poster-ink);
    }

    .featured li:nth-child(3n) {
        margin-left: 3.125cqw;
        background: var(--poster-yellow);
        color: var(--poster-dark);
    }

    .featured a {
        padding: 3.125cqw 0 3.125cqw 3.125cqw;
        font-size: clamp(1.25rem, 2.25cqw, 2rem);
    }

    .featured strong {
        font-size: clamp(1.75rem, 3.125cqw, 3rem);
        letter-spacing: -0.045em;
    }

    @media (max-width: 767px) {
        .contact {
            grid-template-columns: 1fr;
            gap: 6.25cqw;
            padding: 12.5cqw 6.25cqw;
        }

        .featured {
            grid-area: auto;
        }

        .featured a {
            padding: 6.25cqw 0 6.25cqw 6.25cqw;
        }
    }

    @media (hover: hover) and (prefers-reduced-motion: no-preference) {
        .featured li:is(:hover, :focus-within) {
            transform: translateX(-1.5cqw);
        }
    }
</style>
