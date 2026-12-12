<script lang="ts" setup>
const {t} = useI18n()

const entry = {
    url: 'https://www.chiloven.top',
    avatar: 'https://www.chiloven.top/avatar.png',
    name: 'Chiloven945',
    color: '#527398',
    blog: "Chiloven's Blog",
    desc: '幻想慘死於現實麾下，愛昰墓誌銘。',
} as const

const host = entry.url.replace(/^https?:\/\//, '')
const avatarSrc = '/avatar.png'
</script>

<template>
    <section v-reveal class="reveal mt-16 border-t border-default pt-10">
        <header class="max-w-2xl">
            <h2 class="text-2xl font-bold tracking-tight text-highlighted">
                {{ t('friends.invite.title') }}
            </h2>
            <p class="mt-3 text-sm/6 text-muted">{{ t('friends.invite.description') }}</p>
        </header>

        <article
                class="group relative mt-6 overflow-hidden rounded-sm border border-default bg-default p-6 transition-ui hover:border-primary"
        >
            <span
                    aria-hidden="true"
                    class="absolute inset-y-0 left-0 w-1"
                    :style="{backgroundColor: entry.color}"
            />

            <div class="flex items-start gap-5">
                <img
                        :alt="entry.name"
                        :src="avatarSrc"
                        class="size-16 shrink-0 rounded-sm border border-default object-cover"
                        height="180"
                        loading="lazy"
                        referrerpolicy="no-referrer"
                        width="180"
                >

                <div class="min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 class="text-lg font-bold text-highlighted">{{ entry.name }}</h3>
                        <span
                                class="rounded-full border border-default px-2 py-0.5 font-mono text-[10px] tracking-[0.15em] text-muted uppercase"
                        >
                            {{ entry.blog }}
                        </span>
                    </div>
                    <p class="mt-2 text-sm/6 text-muted">{{ entry.desc }}</p>
                </div>
            </div>

            <dl class="mt-6 grid gap-x-6 gap-y-4 border-t border-default pt-4 sm:grid-cols-2">
                <div>
                    <dt class="font-mono text-[10px] tracking-[0.2em] text-muted lowercase">url</dt>
                    <dd class="mt-1 select-all break-words font-mono text-xs text-highlighted">{{ host }}</dd>
                </div>

                <div>
                    <dt class="font-mono text-[10px] tracking-[0.2em] text-muted lowercase">avatar</dt>
                    <dd class="mt-1 select-all break-words font-mono text-xs text-highlighted">
                        {{ entry.avatar.replace(/^https?:\/\//, '') }}
                    </dd>
                </div>

                <div>
                    <dt class="font-mono text-[10px] tracking-[0.2em] text-muted lowercase">name</dt>
                    <dd class="mt-1 select-all font-mono text-xs text-highlighted">{{ entry.name }}</dd>
                </div>

                <div>
                    <dt class="font-mono text-[10px] tracking-[0.2em] text-muted lowercase">color</dt>
                    <dd class="mt-1 flex items-center gap-2 select-all font-mono text-xs text-highlighted">
                        <span
                                aria-hidden="true"
                                class="size-3 shrink-0 rounded-full border border-default"
                                :style="{backgroundColor: entry.color}"
                        />
                        {{ entry.color }}
                    </dd>
                </div>

                <div>
                    <dt class="font-mono text-[10px] tracking-[0.2em] text-muted lowercase">blog</dt>
                    <dd class="mt-1 select-all font-mono text-xs text-highlighted">{{ entry.blog }}</dd>
                </div>

                <div>
                    <dt class="font-mono text-[10px] tracking-[0.2em] text-muted lowercase">desc</dt>
                    <dd class="mt-1 select-all break-words font-mono text-xs text-highlighted">{{ entry.desc }}</dd>
                </div>
            </dl>
        </article>
    </section>
</template>
