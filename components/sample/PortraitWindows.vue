<!-- 照片概念 B：Logo 的三塊是三扇窗，各看到他的一面，也各通往一個頁面。 -->
<template>
    <div class="windows">
        <NuxtLink v-for="(w, i) in windows" :key="w.shape" :to="w.to" class="window" :class="`window--${w.shape}`" :style="{ '--i': i }">
            <img :src="w.src" alt="" />
            <span class="window__label"><span :class="{ en: w.latin }">{{ w.label }}</span></span>
        </NuxtLink>
    </div>
</template>

<script setup>
    const { to } = useSample();
    const windows = computed(() => [
        { shape: "r1", src: "/images/sample/coffee.jpg", label: "Laeta", latin: true, to: to("/sample/ming/laeta") },
        { shape: "r2", src: "/images/sample/camera.jpg", label: "StreetSnap", latin: true, to: "/streetsnap" },
        { shape: "j", src: "/images/sample/roger_tall.jpg", label: "關於我", to: "/about" },
    ]);
</script>

<style scoped>
    /* 位置、大小和圓角都由 Logo 原始路徑換算成百分比 */
    .windows {
        position: relative;
        width: 100%;
        aspect-ratio: 57 / 62;
    }
    .window {
        position: absolute;
        overflow: hidden;
        background: #33a6b8;
        animation: window-block 0.5s var(--s-ease) calc(var(--i) * 0.08s) backwards;
    }
    .window--r1 {
        left: 0;
        top: 0;
        width: 46.15%;
        height: 42.86%;
        border-radius: 33.3% 50% 50% 0 / 33.3% 50% 50% 0;
    }
    .window--r2 {
        left: 0;
        bottom: 0;
        width: 46.15%;
        height: 42.86%;
        border-radius: 0 66.7% 0 0 / 0 66.7% 0 0;
    }
    .window--j {
        right: 0;
        top: 0;
        width: 38.46%;
        height: 100%;
        border-radius: 40% 0 100% 0 / 14.3% 0 35.5% 0;
    }
    .window img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s var(--s-ease);
        animation: window-open 0.6s ease calc(0.6s + var(--i) * 0.18s) backwards;
    }
    .window:hover img {
        transform: scale(1.04);
    }
    .window__label {
        position: absolute;
        left: 0;
        bottom: 0;
        padding: 8px 14px 10px;
        background: var(--s-bg);
        border-top-right-radius: 14px;
        font-family: var(--s-title);
        font-size: 18px;
        font-weight: var(--s-title-weight);
        line-height: 1.4;
        color: var(--s-ink);
        transform: translateY(101%);
        transition: transform 0.3s var(--s-ease);
    }
    /* J 的左下是圓弧，標籤改放右上直角 */
    .window--j .window__label {
        inset: 0 0 auto auto;
        border-radius: 0 0 0 14px;
        transform: translateY(-101%);
    }
    .window:hover .window__label,
    .window:focus-visible .window__label {
        transform: none;
    }
    /* 觸控沒有滑過，直接顯示標籤 */
    @media (hover: none) {
        .window .window__label {
            transform: none;
            font-size: 14px;
            padding: 6px 10px 6px;
        }
    }
    @keyframes window-block {
        from {
            opacity: 0;
            transform: translateY(24px);
        }
    }
    /* 先是實心 Logo，再一扇一扇打開 */
    @keyframes window-open {
        from {
            opacity: 0;
        }
    }
</style>
