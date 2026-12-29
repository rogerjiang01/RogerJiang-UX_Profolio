<!-- 點一下放大的圖片，用鍵盤也能打開 -->
<template>
    <button type="button" class="zoom-image" @click="open = true">
        <img :src="src" :alt="alt" loading="lazy" />
        <span class="zoom-image__hint" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="8.5" cy="8.5" r="5.5" /><path d="M12.75 12.75 17 17M8.5 6.25v4.5M6.25 8.5h4.5" /></svg>
        </span>
        <ImageLightbox v-model:show="open" :image="src" :alt="alt" :aria-label="alt" />
    </button>
</template>

<script setup>
    import ImageLightbox from "~/components/ImageLightbox.vue";

    defineProps({
        src: { type: String, required: true },
        alt: { type: String, required: true },
    });

    const open = ref(false);
</script>

<style scoped>
    .zoom-image {
        position: relative;
        display: block;
        width: 100%;
        padding: 0;
        border: 0;
        background: none;
        cursor: zoom-in;
    }
    .zoom-image img {
        display: block;
        width: 100%;
        height: auto;
    }
    /* 右下角的放大提示 */
    .zoom-image__hint {
        position: absolute;
        right: -12px;
        bottom: -12px;
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 0 0 1px var(--s-line), 0 2px 8px rgba(0, 0, 0, 0.1);
        color: var(--s-ink);
        transition: color 0.15s;
    }
    .zoom-image__hint svg {
        width: 20px;
        height: 20px;
    }
    .zoom-image:hover .zoom-image__hint {
        color: var(--s-accent);
    }
</style>
