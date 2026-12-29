<template>
    <section class="site-column working">
        <img class="site-rise" src="/images/working.svg" alt="working picture" />
        <h1 class="site-title site-rise" style="--i: 1">網站建置中...</h1>
        <div class="site-prose site-rise" style="--i: 2">
            <p>I'm currently building my portfolio website — Stay tuned.</p>
            <p><a href="https://rogerjiang01.github.io/interior/index-all.html" target="_blank" rel="noopener noreferrer">前往 Interior 查看作品</a></p>
        </div>
    </section>
</template>

<script setup>
    usePageMeta({ title: "Interior 切版練習", description: "使用 HTML 與 CSS3 的網站切版練習。", image: "/og/interior.jpg", path: "/interior" });
</script>

<style scoped>
    .working {
        display: grid;
        justify-items: center;
        gap: 24px;
        padding-block: 96px 144px;
        text-align: center;
    }
    .working img {
        width: 200px;
        height: auto;
    }
</style>
