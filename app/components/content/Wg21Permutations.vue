<script lang="ts" setup>
    import { I18nT } from "vue-i18n";

    const { t, locale } = useI18n();
    const initializers = [" = 1", "(1)", "{1}", " = {1}"];
    const withInt = 181440;
    const withoutInt = 20160;
    const total = (withInt + withoutInt) * initializers.length;
    const current = ref(543209);

    const declaration = computed(() => {
        const words = "inline static thread_local constinit const unsigned long long".split(" ");
        const index = current.value - 1;
        let rank = Math.floor(index / initializers.length);
        let count = withInt;
        if (rank < withInt) {
            words.push("int");
        } else {
            rank -= withInt;
            count = withoutInt;
        }

        const result: string[] = [];
        while (words.length) {
            for (const [i, word] of words.entries()) {
                if (word === words[i - 1]) continue;
                const copies = word === words[i + 1] ? 2 : 1;
                const size = (count * copies) / words.length;
                if (rank < size) {
                    result.push(word);
                    words.splice(i, 1);
                    count = size;
                    break;
                }
                rank -= size;
            }
        }
        return `${result.join(" ")} shit${initializers[index % initializers.length]};`;
    });

    function select(event: Event) {
        const input = event.target as HTMLInputElement;
        if (input.validity.valid) current.value = input.valueAsNumber;
        if (event.type === "change") input.value = String(current.value);
    }

    function shuffle() {
        const offset = Math.floor(Math.random() * (total - 1));
        current.value = ((current.value + offset) % total) + 1;
    }
</script>

<template>
    <section
        :aria-label="t('wg21.label')"
        class="my-6 rounded-sm border border-default bg-muted p-4 text-sm"
    >
        <div class="flex flex-wrap items-center justify-between gap-2">
            <I18nT
                keypath="wg21.variant"
                scope="global"
                tag="label"
            >
                <template #number>
                    <input
                        :max="total"
                        :value="current"
                        class="w-23 border-b border-primary bg-default px-1 text-center font-mono text-base text-primary"
                        inputmode="numeric"
                        min="1"
                        required
                        type="number"
                        @change="select"
                        @input="select"
                    />
                </template>
            </I18nT>
            <span class="text-muted">{{
                t("wg21.total", { count: total.toLocaleString(locale) })
            }}</span>
        </div>
        <output
            aria-live="polite"
            class="my-5 block font-mono wrap-anywhere"
            >{{ declaration }}</output
        >
        <div class="flex flex-wrap items-center gap-3">
            <UButton @click="shuffle">{{ t("wg21.shuffle") }}</UButton>
            <UButton
                variant="link"
                @click="current = (current % total) + 1"
                >{{ t("wg21.next") }}</UButton
            >
            <a
                class="ms-auto text-primary hover:underline"
                download
                href="/downloads/how-wg21-poop/try-it.py"
            >
                {{ t("wg21.download") }}
            </a>
        </div>
    </section>
</template>
