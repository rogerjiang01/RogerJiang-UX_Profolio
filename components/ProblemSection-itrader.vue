<template>
    <div>
        <section id="Intro-section" class="site-section site-column" aria-label="案例簡介">
            <SiteReveal class="site-row">
                <div class="site-prose site-row__end">
                    <p class="site-lead"><span><span class="en">iTrader</span> 是元大期貨的</span><span>電腦版交易軟體，</span><span>一般下單匣則是其中</span><span>最核心的下單視窗。</span></p>
                    <p>這份案例記錄我如何從使用者做決定的順序，找出下單動線的問題，並在無法更動交易邏輯的限制下重新設計，再把同樣的想法延伸到智能單。最後是權益數查詢的改版，記錄我如何用雛形和業務單位確認需求。</p>
                    <div class="facts">
                        <p>角色｜UX/UI 設計師，負責下單匣的問題定義、設計提案與規格交付</p>
                        <p>期間｜2026 年 7 月至 11 月</p>
                        <p>狀態｜設計已核准並移交開發，尚未上線</p>
                    </div>
                </div>
            </SiteReveal>
        </section>

        <section id="Problem-section" class="site-section site-column" aria-labelledby="problem-title">
            <SiteReveal class="site-row">
                <h2 id="problem-title" class="site-title">問題</h2>
                <div class="site-prose">
                    <p>這次改版以元件標準化、建立設計系統為主。其中，下單匣需要做完整的使用者體驗重新設計，首要目標是防止使用者手滑、下錯單，其次是在現有的框架下讓介面變得美觀。</p>
                    <p>我從同仁轉述的使用狀況中，整理出現行一般下單匣的兩個問題：</p>
                    <ul>
                        <li><strong>欄位順序與下單邏輯相反。</strong>委託價格放在限價、市價的選擇之前；觸發價的輸入也放在委託價格之後。</li>
                        <li><strong>介面會跳動。</strong>切換國內外期貨、選擇權四個分頁時，相同的元件會出現在不同的位置。</li>
                    </ul>
                </div>
            </SiteReveal>

            <SiteReveal class="site-statement">
                <p>使用者下單時，<span class="site-accent"><span>應該先決定用什麼方式下單，</span><span>再填寫價格。</span></span></p>
                <p><span><span>現行的順序</span><span>與這個思考順序相反，</span></span><span><span>因此除了整理視覺，</span></span><span><span>更需要重新設計</span><span>下單的動線。</span></span></p>
            </SiteReveal>

            <SiteReveal class="site-card order">
                <SiteZoomImage class="order__img" src="/images/itrader/current_order.png" alt="現行版一般下單匣，標出由上而下的填寫順序：1 商品、2 口數、3 價格、4 限價或市價" />
            </SiteReveal>

            <SiteReveal class="site-card order">
                <SiteZoomImage class="order__img" src="/images/itrader/current_trigger.png" alt="現行版一般下單匣的國外期貨分頁，選擇停損限價時，觸發的輸入欄位排在價格之後" />
            </SiteReveal>

            <SiteReveal class="site-figures">
                <div v-for="item in tabs" :key="item.src" class="site-card site-figure">
                    <SiteZoomImage v-bind="item" />
                </div>
            </SiteReveal>
        </section>
    </div>
</template>

<script setup>
    const tabs = [
        { src: "/images/itrader/current_tab_1.png", alt: "現行版一般下單匣：國內期貨分頁" },
        { src: "/images/itrader/current_tab_2.png", alt: "現行版一般下單匣：國外期貨分頁" },
        { src: "/images/itrader/current_tab_3.png", alt: "現行版一般下單匣：國內選擇權分頁" },
        { src: "/images/itrader/current_tab_4.png", alt: "現行版一般下單匣：國外選擇權分頁" },
    ];
</script>

<style scoped>
    /* 和 Laeta 的資料列一致 */
    .facts {
        display: grid;
        gap: 4px;
        margin: 8px 0 16px;
        padding: 20px 0;
        border-block: 2px solid var(--s-line);
    }
    .order {
        padding: 56px 40px;
    }
    .order__img {
        max-width: 701px; /* 02 的原始寬度，再放大會糊；觸價委託比照同寬 */
        margin-inline: auto;
    }
    .order__img :deep(img) {
        border-radius: 8px;
    }
    @media (max-width: 768px) {
        .order {
            margin-inline: -8px;
            padding: 20px;
        }
    }
</style>

<style>
    /* 下單匣截圖放大：電腦版放到 1.5 倍；手機版維持原始寬度，在框內捲動才讀得到字（只影響這頁的截圖） */
    .lightbox-container:has(img[src*="/itrader/current_"]) {
        display: block;
        max-height: calc(100vh - 176px);
        overflow: auto;
        border-radius: 8px;
    }
    img.lightbox-image[src*="/itrader/current_"] {
        width: max(701px, min(95vw, 1052px, calc((100vh - 176px) * var(--ratio, 1.517)))); /* --ratio 是圖的寬高比 */
        max-width: none;
        max-height: none;
        transform: none;
        border-radius: 0;
    }
    img.lightbox-image[src*="/itrader/current_trigger"] {
        --ratio: 1.294;
    }
    img.lightbox-image[src*="/itrader/current_smart"] {
        --ratio: 1.12;
    }
</style>
