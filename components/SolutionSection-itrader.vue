<template>
    <div>
        <section id="Constraint-section" class="site-section site-column" aria-labelledby="constraint-title">
            <SiteReveal class="site-row">
                <h2 id="constraint-title" class="site-title">限制</h2>
                <div class="site-prose">
                    <p>元件與 skin 沿用現有的技術環境，欄位、選項與下單邏輯也沿用現行系統，設計只能調整介面的配置與呈現。其中 skin 的限制，是在設計過程中才確認的：我原本以為 skin 可以調整，做完整份規格之後，才確認這超出能執行的範圍。</p>
                </div>
            </SiteReveal>

            <SiteReveal class="site-statement">
                <p><span>換句話說，</span><span><span>在元件換不了、</span><span>邏輯動不了的前提下，</span></span><span class="site-accent"><span>我能使用的工具</span><span>只有版面與順序。</span></span></p>
            </SiteReveal>
        </section>

        <section id="Approach-section" class="site-section site-column" aria-labelledby="approach-title">
            <SiteReveal class="site-row">
                <h2 id="approach-title" class="site-title">做法</h2>
                <div class="site-prose">
                    <ul>
                        <li><strong>依照下單邏輯重新排列</strong>：讓畫面由上而下的順序，就是使用者做決定的順序，先選委託方式，再填價格。</li>
                        <li><strong>四個分頁共用同一套版面</strong>：元件位置與操作按鈕固定不變，切換分頁時介面不再跳動。</li>
                        <li><strong>逐欄對照，確認資訊沒有遺漏</strong>：把現行版本的欄位逐一對照新版，確認每一個欄位都有去處。</li>
                        <li><strong>讓原本隱藏的功能被看見</strong>：現行版本點擊委買價、委賣價就能把價格帶入，但畫面上沒有任何提示；新版加上提示，讓這個功能被看見。</li>
                    </ul>
                    <p>我把設計整理成三個版本向主管報告。之後在其他下單匣遇到有取捨的版面時，我也把每個方案的缺點明寫在簡報中，讓決策者在知道取捨的前提下選擇。</p>
                </div>
            </SiteReveal>

            <SiteReveal class="site-card shot">
                <SiteZoomImage class="shot__img shot__img--order" src="/images/itrader/wireframe_order.png" alt="新版一般下單匣的線框圖，標出由上而下的填寫順序：1 商品、2 口數、3 委託方式、4 價格；委買價與委賣價旁有「點擊可帶入價格」的提示" />
            </SiteReveal>
        </section>

        <section id="Equity-section" class="site-section site-column" aria-labelledby="equity-title">
            <SiteReveal class="site-row">
                <h2 id="equity-title" class="site-title"><span>先做雛形，</span><span>再請人修改：</span><span>權益數查詢</span></h2>
                <div class="site-prose">
                    <p>權益數查詢原本是一張單純的表格，所有欄位的份量相同，看不出重點。我先做出一版雛形，拿去和業務單位確認；他看著雛形，把項目一個一個念給我聽，我再依此調整成最終版。</p>
                    <p>我認為先給出雛形再讓人修改，是有效率的做法。比起空泛地問怎麼樣比較好，讓對方直接看圖，他們就會立即做出反應、調整內容。</p>
                </div>
            </SiteReveal>

            <SiteReveal class="site-card shot">
                <SiteZoomImage class="shot__img" src="/images/itrader/equity_current.png" alt="現行版權益數查詢：所有欄位排在同一張表格裡" />
            </SiteReveal>
        </section>

        <section id="Validation-section" class="site-section site-column" aria-labelledby="validation-title">
            <SiteReveal class="site-row">
                <h2 id="validation-title" class="site-title"><span>上線後</span><span>怎麼確認</span></h2>
                <div class="site-prose">
                    <p>我預計從三個地方確認改版是否有效：使用者回報操作問題的次數、下錯單後改單的比例，以及業務單位給予的回饋。</p>
                </div>
            </SiteReveal>
        </section>

        <section id="Reflection-section" class="site-section site-column" aria-labelledby="reflection-title">
            <SiteReveal class="site-row">
                <h2 id="reflection-title" class="site-title">檢討與復盤</h2>
                <div class="site-prose">
                    <p>如果重來一次，我可能不會全然地去參考國外那些設計非常良好的介面，而是從現有的介面去發想。我應該更清楚地理解當前的設計規範和使用者的操作習慣，而不是像做自己的作品那樣，無拘束地做到最好、最理想。設計之前，要先盤點所有的技術限制和設計條件，用這個專案的角度去定義好的設計，而不是把最理想的設計當作好設計的標準。</p>
                    <p>此為公開摘要；設計稿與完整案例可於面試時展示。</p>
                </div>
            </SiteReveal>

            <a class="site-top" href="#top"><img src="/images/reframe/back-to-top.svg" alt="back-to-top" /></a>
        </section>
    </div>
</template>

<style scoped>
    .shot {
        padding: 56px 40px;
    }
    .shot__img {
        max-width: 800px;
        margin-inline: auto;
    }
    .shot__img--order {
        max-width: 701px; /* 和「問題」的現行版截圖同寬，方便對照 */
    }
    .shot__img :deep(img) {
        border-radius: 8px;
    }
    .shot__img--order :deep(img) {
        border-radius: 0; /* 線框圖自己有外框線，圓角會把四個角切斷 */
    }
    @media (max-width: 768px) {
        .shot {
            margin-inline: -8px;
            padding: 20px;
        }
    }
</style>

<style>
    /* 線框圖和權益數查詢放大：電腦版看得到整張；手機版維持可讀的寬度，在框內捲動（只影響這兩張圖） */
    .lightbox-container:has(img:is([src*="/itrader/equity_"], [src*="/itrader/wireframe_"])) {
        display: block;
        max-height: calc(100vh - 176px);
        overflow: auto;
        border-radius: 8px;
    }
    img.lightbox-image:is([src*="/itrader/equity_"], [src*="/itrader/wireframe_"]) {
        width: max(760px, min(95vw, 1136px, calc((100vh - 176px) * 1.303))); /* 1.303 是較高那張圖的寬高比 */
        max-width: none;
        max-height: none;
        transform: none;
        border-radius: 0;
    }
</style>
