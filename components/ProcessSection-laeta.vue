<template>
    <section id="Process-section" aria-labelledby="process-title">
        <div class="container">
            <!-- 章節標題與內文（同 DesignSection） -->
            <div class="process-title-container">
                <h3 id="process-title" class="process-title">一個人怎麼把它做出來 Process</h3>
                <p class="lead">Laeta 從設計到程式都是我帶著 AI 完成的。我在Claude 的 Project 中請AI聊天室建立一系列規則與文件，並指派其作為產品經理與專案經理，並且使用Claude Code進行開發。一開始我發現自己花很多時間在不同工具之間轉貼文字，於是用 FigJam 把整個開發流程畫成泳道圖，一個節點一個節點檢查：這一步的理由是什麼？有沒有作用？能不能提早，或自動化交給程式處理？</p>
                <p class="lead">調整之後，每一輪我要手動轉貼的次數從 2 次降到 0 次，同時進行的工作也從一次一件變成最多三件。例如拍豆袋辨識功能，API、畫面和辨識準確度的驗證是同時進行的。現在我在手機上就能下指令和驗收。</p>
            </div>

            <!-- 泳道圖（同 Lo-Fi Wireframe 的灰底圖卡） -->
            <div class="process-card">
                <img class="pointer" src="/images/laeta/process_swimlane.png" alt="開發流程泳道圖" @click="lightboxOpen = true" />
            </div>
        </div>
        <ImageLightbox :show="lightboxOpen" image="/images/laeta/process_swimlane.png" alt="開發流程泳道圖" @update:show="(val) => (lightboxOpen = val)" />
    </section>
</template>

<script setup>
    import { ref } from "vue";
    import ImageLightbox from "~/components/ImageLightbox.vue";

    const lightboxOpen = ref(false);
</script>

<style scoped>
    #Process-section {
        padding: 100px 0;
    }

    /* pointer */
    .pointer {
        cursor: pointer;
    }

    /* 章節標題 */
    .process-title-container {
        margin-bottom: 64px;
    }
    .process-title {
        font-weight: var(--en-h4-weight);
        margin-bottom: 64px;
        text-align: center;
    }
    .process-title-container .lead {
        color: var(--gray-700);
        line-height: 32px;
    }

    .process-card {
        background-color: var(--gray-100);
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 48px;
    }
    .process-card img {
        width: 100%;
        height: auto;
    }

    @media (max-width: 768px) {
        #Process-section {
            padding: 64px 0;
        }
        .process-title-container .lead {
            font-size: 18px;
            line-height: 28px;
        }
        .process-card {
            padding: 24px;
        }
    }
</style>

<style>
    /* 泳道圖的字很小，縮到螢幕寬會讀不到：放大時用原尺寸，在框內捲動（只影響這張圖） */
    .lightbox-container:has(img[src*="/laeta/process_"]) {
        display: block;
        max-height: calc(100vh - 176px);
        overflow: auto;
        border-radius: 8px;
    }
    img.lightbox-image[src*="/laeta/process_"] {
        width: 3000px;
        max-width: none;
        max-height: none;
        transform: none;
        border-radius: 0;
    }
</style>
