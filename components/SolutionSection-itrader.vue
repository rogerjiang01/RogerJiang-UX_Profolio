<template>
    <div>
        <section id="Constraint-section" class="site-section site-column" aria-labelledby="constraint-title">
            <SiteReveal class="site-row">
                <h2 id="constraint-title" class="site-title">限制</h2>
                <div class="site-prose">
                    <p>元件與 skin 沿用現有的技術環境，下單欄位、選項與下單邏輯也沿用現行系統。其中 skin 的限制，是在設計過程中才確認的：我原本以為 skin 可以調整，做完整份設計系統之後，才確認這超出能執行的範圍。</p>
                </div>
            </SiteReveal>

            <SiteReveal class="site-statement">
                <p>因此，<span class="site-accent"><span>我能使用的工具只有</span><span>版面、順序，</span><span>以及少數可以自訂的按鈕。</span></span></p>
            </SiteReveal>
        </section>

        <section id="Research-section" class="site-section site-column" aria-labelledby="research-title">
            <SiteReveal class="site-row">
                <h2 id="research-title" class="site-title">研究</h2>
                <div class="site-prose">
                    <p>在設計之前，我先看了國內外交易平台的下單介面。</p>
                    <p><strong>國內平台</strong>大多用分頁或選項切換不同的商品，但在我看過的平台裡，很少像 iTrader 這樣，把國內外的期貨和選擇權整合在同一個下單匣。我比較的四個平台中，有三個同樣把價格排在限價、市價的選擇之前。因此，「四種商品如何共用一個下單匣」這個問題，我在國內找不到可以直接參考的做法。</p>
                    <p><strong>國外平台</strong>，例如 Interactive Brokers，整合的功能更多，畫面也更精緻。我一開始把它們當成目標，後來才確認，其中許多呈現方式是現有的技術環境做不到的。</p>
                </div>
            </SiteReveal>

            <SiteReveal class="site-figures">
                <figure v-for="item in platforms" :key="item.name" class="site-card site-figure platform">
                    <SiteZoomImage class="platform__img" :style="{ '--scale': item.scale }" :src="item.src" :alt="item.alt" />
                    <figcaption class="site-subtitle en">{{ item.name }}</figcaption>
                </figure>
            </SiteReveal>

            <SiteReveal class="site-row">
                <div class="site-prose site-row__end">
                    <p>因此我回到使用者身上，從下單時會依序做哪些決定開始，重新思考每個欄位該放在哪裡。</p>
                </div>
            </SiteReveal>
        </section>

        <section id="Approach-section" class="site-section site-column" aria-labelledby="approach-title">
            <SiteReveal class="site-row">
                <h2 id="approach-title" class="site-title">做法</h2>
                <div class="site-prose">
                    <p>針對前面的兩個問題，我做了兩個主要的調整：</p>
                    <ul>
                        <li><strong>依照下單邏輯重新排列</strong>：讓畫面由上而下的順序，就是使用者做決定的順序，先選委託方式，再填價格。</li>
                        <li><strong>四個分頁共用同一套版面</strong>：元件位置與操作按鈕固定不變，切換分頁時介面不再跳動。</li>
                    </ul>
                    <p>重新排列之後，我把現行版本的欄位逐一對照新版，確認每一個欄位都有去處。</p>
                </div>
            </SiteReveal>

            <SiteReveal class="site-card shot">
                <SiteZoomImage class="shot__img" src="/images/itrader/wireframe_order.png" alt="新版一般下單匣的線框圖，標出由上而下的填寫順序：1 商品、2 口數、3 委託方式、4 價格；委買價與委賣價旁有「點擊可帶入價格」的提示" />
            </SiteReveal>

            <SiteReveal class="site-row">
                <div class="site-prose site-row__end">
                    <p>在這個過程中，我也一併處理了兩件事：</p>
                    <ul>
                        <li><strong>讓原本隱藏的功能被看見</strong>：現行版本點擊委買價、委賣價就能把價格帶入，但畫面上沒有任何提示；新版加上提示 tooltip，讓使用者知道可以這樣操作。</li>
                        <li><strong>提前整合業務單位的需求</strong>：業務單位曾提出在下單匣顯示帳務與部位資訊，原本由 PM 安排後續排程。我藉著這次重新設計，在報價下方加上權益數、可用、最大可交易量、成交均、留倉與損益，提前完成這項需求的設計。</li>
                    </ul>
                </div>
            </SiteReveal>
        </section>
    </div>
</template>

<script setup>
    const platforms = [
        { name: "EasyWin", src: "/images/itrader/research_easywin.png", alt: "EasyWin 的期貨下單介面：用分頁切換期貨和選擇權，價格排在限價的選擇之前", scale: "100%" },
        { name: "Interactive Brokers", src: "/images/itrader/research_ib.png", alt: "Interactive Brokers 的 Rapid Order Entry 下單介面", scale: "72%" },
    ];
</script>

<style scoped>
    /* 兩張圖一橫一直：圖在卡片裡置中，圖說對齊底部 */
    .platform {
        grid-template-rows: 1fr auto;
        gap: 28px;
        margin: 0;
    }
    .platform__img {
        width: var(--scale);
        margin-inline: auto;
    }
    .shot {
        padding: 56px 40px;
    }
    .shot__img {
        max-width: 701px; /* 和「問題」的現行版截圖同寬，方便對照 */
        margin-inline: auto;
    }
    @media (max-width: 768px) {
        .shot {
            margin-inline: -8px;
            padding: 20px;
        }
    }
    @media (max-width: 576px) {
        .platform__img {
            width: 100%;
        }
    }
</style>

<style>
    /* 線框圖和權益數查詢放大：電腦版看得到整張；手機版維持可讀的寬度，在框內捲動（只影響這一頁的圖） */
    .lightbox-container:has(img:is([src*="/itrader/equity_"], [src*="/itrader/wireframe_"], [src*="/itrader/research_"])) {
        display: block;
        max-height: calc(100vh - 176px);
        overflow: auto;
        border-radius: 8px;
    }
    img.lightbox-image:is([src*="/itrader/equity_"], [src*="/itrader/wireframe_"], [src*="/itrader/research_"]) {
        width: max(760px, min(95vw, 1136px, calc((100vh - 176px) * var(--ratio, 1.303)))); /* --ratio 是圖片的寬高比 */
        max-width: none;
        max-height: none;
        transform: none;
        border-radius: 0;
    }
    img.lightbox-image[src*="/itrader/wireframe_equity"] {
        --ratio: 1.063;
    }
    img.lightbox-image[src*="/itrader/wireframe_smart_"] {
        width: max(1000px, min(95vw, 1310px, calc((100vh - 176px) * 2.038)));
    }
    img.lightbox-image[src*="/itrader/research_easywin"] {
        width: max(701px, min(95vw, 930px, calc((100vh - 176px) * 1.522)));
    }
    img.lightbox-image[src*="/itrader/research_ib"] {
        width: max(480px, min(95vw, 1060px, calc((100vh - 176px) * 0.814)));
    }
</style>
