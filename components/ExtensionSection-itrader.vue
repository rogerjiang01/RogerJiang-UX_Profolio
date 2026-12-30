<template>
    <div>
        <section id="Visual-section" class="site-section site-column" aria-labelledby="visual-title">
            <SiteReveal class="site-row">
                <h2 id="visual-title" class="site-title">視覺調整</h2>
                <div class="site-prose">
                    <p>下單匣的下拉選單和輸入框都來自 skin，是直角加上藍色外框；按鈕則有圓角、有膠囊形，選項又是圓形的，放在同一個視窗裡顯得零散。既然 skin 改不了，我就讓可以自訂的按鈕去配合它。</p>
                    <ul>
                        <li><strong>統一直角造型</strong>：我重新繪製買賣、送出和選項按鈕，把圓角和圓形改成直角，和 skin 的下拉選單、輸入框成為同一套造型。我提出三個版本，主管選擇這一版，主要也是因為整個版面有一致性。</li>
                        <li><strong>用顏色貫穿買賣方向</strong>：買賣按鈕橫跨整個下單區，選取的一側填滿顏色，另一側維持灰色。使用者選擇賣出時，按鈕底線、盤中單和預約單會一起從紅色換成綠色，送出之前視線停在哪裡，都能看到自己正在買還是賣。</li>
                        <li><strong>重新整理顏色的用途</strong>：在台灣的交易介面裡，紅色同時代表上漲和買進，綠色同時代表下跌和賣出。我把漲跌和買賣分成不同的顏色角色，再為深色與淺色介面各定一組色值，套用到 54 個畫面。AI 協助我逐一盤點，遇到用途不明確的顏色，由我判斷它應該歸在哪裡。</li>
                    </ul>
                </div>
            </SiteReveal>

            <SiteReveal class="site-figures">
                <div class="site-card site-figure order">
                    <SiteZoomImage src="/images/itrader/wireframe_buy.png" alt="選擇買進的線框圖：買進按鈕、底線、盤中單和預約單都是紅色" />
                </div>
                <div class="site-card site-figure order">
                    <SiteZoomImage src="/images/itrader/wireframe_sell.png" alt="選擇賣出的線框圖：賣出按鈕、底線、盤中單和預約單都是綠色" />
                </div>
            </SiteReveal>
        </section>

        <section id="Extension-section" class="site-section site-column" aria-labelledby="extension-title">
            <SiteReveal class="site-row">
                <h2 id="extension-title" class="site-title"><span>延伸到</span><span>智能單</span></h2>
                <div class="site-prose">
                    <p>智能單是讓使用者先設好條件，等行情達到條件時再自動送出委託的下單方式。使用者在設定時，心裡想的是：「當……時，就……」。</p>
                    <p>智能單的改版，是同仁和業務單位都提出過的需求。他們共同提到的是底色過於刺眼，尤其條件區塊的黃底白字非常難以閱讀。以現行版本的深色介面來看，白字和黃底的對比只有約 1.7:1，遠低於無障礙標準 WCAG 建議的 4.5:1。</p>
                    <p>我接著檢視整個視窗，發現除了底色，還有三個地方讓使用者需要花時間辨認：</p>
                    <ul>
                        <li><strong>標題不夠清楚。</strong>「條件」和「觸發委託設定」沒有直接說明哪一塊是門檻，哪一塊是要送出的委託。</li>
                        <li><strong>欄位沒有固定的讀法。</strong>標籤和輸入框一個接一個橫向排列，設定一個條件就要讀三個標籤。委託價格也排在限價、市價之前，和一般下單匣是同一個問題。</li>
                        <li><strong>重要的選項不顯眼。</strong>期貨與選擇權、買與賣都用小小的圓形選項呈現，和旁邊的文字混在一起。</li>
                    </ul>
                </div>
            </SiteReveal>

            <SiteReveal class="site-card current">
                <SiteZoomImage class="current__img" src="/images/itrader/current_smart.png" alt="現行版智能一般單：上方是黃底白字的條件，下方是紅底的觸發委託設定" />
            </SiteReveal>

            <SiteReveal class="site-row">
                <div class="site-prose site-row__end">
                    <p>現行版本已經把設定分成條件和觸發委託兩塊，我保留這個分法，調整這四個地方：</p>
                    <ul>
                        <li><strong>底色改成外框</strong>：黃色和紅色只留在標題列和外框，仍然能一眼分出兩塊。標籤文字和背景的對比提高到約 9.6:1，更容易閱讀。</li>
                        <li><strong>讓標題說出用途</strong>：標題改成「條件監控」和「觸發委託」，使用者一眼就能明白哪一塊是門檻，哪一塊是達到門檻後要送出的委託。</li>
                        <li><strong>沿用一般下單匣的填寫方式</strong>：每一列都是左邊類別、右邊輸入框。條件的三個標籤合併成一列，委託也改成先選限價或市價，再填價格。</li>
                        <li><strong>用自訂按鈕取代圓形選項</strong>：期貨與選擇權、買與賣改成並排的按鈕，選取的一側填滿顏色。觸發委託的標題列和外框也會跟著買賣方向換成紅色或綠色。</li>
                    </ul>
                    <p>最後，我把兩塊從上下改成左右，並對齊同一套網格。iTrader 現行的視窗以寬版為主，左右排列能符合這個格式，同時讓左邊條件、右邊委託的閱讀順序，就是「當……時，就……」的順序。</p>
                    <p>其中，智能移動停利停損單的欄位最多，除了條件和委託，還要設定移動停利與固定停損。我比較了兩種版面：</p>
                </div>
            </SiteReveal>

            <SiteReveal class="site-figures" style="--cols: 2">
                <template v-for="item in layouts" :key="item.title">
                    <article class="site-card layout site-prose">
                        <h3 class="site-subtitle">{{ item.title }}</h3>
                        <p><strong>優點</strong><br />{{ item.pro }}</p>
                        <p><strong>缺點</strong><br />{{ item.con }}</p>
                    </article>
                    <div class="site-card shot">
                        <SiteZoomImage :style="{ '--scale': item.scale }" class="shot__img" :src="item.image" :alt="item.alt" />
                    </div>
                </template>
            </SiteReveal>

            <SiteReveal class="site-row">
                <div class="site-prose site-row__end">
                    <p>我把三欄和兩欄各做成一頁完整的設計，並在簡報中寫明兩欄會留白的缺點，讓主管在知道取捨的前提下選擇。主管最後選了兩欄，因為移動停利與停損本來就是觸發條件的一部分，放在左邊更符合「當……時，就……」的思考方式。</p>
                </div>
            </SiteReveal>
        </section>
    </div>
</template>

<script setup>
    // scale：兩張圖維持設計稿的實際比例（1310 : 1172），看得出三欄的視窗比較寬
    const layouts = [
        {
            title: "三欄",
            pro: "高度和其他智能單相近",
            con: "視窗變寬",
            image: "/images/itrader/wireframe_smart_3col.png",
            alt: "三欄版線框圖：條件監控佔兩欄，移動停利條件獨立成中間一欄，右邊是觸發委託",
            scale: "100%",
        },
        {
            title: "兩欄",
            pro: "維持左邊條件、右邊委託的結構",
            con: "左欄較長，右欄下方會留白",
            image: "/images/itrader/wireframe_smart_2col.png",
            alt: "兩欄版線框圖：左邊是條件監控，移動停利與固定停損都放在這一欄；右邊是觸發委託，下方留白",
            scale: "89.5%",
        },
    ];
</script>

<style scoped>
    /* 內距和 SiteMediaCard 的文字區一致 */
    .layout {
        align-content: start;
        padding: 32px 32px 36px;
    }
    .current {
        padding: 56px 40px;
    }
    .current__img {
        max-width: 701px; /* 和「問題」的現行版截圖同寬 */
        margin-inline: auto;
    }
    .current__img :deep(img) {
        border-radius: 8px;
    }
    /* 電腦版：兩張卡片並排，圖依序排在下方；手機版：每張圖緊接在自己的卡片下面 */
    .shot {
        order: 1;
        grid-column: 1 / -1;
        padding: 56px 40px;
    }
    .shot__img {
        width: var(--scale);
        margin-inline: auto;
    }
    .order :deep(img) {
        border-radius: 0; /* 線框圖的外框是直角，圓角會切掉框線 */
    }
    @media (max-width: 768px) {
        .layout {
            padding: 24px 24px 28px;
        }
        .current {
            margin-inline: -8px;
            padding: 20px;
        }
        .shot {
            padding: 20px;
        }
        .shot__img {
            width: 100%;
        }
    }
    @media (max-width: 576px) {
        .shot {
            order: 0;
        }
    }
</style>
