<script lang="ts" setup>
    const progress = ref(0);

    function update() {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        progress.value = max > 0 ? Math.min(100, Math.max(0, (doc.scrollTop / max) * 100)) : 0;
    }

    onMounted(() => {
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
    });

    onBeforeUnmount(() => {
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
    });
</script>

<template>
    <div
        aria-hidden="true"
        class="pointer-events-none me-3 h-1 flex-1 bg-accented lg:fixed lg:inset-x-0 lg:top-0 lg:z-40 lg:me-0 lg:h-0.5 lg:bg-transparent"
    >
        <div
            :style="{ transform: `scaleX(${progress / 100})` }"
            class="h-full origin-left bg-primary transition-transform duration-150"
        />
    </div>
</template>
