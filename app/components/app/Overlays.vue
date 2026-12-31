<script lang="ts" setup>
    const { isOpen: searchOpen, toggle: toggleSearch } = useSearchModal();
    const { isOpen: settingsOpen } = useSettingsModal();
    const loadSearch = computed<boolean>((loaded) => loaded || searchOpen.value);
    const loadSettings = computed<boolean>((loaded) => loaded || settingsOpen.value);

    function onGlobalKeydown(event: KeyboardEvent) {
        if (
            (event.metaKey || event.ctrlKey)
            && event.key.toLowerCase() === "k"
            && !event.isComposing
        ) {
            event.preventDefault();
            if (!event.repeat && !settingsOpen.value) toggleSearch();
        }
    }

    onMounted(() => window.addEventListener("keydown", onGlobalKeydown));
    onBeforeUnmount(() => window.removeEventListener("keydown", onGlobalKeydown));
</script>

<template>
    <LazySearchModal v-if="loadSearch" />
    <LazySettingsModal v-if="loadSettings" />
</template>
