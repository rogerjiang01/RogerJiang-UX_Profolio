<template>
    <article class="case-text">
        <header class="case-head">
            <div class="container case-narrow">
                <p class="case-eyebrow">工作專案・公開摘要</p>
                <h1 class="case-title">iTrader｜從下單動線重新設計一般下單匣</h1>
                <p class="case-lead">iTrader 是元大期貨的電腦版交易軟體，一般下單匣則是其中最核心的下單視窗。這份案例記錄我如何找出下單動線的問題，並在無法更動元件與交易邏輯的限制下重新設計。</p>
                <dl class="case-meta">
                    <div><dt>角色</dt><dd>UX/UI 設計師，負責下單匣的問題定義、設計提案與規格交付</dd></div>
                    <div><dt>期間</dt><dd>2026 年 7 月至 11 月</dd></div>
                    <div><dt>狀態</dt><dd>設計已核准並移交開發，尚未上線</dd></div>
                </dl>
            </div>
        </header>

        <div class="container case-narrow case-body">

<h2>問題</h2>
<p>這次改版以元件標準化、建立設計系統為主。其中，下單匣需要做完整的使用者體驗重新設計，目標是防止使用者手滑、下錯單。</p>
<p>現行的一般下單匣有兩個問題：</p>
<ul>
<li><strong>欄位順序與下單邏輯相反。</strong> 委託價格放在限價、市價的選擇之前；觸價的輸入也放在委託價格之後。</li>
<li><strong>介面會跳動。</strong> 切換國內外期貨、選擇權四個分頁時，相同的元件會出現在不同的位置。</li>
</ul>
<p>使用者下單時，應該先決定用什麼方式下單，再填寫價格。現行的順序與這個思考順序相反，因此這不只是視覺不一致的問題，也是下單動線的問題。</p>

<h2>限制</h2>
<p>元件與 skin 沿用現有的技術環境，欄位、選項與下單邏輯也沿用現行系統，設計只能調整介面的配置與呈現。其中 skin 的限制，是在設計過程中才確認的：我原本以為 skin 可以調整，做完整份規格之後，才確認這超出能執行的範圍。</p>
<p>換句話說，在元件換不了、邏輯動不了的前提下，我能使用的工具只有版面與順序。</p>

<h2>做法</h2>
<ul>
<li><strong>依照下單邏輯重新排列</strong>：讓畫面由上而下的順序，就是使用者做決定的順序，先選委託方式，再填價格。</li>
<li><strong>四個分頁共用同一套版面</strong>：元件位置與操作按鈕固定不變，切換分頁時介面不再跳動。</li>
<li><strong>逐欄對照，確認資訊沒有遺漏</strong>：把現行版本的欄位逐一對照新版，確認每一個欄位都有去處。</li>
<li><strong>讓原本隱藏的功能被看見</strong>：現行版本點擊委買價、委賣價就能把價格帶入，但畫面上沒有任何提示；新版加上提示，讓這個功能被看見。</li>
</ul>
<p>我把設計整理成三個版本向主管報告。之後在其他下單匣遇到有取捨的版面時，我也把每個方案的缺點明寫在簡報中，讓決策者在知道取捨的前提下選擇。</p>

<h2>先做雛形，再請人修改：權益數查詢</h2>
<p>權益數查詢原本是一張單純的表格，所有欄位的份量相同，看不出重點。我先做出一版雛形，拿去和業務單位確認；他看著雛形，把項目一個一個念給我聽，我再依此調整成最終版。</p>
<p>我認為先給出雛形再讓人修改，是有效率的做法。比起空泛地問怎麼樣比較好，讓對方直接看圖，他們就會立即做出反應、調整內容。</p>

<h2>上線後怎麼確認</h2>
<p>我預計從三個地方確認改版是否有效：使用者回報操作問題的次數、下錯單後改單的比例，以及業務單位給予的回饋。</p>

<h2>檢討與復盤</h2>
<p>如果重來一次，我可能不會全然地去參考國外那些設計非常良好的介面，而是從現有的介面去發想。我應該更清楚地理解當前的設計規範和使用者的操作習慣，而不是像做自己的作品那樣，無拘束地做到最好、最理想。設計之前，要先盤點所有的技術限制和設計條件，用這個專案的角度去定義好的設計，而不是把最理想的設計當作好設計的標準。</p>

            <p class="case-note">此為公開摘要；設計稿與完整案例可於面試時展示。</p>

            <nav class="case-back">
                <NuxtLink to="/#Work">← 回到作品列表</NuxtLink>
            </nav>
        </div>
    </article>
</template>

<script setup>
    useHead({
        title: "iTrader｜從下單動線重新設計一般下單匣 - Roger Jiang",
        meta: [{ name: "description", content: "iTrader 一般下單匣的重新設計：找出欄位順序與下單邏輯相反的問題，在無法更動元件與交易邏輯的限制下，用版面與順序重新設計。" }],
    });
</script>

<style scoped>
    .case-text {
        font-family: var(--ff-sans);
        color: var(--gray-1100);
    }
    .case-narrow {
        max-width: 760px;
    }
    .case-head {
        background: var(--gray-100);
        padding: 72px 0 48px;
    }
    .case-eyebrow {
        color: var(--main-700);
        font-weight: 700;
        margin-bottom: 8px;
    }
    .case-title {
        font-size: clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem);
        font-weight: 700;
        line-height: 1.3;
        margin-bottom: 20px;
    }
    .case-lead {
        font-size: 1.125rem;
        line-height: 1.8;
        color: var(--gray-900);
    }
    .case-meta {
        display: grid;
        gap: 8px;
        margin: 28px 0 0;
    }
    .case-meta > div {
        display: flex;
        gap: 16px;
    }
    .case-meta dt {
        flex: 0 0 3em;
        color: var(--gray-700);
        font-weight: 700;
    }
    .case-meta dd {
        margin: 0;
    }
    .case-body {
        padding: 48px 12px 96px;
    }
    .case-body section {
        margin-bottom: 56px;
    }
    .case-body h2 {
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--main-700);
        margin-bottom: 20px;
    }
    .case-body h3 {
        font-size: 1.125rem;
        font-weight: 700;
        margin: 28px 0 10px;
    }
    .case-body p,
    .case-body li {
        line-height: 1.9;
        margin-bottom: 14px;
    }
    .case-back a {
        color: var(--main-700);
        text-decoration: none;
    }
    .case-body ul {
        padding-left: 1.25rem;
        margin-bottom: 14px;
    }
    .case-note {
        color: var(--gray-700);
        font-style: italic;
        border-top: 1px solid var(--gray-200);
        padding-top: 24px;
    }
</style>
