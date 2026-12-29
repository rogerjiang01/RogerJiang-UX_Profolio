<template>
    <article class="media-card">
        <div class="media-card__media">
            <video v-if="videoSrc" :src="videoSrc" autoplay loop muted playsinline :aria-label="title" class="non-interactive-video" />
            <img v-else :src="imgSrc" :alt="title" class="pointer" @click="$emit('open')" />
        </div>

        <div class="media-card__body">
            <h4 class="media-card__title">{{ title }}</h4>
            <p class="media-card__desc">{{ description }}</p>
        </div>
    </article>
</template>

<script setup>
    defineProps({
        title: { type: String, required: true },
        description: { type: String, required: true },
        imgSrc: { type: String, default: "" },
        videoSrc: { type: String, default: "" },
    });
    defineEmits(["open"]);
</script>

<style scoped>
    /* 影片（同 MediaCard） */
    .media-card__media .non-interactive-video {
        pointer-events: none;
        user-select: none;
        width: 100%;
        height: auto;
        display: block;
        margin-bottom: 24px;
    }
    .media-card__media img {
        width: 100%;
        height: auto;
        display: block;
        margin-bottom: 24px;
    }
    .pointer {
        cursor: pointer;
    }
    .media-card__title {
        text-align: center;
    }
</style>
