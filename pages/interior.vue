<template>
    <div class="page-wrapper">
        <!-- 使用 components/Working.vue -->
        <Working img-src="/images/working.svg" img-alt="working picture" title="網站建置中..." description="I'm currently building my portfolio website — Stay tuned." />

        <div class="link-togo">
            <!-- external link 開新分頁 -->
            <a href="https://rogerjiang01.github.io/interior/index-all.html" target="_blank" rel="noopener noreferrer">前往 Interior 查看作品</a>
        </div>
    </div>
</template>

<script setup>
    import Working from "~/components/Working.vue";

    usePageMeta({ title: "Interior 切版練習", description: "使用 HTML 與 CSS3 的網站切版練習。", image: "/og/interior.jpg", path: "/interior" });
</script>

<style scoped>
    .page-wrapper {
        display: flex;
        flex-direction: column;
        padding: 40px 20px;
        align-items: center;
    }

    /* 你現有的 link 樣式 */
    .link-togo {
        width: 100%;
        text-align: center;
        margin-top: 40px;
    }
    .link-togo a {
        color: var(--main-text);
        font-family: var(--ff-sans);
        font-size: var(--tw-p-size);
        font-weight: var(--tw-p-weight);
        line-height: var(--tw-p-lineheight);
        text-decoration: underline;
    }
</style>
