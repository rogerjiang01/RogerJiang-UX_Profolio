<template>
    <section id="Final-section" aria-labelledby="final-title">
        <div class="container">
            <h3 id="final-title" class="final-title">成品展示 Final Solution</h3>

            <div class="feature-screens">
                <MediaCard v-for="item in screens" :key="item.title" v-bind="item" @open="openLightbox(item)" />
            </div>
        </div>
        <ImageLightbox :show="lightboxOpen" :image="lightboxImage" :alt="lightboxAlt" @update:show="(val) => (lightboxOpen = val)" />
    </section>
</template>

<script setup>
    import { ref } from "vue";
    import MediaCard from "~/components/MediaCard-laeta.vue";
    import ImageLightbox from "~/components/ImageLightbox.vue";

    const screens = [
        { title: "總覽", description: "本週目標、最近沖煮和累計紀錄集中在一頁，打開就能掌握最近的沖煮狀況。", imgSrc: "/images/laeta/final_overview.png" },
        { title: "沖煮碼錶", description: "點一下切換注水和停水，沖完按「填入紀錄」，每段時間就會帶進紀錄裡。", videoSrc: "/_videos/laeta/stopwatch.mp4" },
        { title: "分段參數", description: "每一段的累積水量和停水時長分開記錄，想重現上一杯時有數字可以參考。", imgSrc: "/images/laeta/final_record_detail.png" },
        { title: "沖煮紀錄", description: "評分和五項主要參數直接列在卡片上，不用點進去就能比較每一杯。", imgSrc: "/images/laeta/final_records.png" },
        { title: "豆子收藏", description: "收集喝過的豆子，並顯示養豆天數，知道每包豆子放了多久。", imgSrc: "/images/laeta/final_beans.png" },
        { title: "拍照填寫", description: "拍下豆袋就能填寫空白欄位，減少手動輸入。", imgSrc: "/images/laeta/final_bean_scan.png" },
    ];

    const lightboxOpen = ref(false);
    const lightboxImage = ref("");
    const lightboxAlt = ref("");

    function openLightbox(item) {
        lightboxImage.value = item.imgSrc;
        lightboxAlt.value = item.title;
        lightboxOpen.value = true;
    }
</script>

<style scoped>
    #Final-section {
        padding: 100px 0;
    }

    /* 章節標題 */
    .final-title {
        font-weight: var(--en-h4-weight);
        margin-bottom: 64px;
        text-align: center;
    }

    /* 三欄（同 FinalSection 的 feature-videos） */
    .feature-screens {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 96px;
    }
    @media (max-width: 992px) {
        .feature-screens {
            grid-template-columns: repeat(2, 1fr);
        }
    }
    @media (max-width: 768px) {
        #Final-section {
            padding: 64px 0;
        }
        .feature-screens {
            grid-template-columns: 1fr;
        }
    }
</style>

<style>
    /* 直式長圖放大時限制高度，才能看到整張（只影響這頁的成品圖） */
    img.lightbox-image[src*="/laeta/final_"] {
        max-height: 85vh;
    }
</style>
