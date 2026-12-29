<!-- 新風格樣品專用 layout。所有樣式都掛在 .sample 底下，不影響正式頁面。 -->
<template>
    <div class="sample" :class="`sample--${font}`">
        <header class="sample-header">
            <nav class="sample-column sample-header__nav" aria-label="主選單">
                <NuxtLink :to="base" class="sample-header__logo"><img src="/images/LOGO.svg" alt="Roger Jiang" width="35" height="48" /></NuxtLink>
                <NuxtLink :to="{ path: base, hash: '#Work' }" class="sample-header__link">Work</NuxtLink>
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
        <div class="sample-switch" role="group" aria-label="切換中文標題字體">
            <NuxtLink v-for="o in options" :key="o.id" :to="swap(o.id)" replace :class="{ 'is-on': o.id === font }" :aria-current="o.id === font ? 'true' : undefined">{{ o.label }}</NuxtLink>
        </div>
    </div>
</template>

<script setup>
    const route = useRoute();
    const font = computed(() => (route.params.font === "hei" ? "hei" : "ming"));
    const base = computed(() => `/sample/${font.value}`);
    const options = [
        { id: "ming", label: "明體" },
        { id: "hei", label: "黑體" },
    ];
    const swap = (id) => route.path.replace(/^\/sample\/[^/]+/, `/sample/${id}`);

    useHead({
        bodyAttrs: { class: "sample-body" },
        meta: [{ name: "robots", content: "noindex" }],
        link: [
            {
                rel: "stylesheet",
                href: "https://fonts.googleapis.com/css2?family=Gloock&family=Noto+Sans+TC:wght@400;500&family=Noto+Serif+TC:wght@600&display=swap",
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
        --s-wide: 1120px;
        --s-ease: cubic-bezier(0.21, 0.47, 0.32, 0.98);
        --s-body: "Noto Sans TC", system-ui, sans-serif;

        background: var(--s-bg);
        min-height: 100vh;
        overflow-x: clip;
        font-synthesis: none; /* Gloock 只有一種粗細，不讓瀏覽器硬加粗 */
    }
    /* 兩版只差中文標題字體，英文都用 Gloock */
    .sample--ming {
        --s-title: "Gloock", "Noto Serif TC", serif;
        --s-cjk: "Noto Serif TC", serif;
        --s-title-weight: 600;
    }
    .sample--hei {
        --s-title: "Gloock", "Noto Sans TC", sans-serif;
        --s-cjk: "Noto Sans TC", sans-serif;
        --s-title-weight: 500;
    }

    .sample-column {
        width: min(var(--s-column), 100% - 48px);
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
        padding: 40px 0 112px;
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
        display: flex;
        gap: 4px;
        padding: 4px;
        border-radius: 12px;
        background: var(--s-ink);
        transform: translateX(-50%);
    }
    .sample-switch a {
        padding: 9px 18px;
        border-radius: 8px;
        font-family: var(--s-body);
        font-size: 14px;
        line-height: 1.6;
        color: #fff;
        text-decoration: none;
    }
    .sample-switch a.is-on {
        background: var(--s-bg);
        color: var(--s-ink);
    }

    @media (max-width: 768px) {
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
