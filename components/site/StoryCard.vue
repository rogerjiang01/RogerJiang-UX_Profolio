<!-- 一半圖片、一半文字的橫式卡片，圖片貼齊卡片邊緣 -->
<template>
    <article class="story site-card" :class="{ 'story--reverse': reverse }">
        <img class="story__img" :src="imgSrc" :alt="imgAlt" loading="lazy" />
        <div class="story__text site-prose">
            <h3 class="site-subtitle">{{ title }}</h3>
            <p>{{ description }}</p>
            <blockquote v-if="quote" class="story__quote">{{ quote }}</blockquote>
            <p v-if="quoteAuthor" class="story__author">{{ quoteAuthor }}</p>
        </div>
        <div v-if="note" class="story__note site-prose">
            <p><strong>{{ noteLabel }}：</strong>{{ note }}</p>
        </div>
    </article>
</template>

<script setup>
    defineProps({
        title: { type: String, required: true },
        description: { type: String, default: "" },
        quote: { type: String, default: "" },
        quoteAuthor: { type: String, default: "" },
        // 卡片底部整行的重點，例如 Insight、User Story
        noteLabel: { type: String, default: "Insight" },
        note: { type: String, default: "" },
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
    .story__text .story__author {
        font-size: 15px;
    }
    .story__author::before {
        content: "— ";
    }
    .story__note {
        grid-column: 1 / -1;
        order: 3;
        padding: 28px 56px;
        border-top: 1px solid var(--s-line);
    }
    .story:has(.story__note) .story__img {
        min-height: 400px;
    }
    @media (max-width: 1100px) {
        .story__note {
            padding: 24px 40px;
        }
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
        .story .story__img {
            height: auto;
            min-height: 0;
        }
        .story__note {
            padding: 20px 24px 24px;
        }
        .story__text {
            padding: 28px 24px 32px;
        }
        .story__quote {
            font-size: 20px;
        }
    }
</style>
