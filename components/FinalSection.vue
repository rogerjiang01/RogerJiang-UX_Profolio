<template>
    <section id="Final-section" class="site-section site-column" aria-labelledby="final-title">
        <SiteReveal>
            <h2 id="final-title" class="site-title"><span>成品展示</span> <span class="en">Final Solution</span></h2>
        </SiteReveal>

        <SiteReveal>
            <img class="site-photo" src="/images/reframe/final_mockup.png" alt="Final solution" loading="lazy" width="1171" height="442" />
        </SiteReveal>

        <div class="screens">
            <SiteReveal v-for="item in screens" :key="item.title" class="screens__item">
                <SiteMediaCard v-bind="item" />
            </SiteReveal>
        </div>

        <SiteReveal class="site-row">
            <h3 class="site-subtitle">驗證</h3>
            <div class="site-prose">
                <p>我以 Hi-Fi Prototype 進行最終使用者測試，將最終測試結果與早期訪談比對並量化整理。</p>
            </div>
        </SiteReveal>

        <SiteReveal class="site-card validation">
            <SiteZoomImage src="/images/reframe/validate_pic.jpg" alt="validation" />
        </SiteReveal>

        <SiteReveal class="site-row">
            <h3 class="site-subtitle"><span class="en">Final Pitch</span></h3>
            <div class="site-prose">
                <p>我與團隊上台發表，從研究、測試到迭代，重新定義健身與飲食記錄的體驗，讓堅持更容易。</p>
            </div>
        </SiteReveal>

        <div class="site-stack">
            <SiteReveal><img class="site-photo" src="/images/reframe/final_pitch.png" alt="final pitch 1" loading="lazy" width="1184" height="667" /></SiteReveal>
            <SiteReveal><img class="site-photo" src="/images/reframe/final-pic.jpg" alt="final pitch 2" loading="lazy" width="2048" height="1542" /></SiteReveal>
        </div>

        <a class="site-top" href="#top"><img src="/images/reframe/back-to-top.svg" alt="back-to-top" /></a>
    </section>
</template>

<script setup>
    const screens = [
        { title: "註冊登入", description: "在首次進入 app 時，提供引導式介面協助新手使用者上手，透過輸入身體數據與目標選單提供客製化量化目標。", videoSrc: "/_videos/reframe/Sign_up.mp4" },
        { title: "快速的飲食記錄", description: "使用拍照功能快速紀錄數據，也提供手動輸入，系統生成今日飲食分析與本週報告，協助精準控制飲食。", videoSrc: "/_videos/reframe/Food.mp4" },
        { title: "新增訓練菜單", description: "提供模板化訓練菜單與自定義選項，讓使用者快速建立訓練計畫並滿足進階需求。", videoSrc: "/_videos/reframe/Add_training.mp4" },
        { title: "訓練中", description: "訓練以陪跑形式設計、提供影片教學與即時修改紀錄，使訓練更直覺、流暢。", videoSrc: "/_videos/reframe/Training.mp4" },
        { title: "個人頁面", description: "以數據圖與體態日誌呈現個人長期變化，讓使用者從進展中獲得成就感，激勵持續行動。", videoSrc: "/_videos/reframe/Profile.mp4" },
        { title: "AI 飲食建議", description: "提供 AI 對話介面與連動飲食計劃功能，讓使用者即時得到個人化飲食建議。", videoSrc: "/_videos/reframe/AI_chatbot.mp4" },
    ];
</script>

<style scoped>
    .screens {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 24px;
    }
    .screens__item {
        display: grid; /* 同一排的卡片等高 */
    }
    /* 影片的手機左右各有一條白邊，裁到機身邊緣 */
    .screens :deep(video) {
        border-radius: 0;
        clip-path: inset(0.4% 2% 0.5% 2% round 16% / 7.6%);
    }
    .validation {
        padding: 48px;
    }
    .validation :deep(img) {
        border-radius: 8px;
    }
    /* .site-stack 在手機已經往外推 8px，照片不用再推一次 */
    .site-stack .site-photo {
        width: 100%;
        margin-inline: 0;
    }
    @media (max-width: 1100px) {
        .screens {
            grid-template-columns: repeat(2, 1fr);
        }
    }
    @media (max-width: 768px) {
        .screens {
            gap: 20px;
            margin-inline: -8px;
        }
        .validation {
            margin-inline: -8px;
            padding: 20px;
        }
    }
    @media (max-width: 576px) {
        .screens {
            grid-template-columns: minmax(0, 1fr);
        }
    }
</style>
