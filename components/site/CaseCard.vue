<!-- 首頁案例大卡片：各案例一種淺底色、細框、圖片放大後被卡片邊緣裁切。整張可點。 -->
<template>
    <article class="case-card" :class="`case-card--${layout}`" :style="{ background: tint }">
        <div class="case-card__text">
            <h3 class="case-card__title">
                <NuxtLink :to="link" :target="external ? '_blank' : undefined" class="case-card__link" @click="trackCard"><template v-for="(part, i) in title.split('—')" :key="i"><span v-if="i" class="case-card__dash">—</span><span class="case-card__part" :class="{ en: isLatin(part) }">{{ part }}</span></template></NuxtLink>
            </h3>
            <p class="case-card__desc">{{ description }}</p>
            <!-- 整張卡片都是連結，按鈕只負責讓人看出可以點 -->
            <span class="case-card__cta" aria-hidden="true">
                {{ external ? "View live site" : "View case study" }}
                <svg viewBox="0 0 20 20"><path :d="external ? 'M6 14 14 6m-6.5 0H14v6.5' : 'M4 10h12m-5-5 5 5-5 5'" /></svg>
            </span>
            <p v-if="facts" class="case-card__facts">{{ facts }}</p>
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
    const trackCard = () => useTrackEvent("select_content", { content_type: "project_card", content_id: props.title, item_id: props.title });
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
        padding: 48px 40px 40px;
    }
    .case-card--top .case-card__text {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: end;
        padding: 56px 56px 40px;
    }
    .case-card--top .case-card__title,
    .case-card--top .case-card__facts {
        grid-column: 1 / -1;
    }
    .case-card--top .case-card__cta {
        align-self: end;
        margin: 0;
    }
    .case-card--top .case-card__desc {
        max-width: 27em;
    }
    .case-card--top .case-card__facts {
        margin-top: 36px;
    }

    /* 三個層次：大標題、一句說明、線下方的小字角色與成果 */
    .case-card__title {
        margin: 0 0 20px;
        font-family: var(--s-title);
        font-size: 44px;
        font-weight: var(--s-title-weight);
        line-height: 1.25;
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
        font-size: 19px;
        line-height: 1.75;
        color: var(--s-ink);
        text-wrap: pretty;
    }
    .case-card__cta {
        display: inline-flex;
        align-items: center;
        align-self: flex-start;
        gap: 8px;
        margin: 28px 0;
        padding: 10px 18px 10px 20px;
        border-radius: 999px;
        background: #fff;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14);
        font-family: var(--s-body);
        font-size: 15px;
        font-weight: 500;
        line-height: 1.6;
        white-space: nowrap;
        color: var(--s-accent);
        transition: background 0.2s, color 0.2s;
    }
    .case-card__cta svg {
        width: 18px;
        height: 18px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.75;
        stroke-linecap: round;
        stroke-linejoin: round;
        transition: transform 0.2s var(--s-ease);
    }
    .case-card:hover .case-card__cta,
    .case-card:focus-within .case-card__cta {
        background: var(--s-accent);
        color: #fff;
    }
    .case-card:hover .case-card__cta svg {
        transform: translateX(4px);
    }
    .case-card__facts {
        margin: auto 0 0;
        padding-top: 20px;
        border-top: 1px solid rgba(0, 0, 0, 0.12);
        font-family: var(--s-body);
        font-size: 14px;
        line-height: 1.7;
        color: var(--s-muted);
        text-wrap: pretty;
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
            font-size: 34px;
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
        .case-card__desc {
            font-size: 17px;
        }
    }
    @media (max-width: 768px) {
        .case-card.case-card {
            display: block;
            height: auto;
        }
        .case-card .case-card__text {
            display: flex;
            align-items: stretch;
            padding: 32px 24px 24px;
        }
        .case-card__title {
            font-size: 34px;
            margin-bottom: 12px;
        }
        .case-card .case-card__cta {
            align-self: flex-start;
            margin: 20px 0 24px;
        }
        .case-card .case-card__facts {
            margin-top: 0;
            padding-top: 16px;
        }
    }
</style>
