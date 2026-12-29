<template>
    <div>
        <section id="Extension-section" class="site-section site-column" aria-labelledby="extension-title">
            <SiteReveal class="site-row">
                <h2 id="extension-title" class="site-title"><span>延伸到</span><span>智能單</span></h2>
                <div class="site-prose">
                    <p>智能單是讓使用者先設好條件，等行情達到條件時再自動送出委託的下單方式。使用者在設定時，心裡想的是：「當……時，就……」。</p>
                    <p>因此我把設定分成條件監控和觸發委託兩塊，讓閱讀的順序就是這句話的順序。這兩塊可以上下排，也可以左右排。iTrader 現行的視窗以寬版為主，為了同時滿足這個順序和寬版的格式，我選擇左右排列，左邊設定條件，右邊設定委託。</p>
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
                    <p>為了讓左欄容易閱讀，我把移動停利的設定寫成一句完整的話，輸入框直接放在句子裡：「當獲利超過<span class="blank">〔　〕tick</span>，自高（低）點回檔<span class="blank">〔　〕tick</span> 則送出平倉」。使用者讀完這句話，就知道自己設定了什麼。</p>
                </div>
            </SiteReveal>
        </section>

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
    .blank {
        white-space: nowrap;
    }
    @media (max-width: 768px) {
        .layout {
            padding: 24px 24px 28px;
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
