<template>
    <div>
        <section id="Equity-section" class="site-section site-column" aria-labelledby="equity-title">
            <SiteReveal class="site-row">
                <h2 id="equity-title" class="site-title"><span>先做雛形，</span><span>再請人修改：</span><span>權益數查詢</span></h2>
                <div class="site-prose">
                    <p>權益數查詢原本是一張單純的表格，約四十個欄位擠在一起，只用紅字標出其中幾項，「權益數」和「可運用保證金」還各出現了兩次。使用者要在表格裡來回尋找，才能看到最重要的數字。</p>
                    <p>我先做出一版雛形，拿去和業務單位確認；他看著雛形，把項目一個一個念給我聽，我再依此調整成最終版：上方用三張卡片呈現風險指標、權益數、可運用保證金，相關的數字收在各自的卡片裡，其餘欄位則分成三欄排在下方。</p>
                </div>
            </SiteReveal>

            <SiteReveal class="site-figures">
                <div class="site-card site-figure compare">
                    <SiteZoomImage src="/images/itrader/equity_current.png" alt="現行版權益數查詢：所有欄位排在同一張表格裡" />
                </div>
                <div class="site-card site-figure compare">
                    <SiteZoomImage class="wireframe" src="/images/itrader/wireframe_equity.png" alt="最終版權益數查詢的線框圖：上方三張卡片是風險指標、權益數、可運用保證金，其餘欄位分成三欄排在下方" />
                </div>
            </SiteReveal>

            <SiteReveal class="site-row">
                <div class="site-prose site-row__end">
                    <p>我認為先給出雛形再讓人修改，是有效率的做法。比起空泛地問怎麼樣比較好，讓對方直接看圖，他們就會立即做出反應、調整內容。</p>
                </div>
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
    /* 兩張圖比例不同，對齊頂端 */
    .compare {
        align-items: start;
    }
    .wireframe :deep(img) {
        border-radius: 0; /* 線框圖的外框是直角，圓角會切掉框線 */
    }
</style>
