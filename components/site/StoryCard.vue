<!-- 一半圖片、一半文字的橫式卡片，圖片貼齊卡片邊緣 -->
<template>
    <article class="story site-card" :class="{ 'story--reverse': reverse }">
        <img class="story__img" :src="imgSrc" :alt="imgAlt" loading="lazy" />
        <div class="story__text site-prose">
            <h3 class="site-subtitle">{{ title }}</h3>
            <p>{{ description }}</p>
            <blockquote v-if="quote" class="story__quote">{{ quote }}</blockquote>
        </div>
    </article>
</template>

<script setup>
    defineProps({
        title: { type: String, required: true },
        description: { type: String, default: "" },
        quote: { type: String, default: "" },
        imgSrc: { type: String, required: true },
        imgAlt: { type: String, default: "" },
        reverse: { type: Boolean, default: false },
    });
</script>

<style scoped>
    .story {
        display: grid;
        grid-template-columns: 1fr 1fr;
    }
    .story--reverse .story__img {
        order: 2;
    }
    .story__img {
        width: 100%;
        height: 100%;
        min-height: 480px;
        object-fit: cover;
    }
    .story__text {
        align-content: center;
        padding: 48px 56px;
    }
    .story__quote {
        margin: 4px 0 0;
        font-family: var(--s-title);
        font-size: 22px;
        font-weight: var(--s-title-weight);
        line-height: 1.6;
        color: var(--s-accent);
        text-wrap: pretty;
    }
    @media (max-width: 1100px) {
        .story__text {
            padding: 40px;
        }
    }
    @media (max-width: 768px) {
        .story {
            grid-template-columns: minmax(0, 1fr);
        }
        .story--reverse .story__img {
            order: 0;
        }
        .story__img {
            height: auto;
            min-height: 0;
        }
        .story__text {
            padding: 28px 24px 32px;
        }
        .story__quote {
            font-size: 20px;
        }
    }
</style>
