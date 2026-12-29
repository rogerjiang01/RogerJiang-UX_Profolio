<template>
    <section id="Final-section" class="site-section site-column" aria-labelledby="final-title">
        <SiteReveal>
            <h2 id="final-title" class="site-title"><span>成品展示</span> <span class="en">Final Solution</span></h2>
        </SiteReveal>

        <div class="screens">
            <SiteReveal v-for="item in screens" :key="item.title" class="screens__item">
                <SiteMediaCard v-bind="item" />
            </SiteReveal>
        </div>
    </section>
</template>

<script setup>
    const screens = [
        { title: "總覽", description: "本週目標、最近沖煮和累計紀錄集中在一頁，打開就能掌握最近的沖煮狀況。", imgSrc: "/images/laeta/final_overview.png" },
        { title: "沖煮碼錶", description: "點一下切換注水和停水，沖完按「填入紀錄」，每段時間就會帶進紀錄裡。", videoSrc: "/_videos/laeta/stopwatch.mp4" },
        { title: "沖煮結算", description: "儲存後直接和上一杯相比，看出粉重、水溫、研磨刻度和沖煮時間的差別。", videoSrc: "/_videos/laeta/brew_result.mp4" },
        { title: "沖煮列表", description: "評分和最重要的五項參數直接放在列表上，快速找到對應紀錄。", imgSrc: "/images/laeta/final_records.png" },
        { title: "豆子列表", description: "收集喝過的豆子並且顯示養豆天數，掌握最佳賞味期間。", imgSrc: "/images/laeta/final_beans.png" },
        { title: "豆袋辨識", description: "拍下豆袋即可透過影像辨識依照欄位填寫資訊。", videoSrc: "/_videos/laeta/bean_scan.mp4" },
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
    }
    @media (max-width: 576px) {
        .screens {
            grid-template-columns: minmax(0, 1fr);
        }
    }
</style>

<style>
    /* 直式長圖放大時限制高度，才能看到整張（只影響這頁的成品圖） */
    img.lightbox-image[src*="/laeta/final_"] {
        max-height: 85vh;
    }
</style>
