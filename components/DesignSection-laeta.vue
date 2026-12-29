<template>
    <section id="Design-section" aria-labelledby="design-title">
        <!-- 章節標題 -->
        <div class="container">
            <h3 id="design-title" class="design-title">修正定位 Redefine</h3>
        </div>

        <!-- 灰底引言帶 -->
        <div class="problem-intro">
            <div class="problem-intro-container container">
                <p>我把 Laeta 的方向改成：<span>在沖煮當下，用最小的摩擦力做到最精準的紀錄。</span></p>
            </div>
        </div>

        <div class="container">
            <div class="design-title-container">
                <p class="lead">我刻意做成獨立的碼錶功能。基本紀錄還是沖完再填，只有想記錄精確時間的人，才在沖煮時打開碼錶功能。這樣原本習慣事後做記錄的人不受影響，需要精確記錄時間的人也有地方記。</p>
            </div>
        </div>

        <article class="stopwatch">
            <div class="container">
                <div class="row g-4 align-items-center">
                    <div class="col-12 col-lg-4">
                        <h4 class="article-titles">碼錶的設計</h4>
                        <p>沖煮時主要操作的只有兩顆按鈕：一顆佔螢幕1/3的主要按鈕，每按一次就會切換停水和注水狀態，同時做出類似碼錶分圈的紀錄；結束鍵固定在右上角，以避免誤觸。視覺上也透過對比度高的綠色和非按鈕做出區隔，使用者可以快速找到可操作的位置。</p>
                        <p>碼錶的第一階段在 12 月 22 日上線。</p>
                        <p>上線後我又修改了一次。碼錶原本將悶蒸拆成注水與停水兩個時間。有次我將一筆紀錄交給 AI 分析，它把停水的 15 秒當成整段悶蒸。我回頭查自己手動填寫的 17 筆紀錄，中位數約 30 秒，與碼錶的注水加停水相近。因此悶蒸改成連續計時，只留下一個時間。</p>
                    </div>
                    <div class="col-12 col-lg-8">
                        <div class="stopwatch-images">
                            <img v-for="item in screens" :key="item.src" class="pointer" :src="item.src" :alt="item.alt" @click="openLightbox(item.src, item.alt)" />
                        </div>
                    </div>
                </div>
            </div>
        </article>
        <ImageLightbox :show="lightboxOpen" :image="lightboxImage" :alt="lightboxAlt" @update:show="(val) => (lightboxOpen = val)" @close="onLightboxClosed" />
    </section>
</template>

<script setup>
    import { ref } from "vue";
    import ImageLightbox from "~/components/ImageLightbox.vue";

    const screens = [
        { src: "/images/laeta/stopwatch_countdown.png", alt: "碼錶畫面：倒數" },
        { src: "/images/laeta/stopwatch_paused.png", alt: "碼錶畫面：停水中" },
        { src: "/images/laeta/stopwatch_pouring.png", alt: "碼錶畫面：注水中" },
    ];

    const lightboxOpen = ref(false);
    const lightboxImage = ref("");
    const lightboxAlt = ref("");

    function openLightbox(src, alt = "") {
        lightboxImage.value = src;
        lightboxAlt.value = alt;
        lightboxOpen.value = true;
    }

    function onLightboxClosed() {
        lightboxImage.value = "";
        lightboxAlt.value = "";
    }
</script>

<style scoped>
    #Design-section {
        padding: 100px 0;
    }

    .article-titles {
        font-weight: var(--en-h4-weight);
        margin-bottom: 32px;
    }

    /* pointer */
    .pointer {
        cursor: pointer;
    }

    /* 章節標題 */
    .design-title {
        font-weight: var(--en-h4-weight);
        margin-bottom: 64px;
        text-align: center;
    }
    .design-title-container {
        margin: 64px 0;
    }
    .design-title-container .lead {
        color: var(--gray-700);
        line-height: 32px;
    }

    /* 灰底引言帶（同 ProblemSection） */
    .problem-intro {
        background-color: var(--gray-100, #f2f2f7);
        padding: 100px 0;
    }
    .problem-intro-container p {
        font-size: var(--tw-h5-size);
        font-weight: var(--tw-h5-weight);
        line-height: var(--tw-h5-lineheight);
        font-style: italic;
        color: var(--gray-800);
        margin: 0;
    }
    .problem-intro-container p span {
        color: var(--main-700);
    }

    /* 碼錶畫面（同易用性測試的並排圖） */
    .stopwatch-images {
        display: flex;
        gap: 24px;
        justify-content: center;
    }
    .stopwatch-images img {
        flex: 1 1 0;
        min-width: 0;
        height: auto;
        object-fit: contain;
    }

    @media (max-width: 768px) {
        #Design-section {
            padding: 64px 0;
        }
        .design-title-container .lead {
            font-size: 18px;
            line-height: 28px;
        }
        .stopwatch-images {
            background-color: var(--gray-100);
            padding: 64px 24px;
        }
    }

    @media (max-width: 576px) {
        .stopwatch-images {
            flex-direction: column;
            align-items: center;
            gap: 32px;
        }
        .stopwatch-images img {
            flex: none;
            max-height: 52vh;
        }
    }
</style>

<style>
    /* 手機畫面是直式長圖，放大時限制高度才能看到整張（只影響這頁的碼錶圖） */
    img.lightbox-image[src*="/laeta/stopwatch_"] {
        max-height: 85vh;
    }
</style>
