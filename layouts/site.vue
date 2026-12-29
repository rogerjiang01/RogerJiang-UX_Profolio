<!-- 新風格的 layout：導覽列、頁尾、字型。樣式在 assets/css/site.css。 -->
<template>
    <div class="site">
        <header class="site-header">
            <nav class="site-column site-header__nav" aria-label="主選單">
                <NuxtLink to="/" class="site-header__logo"><img src="/images/LOGO.svg" alt="Roger Jiang" width="35" height="48" /></NuxtLink>
                <NuxtLink to="/#Work" class="site-header__link">Work</NuxtLink>
                <NuxtLink to="/about" class="site-header__link" @click="trackAboutClick">About</NuxtLink>
            </nav>
        </header>

        <main>
            <NuxtPage />
        </main>

        <footer class="site-column site-footer">
            <SiteSocialLinks />
            <p>© 2026. All Rights Reserved to Roger Jiang.</p>
        </footer>
    </div>
</template>

<script setup>
    import "~/assets/css/site.css";

    const trackAboutClick = () => useTrackEvent("select_content", { content_type: "about_link", item_id: "about_page" });

    useHead({
        bodyAttrs: { class: "site-body" },
        link: [
            {
                rel: "stylesheet",
                href: "https://fonts.googleapis.com/css2?family=Kaisei+Opti:wght@700&family=Noto+Sans+TC:wght@400;500&family=Noto+Serif+TC:wght@600&display=swap",
            },
        ],
    });
</script>
