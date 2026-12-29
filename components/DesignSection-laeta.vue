<template>
    <section id="Design-section" class="site-section site-column" aria-labelledby="design-title">
        <SiteReveal>
            <h2 id="design-title" class="site-title"><span>修正定位</span> <span class="en">Redefine</span></h2>
        </SiteReveal>

        <SiteReveal class="site-statement">
            <p>我把 <span class="en">Laeta</span> 的方向改成：<span class="site-accent"><span>在沖煮當下，</span><span>用最小的摩擦力做到最精準的紀錄。</span></span></p>
        </SiteReveal>

        <SiteReveal class="site-row">
            <div class="site-prose site-row__end">
                <p>我刻意做成獨立的碼錶功能。基本紀錄還是沖完再填，只有想記錄精確時間的人，才在沖煮時打開碼錶功能。這樣原本習慣事後做紀錄的人不受影響，需要精確記錄時間的人也有地方記。</p>
            </div>
        </SiteReveal>

        <SiteReveal class="site-card stopwatch">
            <div class="site-prose">
                <h3 class="site-subtitle">碼錶的設計</h3>
                <p>沖煮時主要操作的只有兩顆按鈕：一顆佔螢幕1/3的主要按鈕，每按一次就會切換停水和注水狀態，同時做出類似碼錶分圈的紀錄；結束鍵固定在右上角，以避免誤觸。視覺上也透過對比度高的綠色和非按鈕做出區隔，使用者可以快速找到可操作的位置。</p>
                <p>碼錶的第一階段在 12 月 22 日上線。</p>
                <p>上線後我又修改了一次。碼錶原本將悶蒸拆成注水與停水兩個時間。有次我將一筆紀錄交給 AI 分析，它把停水的 15 秒當成整段悶蒸。我回頭查自己手動填寫的 17 筆紀錄，中位數約 30 秒，與碼錶的注水加停水相近。因此悶蒸改成連續計時，只留下一個時間。</p>
            </div>
            <div class="stopwatch__screens">
                <SiteZoomImage v-for="item in screens" :key="item.src" v-bind="item" />
            </div>
        </SiteReveal>
    </section>
</template>

<script setup>
    const screens = [
        { src: "/images/laeta/stopwatch_countdown.png", alt: "碼錶畫面：倒數" },
        { src: "/images/laeta/stopwatch_paused.png", alt: "碼錶畫面：停水中" },
        { src: "/images/laeta/stopwatch_pouring.png", alt: "碼錶畫面：注水中" },
    ];
</script>

<style scoped>
    .stopwatch {
        display: grid;
        gap: 56px;
        padding: 72px 80px;
    }
    .stopwatch .site-prose {
        max-width: 720px;
    }
    .stopwatch__screens {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 56px;
    }
    @media (max-width: 1100px) {
        .stopwatch {
            padding: 48px;
        }
        .stopwatch__screens {
            gap: 32px;
        }
    }
    @media (max-width: 768px) {
        .stopwatch {
            gap: 40px;
            margin-inline: -8px;
            padding: 28px 24px 40px;
        }
    }
    @media (max-width: 576px) {
        .stopwatch__screens {
            grid-template-columns: min(236px, 100%);
            justify-content: center;
        }
    }
</style>

<style>
    /* 手機畫面是直式長圖，放大時限制高度才能看到整張（只影響這頁的碼錶圖） */
    img.lightbox-image[src*="/laeta/stopwatch_"] {
        max-height: 85vh;
    }
</style>
