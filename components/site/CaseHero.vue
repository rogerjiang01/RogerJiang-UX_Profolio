<!-- 案例頁開頭：標題和副標在上，照片與畫面放在圓角卡片裡。title 插槽放 Logo 或標題。 -->
<template>
    <section class="hero">
        <div class="site-column">
            <h1 class="hero__title site-rise"><slot name="title" /></h1>
            <p class="hero__subtitle site-rise" style="--i: 1"><slot name="subtitle">{{ subtitle }}</slot></p>
        </div>
        <div class="hero__card site-rise" :class="{ 'hero__card--full': photoFull }" style="--i: 2">
            <picture>
                <source v-if="photoMobile" media="(max-width: 768px)" :srcset="photoMobile" />
                <img class="hero__photo" :src="photo" alt="" :style="{ '--focus': focusMobile }" />
            </picture>
            <div v-if="phone" class="hero__phone">
                <SiteLoopVideo v-if="phoneVideo" class="hero__screen" :src="phoneVideo" :poster="phonePoster" :label="phoneAlt" decorative />
                <img :src="phone" :alt="phoneVideo ? '' : phoneAlt" />
            </div>
        </div>
    </section>
</template>

<script setup>
    defineProps({
        subtitle: { type: String, default: "" },
        photo: { type: String, required: true },
        photoMobile: { type: String, default: "" },
        focusMobile: { type: String, default: "62% 50%" }, // 手機版照片的對焦位置
        photoFull: { type: Boolean, default: false }, // 顯示完整的 3:2 照片，不裁切
        phone: { type: String, default: "" },
        phoneVideo: { type: String, default: "" }, // 有影片時，phone 放螢幕透明的手機外框
        phonePoster: { type: String, default: "" },
        phoneAlt: { type: String, default: "" },
    });
</script>

<style scoped>
    .hero {
        padding: 48px 0 40px;
    }
    .hero__title {
        margin: 0 0 20px;
        line-height: 0;
    }
    .hero__subtitle {
        margin: 0;
        font-family: var(--s-title);
        font-size: 44px;
        font-weight: var(--s-title-weight);
        line-height: 1.35;
        color: var(--s-ink);
        white-space: nowrap;
    }
    .hero__subtitle :slotted(span:not(.en)) {
        display: inline-block; /* 只在詞組之間換行 */
    }
    .hero__card {
        position: relative;
        width: min(var(--s-wide), 100% - 80px);
        height: 640px;
        margin: 48px auto 0;
        overflow: hidden;
        border-radius: var(--s-radius);
    }
    .hero__card.hero__card--full {
        height: auto;
        aspect-ratio: 3 / 2;
    }
    .hero__photo {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    .hero__phone {
        position: absolute;
        right: 120px;
        top: 72px;
        width: 340px;
        height: auto;
        animation: hero-phone 0.7s var(--s-ease) 0.45s backwards;
    }
    .hero__phone img {
        position: relative;
        display: block;
        width: 100%;
        height: auto;
    }
    /* 影片對齊 laeta_frame.png 的螢幕位置 */
    .hero__phone .hero__screen {
        position: absolute;
        left: 7.24%;
        top: 3.41%;
        width: 85.2%;
    }
    @keyframes hero-phone {
        from {
            opacity: 0;
            transform: translateY(48px);
        }
    }

    @media (max-width: 1100px) {
        .hero__card {
            height: 540px;
        }
        .hero__phone {
            right: 56px;
            width: 280px;
        }
    }
    @media (max-width: 768px) {
        .hero {
            padding: 24px 0 16px;
        }
        .hero__title {
            margin-bottom: 14px;
        }
        .hero__subtitle {
            font-size: 32px;
            white-space: normal;
            text-wrap: balance;
        }
        .hero__card {
            width: calc(100% - 32px);
            height: 540px;
            margin-top: 28px;
        }
        .hero__photo {
            object-position: var(--focus);
        }
        .hero__phone {
            right: 20px;
            top: 196px;
            width: 204px;
        }
    }
</style>
