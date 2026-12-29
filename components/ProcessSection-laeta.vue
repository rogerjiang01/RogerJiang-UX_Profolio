<template>
    <section id="Process-section" class="site-section site-column" aria-labelledby="process-title">
        <SiteReveal class="site-row">
            <h2 id="process-title" class="site-title"><span>我如何獨立開發</span> <span class="en">Laeta</span></h2>
            <div class="site-prose">
                <p>Laeta 從設計到程式都是我帶著 AI 完成的。我在 Claude 的 Project 中請 AI 聊天室建立一系列規則與文件，由它擔任顧問與專案經理，產品決策由我負責，並使用 Claude Code 進行開發。一開始我發現自己花很多時間在不同工具之間轉貼文字，於是用 FigJam 把整個開發流程畫成泳道圖，一個節點一個節點檢查：這一步的理由是什麼？有沒有作用？能不能提早，或自動化交給程式處理？</p>
                <p>原本每一輪開發，我需要手動轉貼兩次：將 prompt 交給 Code，再將 Code 的回報貼回聊天室。後者多數只是搬運，因此改由聊天室直接讀取 Code 的產出。前者則予以保留，因為每份 prompt 的開頭都有固定三行，寫明這一輪要做什麼、不做什麼與預期的結果，我會在轉貼時確認意圖，不符合預期便退回。</p>
                <p>調整之後，每一輪轉貼從 2 次降到 1 次。此外，我將能分開進行的工作拆開，同時交給多個 Code 開發，最多三件。例如拍豆袋辨識功能，API、畫面和辨識準確度的驗證是同時進行的。現在我在手機上就能下指令和驗收。</p>
            </div>
        </SiteReveal>

        <SiteReveal class="site-card swimlane">
            <SiteZoomImage src="/images/laeta/process_swimlane.png" alt="開發流程泳道圖" />
        </SiteReveal>
    </section>
</template>

<style scoped>
    .swimlane {
        padding: 40px;
    }
    .swimlane :deep(img) {
        border-radius: 8px;
    }
    @media (max-width: 768px) {
        .swimlane {
            margin-inline: -8px;
            padding: 16px;
        }
    }
</style>

<style>
    /* 泳道圖放大：電腦版放到最大但看得到全圖；手機版固定 1200px 寬，在框內捲動才讀得到字（只影響這張圖） */
    .lightbox-container:has(img[src*="/laeta/process_"]) {
        display: block;
        max-height: calc(100vh - 176px);
        overflow: auto;
        border-radius: 8px;
    }
    img.lightbox-image[src*="/laeta/process_"] {
        width: max(1200px, min(95vw, calc((100vh - 176px) * 1.717))); /* 1.717 是圖的寬高比 */
        max-width: none;
        max-height: none;
        transform: none;
        border-radius: 0;
    }
</style>
