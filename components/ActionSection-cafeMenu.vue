<template>
    <section id="Action-section" class="site-section site-column" aria-labelledby="action-title">
        <SiteReveal class="site-row">
            <h2 id="action-title" class="site-title"><span class="en">The Action</span></h2>
            <div class="site-prose">
                <p>到店內實地觀察後，我一邊與店主確認風格調性，一邊歸納空間的視覺元素與情緒氛圍。</p>
                <p>店內大量使用木質桌椅、木門與窗框，整體空間給人溫暖、放鬆、自然的感受。因此，我<span class="site-accent">以「木質感」作為視覺主軸</span>，並選擇具有手寫感的字體來呼應咖啡廳的溫度與人情味。</p>
            </div>
        </SiteReveal>

        <SiteReveal>
            <img class="site-photo" src="/images/cafe-menu/action-image.jpg" alt="蒔在咖啡店內裝潢照片" loading="lazy" width="3497" height="2331" />
        </SiteReveal>

        <div class="site-stack">
        <SiteReveal class="site-card step step--square">
            <div class="site-prose">
                <p>與店主討論，確認菜單最終將以「木製底板＋印刷紙張」的形式呈現，因此我需專注於版面佈局、色彩設定與視覺風格是否與木質載體協調一致。</p>
            </div>
            <div class="step__images">
                <img src="/images/cafe-menu/wood-board1.jpg" alt="木製底板圖片1" loading="lazy" />
                <img src="/images/cafe-menu/wood-board2.jpg" alt="木製底板圖片2" loading="lazy" />
            </div>
        </SiteReveal>

        <SiteReveal class="site-card step">
            <div class="site-prose">
                <p>首先，我整理店主提供的所有品項資料，建立資訊架構，並依照實際印刷紙張尺寸開始製作線框（wireframe）。在這階段，我特別注意<strong>資訊層級與閱讀節奏</strong>，確保消費者能在第一眼就快速理解內容。完成初版排版後，我與店主逐項確認內容與位置，建立後續視覺設計的基礎。</p>
            </div>
            <div class="step__images">
                <img src="/images/cafe-menu/typesetting1.png" alt="排版過程圖片1" loading="lazy" />
                <img src="/images/cafe-menu/typesetting2.png" alt="排版過程圖片2" loading="lazy" />
            </div>
        </SiteReveal>

        <SiteReveal class="site-card step">
            <div class="site-prose">
                <p>這次的設計中，我加入一個很喜歡的小巧思：整份菜單的各頁故意設計成「不同的長度」，越上層的紙張裁切越短，而露出的下方區塊則放入小巧的圖示，例如咖啡、甜點、花茶等。這個做法讓客人不用完全翻頁就能提前辨識分類，<strong>使菜單更具導覽性</strong>，也讓翻閱過程更直覺。這個想法源自我在排列文字內容時，觀察到分類資訊如果能提前呈現，就能讓使用者更快找到目標品項。</p>
            </div>
            <div class="step__images">
                <img src="/images/cafe-menu/nice_touch1.png" alt="設計小巧思圖片1" loading="lazy" />
                <img src="/images/cafe-menu/nice_touch2.png" alt="設計小巧思圖片2" loading="lazy" />
            </div>
        </SiteReveal>

        <SiteReveal class="site-card step step--wide">
            <div class="site-prose">
                <p>在視覺風格上，我挑選了多組與「木質氛圍」協調的色票供店主選擇，包含<strong>溫暖的黃色、低彩度黃綠色與咖啡色系</strong>。</p>
            </div>
            <div class="step__images">
                <img src="/images/cafe-menu/color-select1.png" alt="顏色挑選圖片1" loading="lazy" />
                <img src="/images/cafe-menu/color-select2.png" alt="顏色挑選圖片2" loading="lazy" />
                <img src="/images/cafe-menu/color-select3.png" alt="顏色挑選圖片3" loading="lazy" />
            </div>
        </SiteReveal>
        </div>

        <SiteReveal class="site-row">
            <div class="site-prose site-row__end">
                <p>在多輪調整細節後，除了確認使用帶有<strong>溫暖復古感的黃色</strong>，在圖示上我選用手繪感的風格，讓整體菜單的調性更加一致。與店主討論後確定這個版本是最終版，並且將攜帶這個檔案前往印刷。</p>
            </div>
        </SiteReveal>

        <div class="site-figures">
            <SiteReveal v-for="n in 4" :key="n"><img class="menu" :src="`/images/cafe-menu/menu_final${n}.png`" :alt="`最終版菜單圖片${n}`" loading="lazy" width="716" height="1000" /></SiteReveal>
        </div>
    </section>
</template>

<style scoped>
    /* 設計步驟：左邊說明、右邊圖片 */
    .step {
        display: grid;
        grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
        align-items: center;
        gap: 56px;
        padding: 56px;
    }
    .step--wide {
        grid-template-columns: minmax(0, 1fr);
    }
    .step--wide .site-prose {
        max-width: 720px;
    }
    .step__images {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 24px;
    }
    .step__images img,
    .menu {
        display: block;
        width: 100%;
        height: auto;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }
    .step--square img {
        aspect-ratio: 1;
        object-fit: cover;
    }
    @media (max-width: 1100px) {
        .step {
            grid-template-columns: minmax(0, 1fr);
            gap: 32px;
            padding: 40px;
        }
    }
    @media (max-width: 768px) {
        .step {
            padding: 28px 24px;
        }
        .step__images {
            gap: 12px;
        }
    }
</style>
