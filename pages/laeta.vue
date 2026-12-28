<!-- Laeta 案例頁。正文取自 Roger 改寫的案例稿（作品集資料夾 laeta-案例初稿.md），只修正錯字；沒有數據的段落寫明尚無數據，不代寫他的收穫。 -->
<template>
    <article class="case-laeta">
        <header class="case-head">
            <div class="container case-narrow">
                <p class="case-eyebrow">Side Project・獨立開發</p>
                <h1 class="case-title">Laeta｜讓手沖紀錄跟上沖煮當下的節奏</h1>
                <p class="case-lead">Laeta 是我為業餘手沖玩家做的沖煮紀錄 App。這個案例記錄我怎麼從使用者的行為裡，發現產品原本的定位錯了，並把它修正過來。</p>
                <dl class="case-meta">
                    <div><dt>角色</dt><dd>獨立開發。研究、設計、前端到上線都由我負責</dd></div>
                    <div><dt>期間</dt><dd>2026 年 9 月至今</dd></div>
                    <div><dt>方法</dt><dd>深度訪談、易用性測試、實地試用</dd></div>
                    <div><dt>工具</dt><dd>Figma、FigJam、Nuxt、Supabase</dd></div>
                </dl>
            </div>
        </header>

        <div class="container case-narrow case-body">
            <section>
                <h2>挑戰</h2>
                <p>自從自己開始手沖咖啡之後，接觸到各式各樣的沖煮法。那些沖煮方法散落在網路世界各處，有些是他人整理的教學影片；有些是咖啡店的沖煮建議；有些則是手沖冠軍透露的獨門做法。有次在聽咖啡podcast訪談時，主持人提問：「你是否有在手沖前為自己的沖煮手法做計劃的紀錄呢？」，接著他說：「如果手沖而不去記錄，那永遠都會像是黑箱無法得到回饋進而無法進步。」</p>
                <p>然而紀錄每筆手沖的門檻高昂，每次都必須重複大致相同的內容，以至於最後放棄紀錄，憑藉感覺去沖煮；或是想要重現上一杯的風味卻忘記自己設定什麼參數。</p>
                <p>因此我做了 Laeta，目標是讓紀錄得以模組化，用最直覺的操作體驗讓紀錄不再是難以持續的磨練。</p>
                <p>Laeta 想做到三件事：在手沖咖啡給予使用者正向回饋； 引導新手和玩家精進手沖技巧；把散落在網路上的沖煮法整理進自己的紀錄收藏。這份案例聚焦在其中一個決策：紀錄應該在沖完之後，還是在沖煮當下。</p>
            </section>

            <section>
                <h2>研究</h2>
                <p>8 月底，我訪談了台南一位資深咖啡廳老闆兩次。他沖之前會先寫下沖煮這杯咖啡的計畫，沖煮時會依據嗅覺與粉層狀態即時調整節奏，沖完再用紅筆改掉沒對上的數字。這個方法很好，但他自己也說：「大概沒有業餘玩家會這麼拼命的練習和記錄了。」</p>
                <p>Laeta 的使用者是一般手沖咖啡愛好者，他們不會花這麼多力氣在追求極致的沖煮手法上。所以我想走的方向是：讓使用者不需要多花力氣，也能輕鬆地記下沖煮參數，進而找出手法與參數是如何改變咖啡最終風味的方法。我把老闆的紅筆做法改成適合大眾的輕量版：複製上一筆紀錄再修改時，能自動標示出調整了哪些參數欄位。</p>
                <p>剛開始時我還做了一個刻意的決定：Laeta 只在沖之後記錄，不在沖煮當下使用。我有兩個考量理由。一是要使用者在沖煮時操作手機，等於要他們改變原本的習慣。二是沖煮靠嗅覺和視覺隨時調整，沖完再回想比較合理。而計時的部分，我打算交給智慧電子秤。</p>
            </section>

            <section>
                <h2>讓我重新思考的三個事件</h2>
                <h3>一、5 秒的差別喝得出來。</h3>
                <p>第二次訪談時，老闆告訴我，悶蒸時間差 5 秒能輕易喝得出差別；中間停水時間多 7 到 8 秒，那一段的風味會特別顯著。他自己在沖煮的時候會拿著碼錶，每次停水、注水都按一下。這種精確度，沖完再回想是無法彌補的。</p>
                <h3>二、測試者主動提到碼錶。</h3>
                <p>9 月做易用性測試時，一位測試者在沒有任何提示下提到碼錶。他用碼錶的分圈來比喻：「它可以是順便幫我計時，然後不會是單純只是在填表格而已。」接著他說了一句我一直記得的話：「我覺得如果要能持續使用，他要能創造一個我每次沖，我都會很想要把它打開的理由。」</p>
                <h3>三、老闆實際試用後的回饋。</h3>
                <p>12 月我請同一位老闆試用 Laeta。我問說這整趟記錄下來你認為最麻煩的地方是什麼？他說最麻煩的地方是事後修改停水時長，要回頭去想剛才停了多久。「我是用聞香味去判斷下水時間，所以沒空去看去記得。」聊到一半我提到碼錶的構想，他說：「如果有你剛剛說的碼錶，就沒有這個問題了。」</p>
                <p>這三件事放在一起，我才發現原本的定位有問題。沖煮當下會一直依據當下的情境去做調整，但這些調整又很難記下，沖完再回想填寫通常數字並不符合真實狀況。</p>
            </section>

            <section>
                <h2>修正定位</h2>
                <p>我把 Laeta 的方向改成：在沖煮當下，用最小的摩擦力做到最精準的紀錄。</p>
                <p>我刻意做成獨立的碼錶功能。基本紀錄還是沖完再填，只有想記錄精確時間的人，才在沖煮時打開碼錶功能。這樣原本習慣事後做記錄的人不受影響，需要精確記錄時間的人也有地方記。</p>
                <h3>碼錶的設計</h3>
                <p>畫面上只有兩顆按鈕：一顆佔螢幕1/3的主要按鈕，每按一次就會切換停水和注水狀態，同時做出類似碼錶分圈的紀錄；結束鍵固定在右上角，以避免誤觸。視覺上也透過對比度高的綠色和非按鈕做出區隔，使用者可以快速找到可操作的位置。</p>
                <p>碼錶的第一階段在 12 月底完成。</p>
            </section>

            <section>
                <h2>一個人怎麼把它做出來</h2>
                <p>Laeta 從設計到程式都是我帶著 AI 完成的。我在Claude 的 Project 中請AI聊天室建立一系列規則與文件，並指派其作為產品經理與專案經理，並且使用Claude Code進行開發。一開始我發現自己花很多時間在不同工具之間轉貼文字，於是用 FigJam 把整個開發流程畫成泳道圖，一個節點一個節點檢查：這一步的理由是什麼？有沒有作用？能不能提早，或自動化交給程式處理？</p>
                <p>調整之後，每一輪我要手動轉貼的次數從 2 次降到 0 次，同時進行的工作也從一次一件變成最多三件。例如拍豆袋辨識功能，API、畫面和辨識準確度的驗證是同時進行的。現在我在手機上就能下指令和驗收。</p>
            </section>

            <section>
                <h2>結果</h2>
                <p>碼錶剛完成，尚未有使用數據。</p>
                <p>紅筆的輕量版還沒發揮作用。老闆試用時沒有用到複製功能，他直接按加號開始新的紀錄，不知道可以這樣用。下一步我要設計引導，讓使用者發現這個功能。</p>
            </section>

            <section>
                <h2>檢討與復盤</h2>
                <p>接下來要做的事：</p>
                <ul>
                    <li>設計複製功能的引導</li>
                    <li>看碼錶上線兩週的使用數據</li>
                    <li>「帶著我沖」做或不做</li>
                </ul>
            </section>

            <nav class="case-back">
                <NuxtLink to="/#Work">← 回到作品列表</NuxtLink>
            </nav>
        </div>
    </article>
</template>

<script setup>
    useHead({
        title: "Laeta｜讓手沖紀錄跟上沖煮當下的節奏 - Roger Jiang",
        meta: [{ name: "description", content: "Laeta 是我為業餘手沖玩家做的沖煮紀錄 App。從使用者的行為裡發現產品原本的定位錯了，並把它修正為沖煮當下的紀錄工具。" }],
    });
</script>

<style scoped>
    .case-laeta {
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
</style>
