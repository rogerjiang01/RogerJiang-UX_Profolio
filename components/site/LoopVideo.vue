<!-- 靜音循環影片：進入畫面才播，離開就暫停。開啟「減少動態效果」時不自動播，改成按播放鍵才播。 -->
<template>
    <div class="loop-video">
        <video ref="el" :src="`${src}#t=0.001`" :poster="poster || undefined" loop muted playsinline preload="metadata" :aria-label="label" @play="playing = true" @pause="playing = false" />
        <button v-if="manual && !decorative" type="button" class="loop-video__button" :class="{ 'is-playing': playing }" :aria-label="`${playing ? '暫停' : '播放'}：${label}`" @click="toggle"></button>
    </div>
</template>

<script setup>
    defineProps({
        src: { type: String, required: true },
        poster: { type: String, default: "" },
        label: { type: String, required: true },
        decorative: { type: Boolean, default: false }, // 整張卡片是連結時用，不放播放鍵
    });

    const el = ref(null);
    const manual = ref(false);
    const playing = ref(false);
    const play = () => el.value?.play().catch(() => {});
    const toggle = () => (el.value.paused ? play() : el.value.pause());

    let observer;
    onMounted(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            manual.value = true;
            return;
        }
        observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : el.value?.pause()));
        observer.observe(el.value);
    });
    onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped>
    .loop-video {
        position: relative;
    }
    .loop-video video {
        display: block;
        width: 100%;
        height: auto;
        border-radius: 12% / 5.9%; /* 影片四角是白底，沿著手機外框裁掉 */
    }
    .loop-video__button {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        width: 100%;
        padding: 0;
        border: 0;
        background: none;
    }
    .loop-video__button::before {
        content: "";
        grid-area: 1 / 1;
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: var(--s-accent);
    }
    .loop-video__button::after {
        content: "";
        grid-area: 1 / 1;
        width: 20px;
        height: 24px;
        margin-left: 6px;
        background: #fff;
        clip-path: polygon(0 0, 100% 50%, 0 100%);
    }
    .loop-video__button.is-playing::before,
    .loop-video__button.is-playing::after {
        opacity: 0; /* 播放中不擋畫面，再點一下就暫停 */
    }
</style>
