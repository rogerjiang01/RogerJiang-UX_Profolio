<template>
    <article class="case-text">
        <header class="case-head">
            <div class="container case-narrow">
                <p class="case-eyebrow">工作專案・公開摘要</p>
                <h1 class="case-title">交易平台｜讓使用者自己決定，每個視窗裡要放哪些分頁</h1>
                <p class="case-lead">這是一套規劃中的桌機版交易平台；設計團隊負責的是階段性任務，做出可操作的原型。這份案例記錄我和 PM 對「視窗與分頁該怎麼組織」的不同看法，以及我在答不出對方問題的情況下，如何事後想清楚自己真正在主張的是什麼。</p>
                <dl class="case-meta">
                    <div><dt>角色</dt><dd>UX/UI 設計師，負責介面與資訊架構</dd></div>
                    <div><dt>期間</dt><dd>2026 年 6 月至 7 月</dd></div>
                    <div><dt>狀態</dt><dd>我們負責的階段已結束，做出可操作的原型</dd></div>
                </dl>
            </div>
        </header>

        <div class="container case-narrow case-body">

<h2>問題</h2>
<p>交易者在桌機上會同時打開市場報價、圖表、下單與帳務等多個面板。當時的版面由設計端把內容預先分好類別。PM 並不反對分頁，也不反對使用者自訂版面；他的考量是，平台已經能複製、並排與自由配置視窗，而圖表、報價、下單這些模組需要同時監看，收進分頁反而會提高切換的成本，應該先確認哪些操作用分頁會比多視窗並排更有效率。</p>
<p>然而我認為需要先釐清的，是哪些內容該放在同一個視窗裡，應該由誰來決定：由設計端固定組合，或由使用者自己組合。每位交易者的工作方式不同，如果組合方式由設計端預先決定，之後只要有使用者需要一組沒被預想到的組合，就必須重新設計一次，而設計端無法為每一個有特殊需求的使用者打造客製的內容。</p>

<h2>決策</h2>
<p>我主張團隊事先定好一套框架，讓這套框架容納任何有客製化想法的使用者：新使用者打開時看到的是預設版面，不需要自己動手；有自己一套做法的專業使用者，則可以在每個視窗裡新增任何功能頁面作為分頁，並用拖曳把分頁併入其他視窗或拉出成獨立視窗。這樣一來，不需要為每一位客戶獨立開發組合介面。最後由主管決定採用這個方向。</p>

<h2>沒有答出來的問題</h2>
<p>討論時，PM 問我這個開放式的組合機制具體改善了什麼流程、是不是高頻的使用情境。我答不出來，只能從「只要有一位使用者要求，就必須重新設計」的角度回應。</p>
<p>事後回頭整理，我才想通：使用頻率適合用來檢驗一個解決具體問題的功能，而我主張的是一種讓使用者自己應付各種組合需求的能力，兩者不適合用同一把尺衡量。</p>

<h2>檢討與復盤</h2>
<p>如果 PM 現在再問我，哪些操作用分頁會比多視窗並排更有效率，我會回答：並排和分頁可以並存。預設版面可讓圖表、報價、下單同時並排，分頁則留給想自己組合的人使用，這是基礎框架的建置，提供使用者自由客製化的空間，兩者不必二選一。</p>
<p>讓使用者自由組合，初期需要投入更高的設計與工程成本。然而，相較於硬性規定版面該如何呈現，先提供一套基礎框架，預期能減少日後為了因應客戶需求而不斷客製的開發成本。</p>

            <p class="case-note">此為公開摘要；完整案例可於面試時展示。</p>

            <nav class="case-back">
                <NuxtLink to="/#Work">← 回到作品列表</NuxtLink>
            </nav>
        </div>
    </article>
</template>

<script setup>
    useHead({
        title: "交易平台｜讓使用者自己決定，每個視窗裡要放哪些分頁 - Roger Jiang",
        meta: [{ name: "description", content: "桌機版交易平台的視窗與分頁：哪些內容該放在同一個視窗裡，應該由誰來決定。" }],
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
