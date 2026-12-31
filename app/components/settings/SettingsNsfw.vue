<script lang="ts" setup>
    import { isNsfwPath } from "~/utils/nsfw";

    const { t, locale } = useI18n();
    const route = useRoute();
    const { enabled, blur, enable, disable, setBlur } = useNsfwPreferences();
    const { pendingNext, consume, cancel } = useNsfwLinkHandoff();

    const confirmOpen = ref(false);
    const acknowledged = ref(false);

    function onShowUpdate(value: boolean) {
        if (value) {
            // Enabling is an explicit choice that must be acknowledged in the
            // warning dialog.
            acknowledged.value = false;
            confirmOpen.value = true;
            return;
        }

        disableContent();
    }

    function confirmEnable() {
        if (!acknowledged.value) {
            return;
        }

        enable();
        confirmOpen.value = false;

        // If Settings was opened from a blocked NSFW deep link, continue to the
        // validated target now that the reader has opted in.
        const next = consume();

        if (next) {
            void navigateTo(next, { replace: true });
        }
    }

    function cancelConfirm() {
        confirmOpen.value = false;
    }

    // Dismissing the warning without enabling counts as a cancel: reset the
    // acknowledgement and drop any pending blocked-link handoff.
    watch(confirmOpen, (open) => {
        if (open) {
            return;
        }

        acknowledged.value = false;

        if (!enabled.value) {
            cancel();
        }
    });

    function disableContent() {
        disable();

        // Leaving the preference on while viewing protected content would expose
        // it, so drop to the matching normal list page first.
        if (!isNsfwPath(route.path)) {
            return;
        }

        const kind = route.path.match(/\/nsfw\/(articles|novels|series)\b/)?.[1] ?? "articles";
        // Replace so the browser Back button does not return to the route the
        // reader has just disabled.
        void navigateTo(`/${locale.value}/${kind}`, { replace: true });
    }
</script>

<template>
    <div>
        <NsfwRequiredNotice v-if="pendingNext" />

        <SettingsRow
            :description="t('settings.content.nsfwHint')"
            :label="t('settings.content.nsfw')"
        >
            <USwitch
                :aria-label="t('settings.content.nsfw')"
                :model-value="enabled"
                @update:model-value="onShowUpdate"
            />
        </SettingsRow>

        <SettingsRow
            :description="t('settings.content.blurHint')"
            :disabled="!enabled"
            :label="t('settings.content.blur')"
        >
            <USwitch
                :aria-label="t('settings.content.blur')"
                :disabled="!enabled"
                :model-value="blur"
                @update:model-value="setBlur"
            />
        </SettingsRow>

        <UModal
            v-model:open="confirmOpen"
            :description="t('settings.content.confirmBody')"
            :title="t('settings.content.confirmTitle')"
            :ui="{ content: 'w-[calc(100%-1.5rem)] max-w-lg rounded-none shadow-none' }"
        >
            <template #content>
                <div class="flex min-h-0 max-h-[90dvh] flex-col">
                    <div class="min-h-0 overflow-y-auto overscroll-contain wrap-anywhere">
                        <header
                            :style="{
                                borderColor:
                                    'color-mix(in oklab, var(--ui-error) 45%, var(--ui-border))',
                            }"
                            class="border-b p-[min(5vw,1.25rem)]"
                        >
                            <p
                                :style="{ color: 'var(--ui-error)' }"
                                class="font-mono text-[min(.75rem,4vw)] tracking-[0.2em] uppercase"
                            >
                                {{ t("settings.content.confirmEyebrow") }}
                            </p>
                            <h2
                                class="mt-2 font-display-sans text-[min(1.25rem,7vw)] font-bold text-highlighted"
                            >
                                {{ t("settings.content.confirmTitle") }}
                            </h2>
                        </header>

                        <div class="flex flex-col gap-4 p-[min(5vw,1.25rem)]">
                            <div
                                :style="{
                                    borderInlineStartColor: 'var(--ui-error)',
                                    backgroundColor:
                                        'color-mix(in oklab, var(--ui-error) 7%, transparent)',
                                }"
                                class="flex gap-3 border border-s-2 border-default p-[min(3vw,1rem)]"
                            >
                                <UIcon
                                    :style="{ color: 'var(--ui-error)' }"
                                    aria-hidden="true"
                                    class="mt-1 hidden size-4 shrink-0 sm:block"
                                    name="i-lucide-circle-alert"
                                />
                                <div
                                    class="min-w-0 flex-1 space-y-2 text-sm leading-relaxed text-default"
                                >
                                    <p>{{ t("settings.content.legalNotice") }}</p>
                                    <p>{{ t("settings.content.legalDisclaimer") }}</p>
                                </div>
                            </div>

                            <UCheckbox
                                v-model="acknowledged"
                                :label="t('settings.content.acknowledge')"
                                data-testid="nsfw-consent"
                            />
                        </div>
                    </div>

                    <footer
                        class="flex shrink-0 justify-end gap-2 border-t border-default p-[min(4vw,1rem)]"
                    >
                        <UButton
                            autofocus
                            class="min-h-11 px-[min(3vw,.75rem)]"
                            color="neutral"
                            variant="soft"
                            @click="cancelConfirm"
                        >
                            {{ t("settings.content.cancel") }}
                        </UButton>
                        <UButton
                            :disabled="!acknowledged"
                            class="min-h-11 px-[min(3vw,.75rem)]"
                            color="error"
                            @click="confirmEnable"
                        >
                            {{ t("settings.content.enable") }}
                        </UButton>
                    </footer>
                </div>
            </template>
        </UModal>
    </div>
</template>
