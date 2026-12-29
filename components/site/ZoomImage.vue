<!-- 點一下放大的圖片，用鍵盤也能打開 -->
<template>
    <button type="button" class="zoom-image" @click="open = true">
        <img :src="src" :alt="alt" loading="lazy" />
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
</style>
