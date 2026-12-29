<!-- 首頁案例大卡片：各案例一種淺底色、細框、圖片放大後被卡片邊緣裁切。整張可點。 -->
<template>
    <article class="case-card" :class="`case-card--${layout}`" :style="{ background: tint }">
        <div class="case-card__text">
            <h3 class="case-card__title">
                <NuxtLink :to="link" :target="external ? '_blank' : undefined" class="case-card__link" @click="trackCard"><template v-for="(part, i) in title.split('—')" :key="i"><span v-if="i" class="case-card__dash">—</span><span class="case-card__part" :class="{ en: isLatin(part) }">{{ part }}</span></template></NuxtLink>
            </h3>
            <p class="case-card__desc">{{ description }}</p>
            <p v-if="facts" class="case-card__facts">{{ facts }}</p>
            <span class="case-card__more" aria-hidden="true">Learn More</span>
        </div>
        <div class="case-card__visual">
            <slot />
        </div>
    </article>
</template>

<script setup>
    const isLatin = (text) => /^[\x20-\x7e]+$/.test(text);

    const props = defineProps({
        title: { type: String, required: true },
        description: { type: String, required: true },
        link: { type: String, required: true },
        facts: { type: String, default: "" }, // 角色與成果，一行
        // top：文字在上、圖在下；left / right：文字在左或右
        layout: { type: String, default: "left" },
        tint: { type: String, default: "" }, // 卡片底色
    });

    const external = props.link.startsWith("http");
    const trackCard = () => useTrackEvent("select_content", { content_type: "project_card", item_id: props.title });
</script>

<style scoped>
    .case-card {
        position: relative;
        display: grid;
        overflow: hidden;
        border: 1px solid var(--s-line);
        border-radius: var(--s-radius);
        background: var(--s-bg);
        transition: border-color 0.15s;
    }
    .case-card:hover {
        border-color: rgba(0, 0, 0, 0.16);
    }
    .case-card--left,
    .case-card--right {
        height: 560px;
        grid-template-columns: 400px 1fr;
    }
    .case-card--right {
        grid-template-columns: 1fr 400px;
    }
    .case-card--right .case-card__text {
        order: 2;
    }

    .case-card__text {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        padding: 48px 28px 48px 48px;
    }
    .case-card--top .case-card__text {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: end;
        column-gap: 48px;
        padding: 56px 56px 48px;
    }
    .case-card--top .case-card__title {
        grid-column: 1 / -1;
    }
    .case-card--top .case-card__desc {
        max-width: 33em;
    }
    .case-card--top .case-card__more {
        grid-area: 2 / 2 / span 2;
        margin-top: 0;
    }

    .case-card__title {
        margin: 0 0 14px;
        font-family: var(--s-title);
        font-size: 36px;
        font-weight: var(--s-title-weight);
        line-height: 1.3;
        color: var(--s-ink);
        text-wrap: balance;
    }
    .case-card__link {
        color: inherit;
        text-decoration: none;
        transition: color 0.15s;
    }
    /* 破折號用中文字體，和中文筆畫一致 */
    .case-card__dash {
        font-family: var(--s-title);
    }
    .case-card__part.en + .case-card__dash {
        margin-left: 0.07em; /* 英文字尾和破折號不要黏在一起 */
    }
    .case-card__part {
        display: inline-block; /* 換行時只斷在破折號後面 */
    }
    .case-card__link::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        border-radius: var(--s-radius);
    }
    .case-card__link:focus-visible {
        outline: none !important;
    }
    .case-card__link:focus-visible::after {
        outline: 2px solid var(--s-accent);
        outline-offset: -2px;
    }
    .case-card:hover .case-card__link {
        color: var(--s-accent);
    }
    .case-card__desc {
        margin: 0;
        font-family: var(--s-body);
        font-size: 17px;
        line-height: 1.75;
        color: var(--s-muted);
        text-wrap: pretty;
    }
    .case-card__facts {
        margin: 12px 0 0;
        font-family: var(--s-body);
        font-size: 15px;
        font-weight: 500;
        line-height: 1.75;
        color: var(--s-ink);
        text-wrap: pretty;
    }
    .case-card__more {
        margin-top: 24px;
        font-family: var(--s-body);
        font-size: 16px;
        font-weight: 500;
        line-height: 1.75;
        color: var(--s-accent);
    }

    .case-card__visual {
        position: relative;
        min-width: 0;
        overflow: hidden;
    }
    .case-card__visual :deep(> *) {
        transition: transform 0.5s var(--s-ease);
    }
    .case-card:hover .case-card__visual :deep(> .is-photo) {
        transform: scale(1.02);
    }
    .case-card:hover .case-card__visual :deep(> .is-object) {
        transform: translateY(-8px);
    }

    @media (max-width: 1100px) {
        .case-card__title {
            font-size: 30px;
        }
        .case-card--left {
            grid-template-columns: 42% 1fr;
            height: 460px;
        }
        .case-card--right {
            grid-template-columns: 1fr 42%;
            height: 460px;
        }
        .case-card__text {
            padding: 32px;
        }
    }
    @media (max-width: 768px) {
        .case-card.case-card {
            display: block;
            height: auto;
        }
        .case-card .case-card__text {
            display: flex;
            align-items: flex-start;
            padding: 28px 24px 32px;
        }
        .case-card__title {
            font-size: 28px;
            margin-bottom: 10px;
        }
        .case-card__desc {
            font-size: 16px;
        }
        .case-card .case-card__more {
            margin-top: 16px;
        }
    }
</style>
