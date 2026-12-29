<template>
    <section id="Design-section" class="site-section site-column" aria-labelledby="design-title">
        <SiteReveal class="site-row">
            <h2 id="design-title" class="site-title"><span>設計、測試、迭代</span> <span class="en">Design, Test, Iterate</span></h2>
            <div class="site-prose">
                <p>完成使用者研究後，我以 User Flow 將抽象概念轉化為實際操作流程，並據此製作 Lo-Fi Wireframe。在設計過程中，我面臨的挑戰是如何讓使用者在「訓練陪跑」功能中能直覺調整數據而不增加操作負擔。經過多次易用性測試後，我最終選擇在訓練介面中直接提供即時修改功能，使操作更連貫、體驗更流暢，同時避免頻繁中斷。</p>
            </div>
        </SiteReveal>

        <SiteReveal>
            <h3 class="site-subtitle"><span class="en">Lo-Fi Wireframe</span></h3>
        </SiteReveal>

        <div class="site-figures">
            <SiteReveal v-for="(item, index) in wireframes" :key="item.src" class="site-card wireframe">
                <h4>Wireframe {{ index + 1 }}: {{ item.title }}</h4>
                <SiteZoomImage :src="item.src" :alt="`Wireframe ${index + 1} - ${item.title}`" />
            </SiteReveal>
        </div>

        <SiteReveal class="site-row">
            <h3 class="site-subtitle">易用性測試</h3>
            <div class="site-prose">
                <p>我找了5位受試者進行易用性測試，透過情境描述，讓使用者身歷其境的使用Prototype達成目標。整理出使用者共同遇見的挫折點與困惑，以下分別用圖舉例，Before是受試者測試的版本、After為修改後的結果。</p>
            </div>
        </SiteReveal>

        <div class="site-stack">
            <SiteReveal v-for="n in 2" :key="n" class="site-card compare">
                <SiteZoomImage :src="`/images/reframe/example${n}-1.png`" :alt="`Usability test - example${n} before`" />
                <SiteZoomImage :src="`/images/reframe/example${n}-2.png`" :alt="`Usability test - example${n} after`" />
            </SiteReveal>
        </div>
    </section>
</template>

<script setup>
    const wireframes = [
        { title: "摘要介面", src: "/images/reframe/wireframe_index.png" },
        { title: "訓練介面", src: "/images/reframe/wireframe_train.png" },
        { title: "飲食介面", src: "/images/reframe/wireframe_food.png" },
        { title: "個人介面", src: "/images/reframe/wireframe_account.png" },
    ];
</script>

<style scoped>
    .wireframe {
        display: grid;
        grid-template-rows: auto 1fr;
        align-items: center;
        gap: 24px;
        padding: 32px;
    }
    .wireframe h4 {
        margin: 0;
        font-family: var(--s-body);
        font-size: 17px;
        font-weight: 500;
        line-height: 1.5;
        color: var(--s-ink);
    }
    .wireframe :deep(img) {
        max-height: 460px;
        object-fit: contain;
    }
    /* 修改前、修改後兩張圖同高，手機畫面就會一樣大 */
    .compare {
        display: flex;
        justify-content: center;
        gap: 96px;
        padding: 64px 48px 48px;
    }
    .compare > :first-child {
        width: 266px;
    }
    .compare > :last-child {
        width: 424px;
    }
    @media (max-width: 768px) {
        .wireframe {
            padding: 24px 20px;
        }
        .compare {
            gap: 32px;
            padding: 40px 24px 32px;
        }
        .compare > :first-child {
            flex: 431;
        }
        .compare > :last-child {
            flex: 687;
        }
    }
    @media (max-width: 576px) {
        .compare {
            flex-direction: column;
            gap: 40px;
        }
        .compare > :first-child {
            flex: none;
            width: 62.8%;
        }
        .compare > :last-child {
            flex: none;
            width: 100%;
        }
    }
</style>

<style>
    /* 直式長圖放大時限制高度，才能看到整張 */
    img.lightbox-image[src*="/reframe/example"] {
        max-height: 85vh;
    }
</style>
