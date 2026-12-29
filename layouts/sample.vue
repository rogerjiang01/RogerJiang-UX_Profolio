<!-- 新風格樣品專用 layout。所有樣式都掛在 .sample 底下，不影響正式頁面。 -->
<template>
    <div class="sample" :class="[`sample--${en}`, `sample--photo-${photo}`]">
        <header class="sample-header">
            <nav class="sample-column sample-header__nav" aria-label="主選單">
                <NuxtLink :to="to('/sample/ming')" class="sample-header__logo"><img src="/images/LOGO.svg" alt="Roger Jiang" width="35" height="48" /></NuxtLink>
                <NuxtLink :to="to('/sample/ming', '#Work')" class="sample-header__link">Work</NuxtLink>
                <NuxtLink to="/about" class="sample-header__link">About</NuxtLink>
            </nav>
        </header>

        <main>
            <NuxtPage />
        </main>

        <footer class="sample-column sample-footer">
            <SampleSocialLinks />
            <p>© 2026. All Rights Reserved to Roger Jiang.</p>
        </footer>

        <!-- 只給樣品比較用，選定後會拿掉 -->
        <div class="sample-switch">
            <div v-for="g in groups" :key="g.key" role="group" :aria-label="g.label">
                <NuxtLink v-for="o in g.options" :key="o.id" :to="{ path: route.path, query: { en, photo, [g.key]: o.id } }" replace :class="{ 'is-on': o.id === g.current }" :aria-current="o.id === g.current ? 'true' : undefined">{{ o.label }}</NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup>
    const route = useRoute();
    const { fonts, photos, en, photo, to } = useSample();
    const groups = computed(() => [
        { key: "en", label: "切換英文字體", options: fonts, current: en.value },
        { key: "photo", label: "切換照片呈現", options: photos, current: photo.value },
    ]);

    useHead({
        bodyAttrs: { class: "sample-body" },
        meta: [{ name: "robots", content: "noindex" }],
        link: [
            {
                rel: "stylesheet",
                href: "https://fonts.googleapis.com/css2?family=EB+Garamond:wght@500&family=Fraunces:opsz,wght,SOFT@9..144,600,100&family=Gloock&family=Instrument+Serif&family=Noto+Sans+TC:wght@400;500&family=Noto+Serif+TC:wght@500;600&display=swap",
            },
        ],
    });
</script>

<style>
    .sample-body {
        background: #f9f9f9;
    }

    .sample {
        --s-bg: #f9f9f9;
        --s-ink: #3a3a3c;
        --s-muted: #6b6b70;
        --s-accent: #0b7a8c; /* 現有主色加深一階，小字在淺底上才夠清楚 */
        --s-line: rgba(0, 0, 0, 0.06);
        --s-radius: 16px;
        --s-column: 640px;
        --s-gutter: 48px;
        --s-wide: 1120px;
        --s-ease: cubic-bezier(0.21, 0.47, 0.32, 0.98);
        --s-body: "Noto Sans TC", system-ui, sans-serif;

        background: var(--s-bg);
        min-height: 100vh;
        overflow-x: clip;
        font-synthesis: none; /* Gloock 只有一種粗細，不讓瀏覽器硬加粗 */
    }
    /* 中文大字一律明體；英文四選一，各自調字重、字距和大小（--en-scale 讓英文和中文看起來一樣高） */
    .sample--instrument {
        --s-en: "Instrument Serif";
        --en-weight: 400;
        --en-tracking: -0.015em;
        --en-scale: 1.18;
        --s-title-weight: 500;
    }
    .sample--fraunces {
        --s-en: "Fraunces";
        --en-weight: 600;
        --en-tracking: -0.025em;
        --en-scale: 0.98;
        --s-title-weight: 600;
    }
    .sample--garamond {
        --s-en: "EB Garamond";
        --en-weight: 500;
        --en-tracking: -0.02em;
        --en-scale: 1.13;
        --s-title-weight: 600;
    }
    .sample--gloock {
        --s-en: "Gloock";
        --en-weight: 400;
        --en-tracking: -0.02em;
        --en-scale: 1;
        --s-title-weight: 600;
    }
    .sample {
        --s-title: "Noto Serif TC", serif;
    }
    .sample .en {
        font-family: var(--s-en), serif;
        font-size: calc(1em * var(--en-scale));
        font-weight: var(--en-weight);
        letter-spacing: var(--en-tracking);
        line-height: 1; /* 放大的英文不撐開中文行高 */
    }
    /* 大張並排：文字欄放寬，和卡片同寬 */
    .sample--photo-large {
        --s-column: var(--s-wide);
        --s-gutter: 80px;
    }

    .sample-column {
        width: min(var(--s-column), 100% - var(--s-gutter));
        margin-inline: auto;
    }

    /* 進場：載入時由下淡入一次 */
    @keyframes sample-rise {
        from {
            opacity: 0;
            transform: translateY(24px);
        }
    }
    .sample-rise {
        animation: sample-rise 0.5s var(--s-ease) backwards;
        animation-delay: calc(var(--i, 0) * 0.1s);
    }

    .sample a:focus-visible,
    .sample button:focus-visible {
        outline: 2px solid var(--s-accent);
        outline-offset: 3px;
        border-radius: 4px;
    }

    .sample-header {
        position: sticky;
        top: 0;
        z-index: 20;
        background: rgba(249, 249, 249, 0.86);
        backdrop-filter: blur(10px);
    }
    .sample-header__nav {
        display: flex;
        align-items: center;
        gap: 32px;
        height: 80px;
    }
    .sample-header__logo {
        margin-right: auto;
    }
    .sample-header__logo img {
        display: block;
        width: 35px;
        height: 48px;
    }
    .sample-header__link {
        padding: 12px 0;
        font-family: var(--s-body);
        font-size: 15px;
        font-weight: 500;
        color: var(--s-ink);
        text-decoration: none;
        transition: color 0.15s;
    }
    .sample-header__link:hover {
        color: var(--s-accent);
    }

    .sample-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px 24px;
        padding: 40px 0 144px;
        border-top: 2px solid var(--s-line);
    }
    .sample-footer p {
        margin: 0;
        font-family: var(--s-body);
        font-size: 14px;
        color: var(--s-muted);
    }

    .sample-switch {
        position: fixed;
        left: 50%;
        bottom: 24px;
        z-index: 30;
        display: grid;
        gap: 2px;
        padding: 4px;
        border-radius: 12px;
        background: var(--s-ink);
        transform: translateX(-50%);
    }
    .sample-switch > div {
        display: flex;
    }
    .sample-switch a {
        flex: 1;
        padding: 8px 14px;
        text-align: center;
        white-space: nowrap;
        border-radius: 8px;
        font-family: var(--s-body);
        font-size: 13px;
        line-height: 1.6;
        color: #fff;
        text-decoration: none;
    }
    .sample-switch a.is-on {
        background: var(--s-bg);
        color: var(--s-ink);
    }

    @media (max-width: 768px) {
        .sample--photo-large {
            --s-gutter: 48px;
        }
        .sample-header__nav {
            height: 68px;
            gap: 24px;
        }
    }
    @media (prefers-reduced-motion: reduce) {
        .sample *,
        .sample-rise {
            animation: none !important;
            transition: none !important;
        }
    }
</style>
