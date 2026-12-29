<!-- 全站共用：導覽列、頁尾、字型。樣式在 assets/css/site.css。 -->
<template>
    <div class="site">
        <header class="site-header">
            <nav class="site-column site-header__nav" aria-label="主選單">
                <NuxtLink to="/" class="site-header__logo"><img src="/images/LOGO.svg" alt="Roger Jiang" width="35" height="48" /></NuxtLink>
                <NuxtLink to="/#Work" class="site-header__link">Work</NuxtLink>
                <NuxtLink to="/about" class="site-header__link" @click="track('about_link', 'about_page')">About</NuxtLink>
            </nav>
        </header>

        <main>
            <NuxtPage />
        </main>

        <footer class="site-column site-footer">
            <div class="site-footer__contact">
                <SiteSocialLinks />
                <a href="mailto:rogerjiang01@gmail.com" @click="track('contact_link', 'email')">rogerjiang01@gmail.com</a>
                <a href="https://drive.google.com/file/d/1E1TdoBPHa3c8a9A6oO0zhOApk65tictK/view?usp=sharing" target="_blank" rel="noopener noreferrer" @click="track('resume_link', 'roger_resume')">Roger's resume</a>
            </div>
            <p>© 2026. All Rights Reserved to Roger Jiang.</p>
        </footer>
    </div>
</template>

<script setup>
    import "~/assets/css/site.css";

    const track = (type, id) => useTrackEvent("select_content", { content_type: type, content_id: id, item_id: id });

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
