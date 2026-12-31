<script lang="ts" setup>
    import remarkBreaks from "remark-breaks";

    defineProps<{ value: string }>();

    const parserOptions = {
        remark: { plugins: { "remark-breaks": { instance: remarkBreaks } } },
    };
</script>

<template>
    <div class="min-w-0">
        <MDC
            v-slot="{ body, error }"
            :parser-options="parserOptions"
            :value="value"
        >
            <ContentRenderer
                v-if="body"
                :value="{ body }"
                class="*:first:mt-0 *:last:mb-0 [&_p]:leading-relaxed"
            />
            <p
                v-else-if="error"
                class="whitespace-pre-line leading-relaxed"
            >
                {{ value }}
            </p>
        </MDC>
    </div>
</template>
