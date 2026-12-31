<script lang="ts" setup>
    const { t } = useI18n();

    const entry = {
        url: "https://www.chiloven.top",
        avatar: "https://www.chiloven.top/avatar.png",
        name: "Chiloven945",
        color: "#2855a0",
        blog: "Chiloven's Blog",
        desc: "幻想慘死於現實麾下，愛昰墓誌銘。",
    } as const;
</script>

<template>
    <section
        v-reveal
        class="invite reveal"
    >
        <header>
            <h2>{{ t("friends.invite.title") }}</h2>
            <p class="mt-4 text-base/7">{{ t("friends.invite.description") }}</p>
        </header>

        <article>
            <div class="flex flex-wrap items-center gap-5">
                <NuxtImg
                    alt=""
                    class="size-20 shrink-0"
                    format="webp"
                    height="96"
                    loading="lazy"
                    src="/avatar.png"
                    width="96"
                />
                <div class="min-w-0 grow basis-36">
                    <h3 class="text-2xl text-inherit">{{ entry.name }}</h3>
                    <p
                        class="mt-1 font-display-serif text-sm"
                        lang="zh-Hant"
                    >
                        {{ entry.desc }}
                    </p>
                </div>
            </div>
            <dl>
                <div
                    v-for="(value, key) in entry"
                    :key="key"
                >
                    <dt class="font-mono text-xs tracking-widest uppercase">{{ key }}</dt>
                    <dd class="select-all font-mono text-xs sm:text-sm">
                        <span
                            v-if="key === 'color'"
                            :style="{ backgroundColor: entry.color }"
                            aria-hidden="true"
                            class="me-2 inline-block size-3 outline outline-white/40"
                        />
                        {{ value }}
                    </dd>
                </div>
            </dl>
        </article>
    </section>
</template>

<style scoped>
    .invite {
        display: grid;
        grid-template-columns: 31.25% 1fr;
        align-items: start;
        gap: 6.25%;
        margin-top: clamp(5rem, 9vw, 8rem);
        overflow-wrap: anywhere;
    }

    header {
        margin: 3rem -30% 0 -50vw;
        padding: clamp(1.5rem, 4vw, 3rem) 40% clamp(1.5rem, 4vw, 3rem) 50vw;
        background: var(--poster-yellow);
        color: var(--poster-dark);
    }

    h2 {
        font-size: clamp(1.625rem, 3vw, 3rem);
        letter-spacing: -0.04em;
        color: inherit;
    }

    article {
        padding: clamp(1.5rem, 4vw, 3rem);
        padding-right: 50vw;
        margin-right: -50vw;
        background: var(--poster-navy);
        color: var(--poster-white);
    }

    dl {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1.25rem 2rem;
        margin-top: 1.75rem;
        padding-top: 1.5rem;
        border-top: 1px solid color-mix(in srgb, currentColor 30%, transparent);
    }

    @container (width < 57rem) {
        dl {
            grid-template-columns: minmax(0, 1fr);
        }
    }

    @container (width < 45rem) {
        .invite {
            grid-template-columns: minmax(0, 1fr);
            gap: 0;
        }

        header {
            margin: 0 6.25% -1.5rem -50vw;
            padding: 1.75rem 6.25% 3.25rem 50vw;
        }

        article {
            margin-left: 6.25%;
        }
    }
</style>
