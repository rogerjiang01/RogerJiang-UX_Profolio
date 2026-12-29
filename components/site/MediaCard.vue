<!-- 直式卡片：上面放手機畫面（圖片可放大，影片自動循環），下面是標題和說明 -->
<template>
    <article class="media site-card">
        <div class="media__screen">
            <SiteLoopVideo v-if="videoSrc" :src="videoSrc" :label="title" />
            <SiteZoomImage v-else :src="imgSrc" :alt="title" />
        </div>
        <div class="media__text site-prose">
            <h3 class="site-subtitle">{{ title }}</h3>
            <p>{{ description }}</p>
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
</script>

<style scoped>
    .media {
        display: grid;
        grid-template-rows: auto 1fr;
    }
    .media__screen {
        width: min(236px, 72%);
        margin: 40px auto 0;
    }
    .media__text {
        gap: 8px;
        align-content: start;
        padding: 32px 32px 36px;
    }
    @media (max-width: 768px) {
        .media__text {
            padding: 24px 24px 28px;
        }
    }
</style>
