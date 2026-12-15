<template>
    <article class="media-card">
        <div class="media-card__media">
            <!-- 影片進入畫面才載入與播放；載入前先顯示同名的 -poster.webp 首幀 -->
            <video ref="videoEl" :poster="posterSrc" preload="none" loop muted playsinline :aria-label="title" class="non-interactive-video">
                <source :src="videoSrc" type="video/mp4" />
            </video>
        </div>

        <div class="media-card__body">
            <h4 class="media-card__title">{{ title }}</h4>
            <p class="media-card__desc">{{ description }}</p>
        </div>
    </article>
</template>

<script setup>
    /*
  MediaCard.vue
  Props:
    - title: 卡片標題 (string)
    - description: 卡片描述 (string)
    - videoSrc: 影片完整路徑 (string)，例："/_videos/reframe/Food.mp4"
      同資料夾需有同名的首幀圖 Food-poster.webp
*/
    import { computed, onBeforeUnmount, onMounted, ref } from "vue";

    const props = defineProps({
        title: { type: String, required: true },
        description: { type: String, required: true },
        videoSrc: { type: String, required: true },
    });

    const posterSrc = computed(() => props.videoSrc.replace(/\.mp4$/, "-poster.webp"));
    const videoEl = ref(null);
    let observer = null;

    onMounted(() => {
        const video = videoEl.value;
        if (!video) return;
        // 使用者偏好減少動態時只顯示首幀，不自動播放
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (!("IntersectionObserver" in window)) {
            video.play().catch(() => {});
            return;
        }
        observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) video.play().catch(() => {});
                else video.pause();
            },
            { rootMargin: "200px 0px" }
        );
        observer.observe(video);
    });

    onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped>
    /* MediaCard video */
    .media-card__media .non-interactive-video {
        pointer-events: none; /* 禁止滑鼠事件（點擊、右鍵、拖曳） */
        user-select: none; /* 禁止選取 */
        width: 100%;
        height: auto;
        display: block;
        margin-bottom: 24px;
    }
    /* MediaCard body */
    .media-card__title {
        text-align: center;
    }
</style>
