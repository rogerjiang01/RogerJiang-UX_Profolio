<template>
    <section id="Research-section" aria-labelledby="research-title">
        <div class="container">
            <!-- 章節標題 -->
            <div class="research-title-container">
                <h3 id="research-title" class="research-title">
                    <span>研究過程</span>
                    &ensp;
                    <span>Research Process</span>
                </h3>
                <p class="lead">8 月底到 9 月上旬，我訪談了台南一位資深咖啡廳老闆兩次。他沖之前會先寫下沖煮這杯咖啡的計畫，沖煮時會依據嗅覺與粉層狀態即時調整節奏，沖完再用紅筆改掉沒對上的數字。這個方法很好，但他自己也說：「大概沒有業餘玩家會這麼拼命的練習和記錄了。」</p>
                <p class="lead">Laeta 的使用者是一般手沖咖啡愛好者，他們不會花這麼多力氣在追求極致的沖煮手法上。所以我想走的方向是：讓使用者不需要多花力氣，也能輕鬆地記下沖煮參數，進而找出手法與參數是如何改變咖啡最終風味的方法。我把老闆的紅筆做法改成適合大眾的輕量版：複製上一筆紀錄再修改時，能自動標示出調整了哪些參數欄位。</p>
            </div>
        </div>

        <!-- 灰底引言帶（同 ProblemSection） -->
        <div class="problem-intro">
            <div class="problem-intro-container container">
                <p>剛開始時我還做了一個刻意的決定：<span>Laeta 只在沖之後記錄，不在沖煮當下使用。</span></p>
            </div>
        </div>

        <div class="container">
            <div class="research-reason">
                <p class="lead">我有兩個考量理由。一是要使用者在沖煮時操作手機，等於要他們改變原本的習慣。二是沖煮靠嗅覺和視覺隨時調整，沖完再回想比較合理。而計時的部分，我打算交給智慧電子秤。</p>
            </div>
        </div>
    </section>
</template>

<script setup></script>

<style scoped>
    #Research-section {
        margin: 100px 0;
    }
    /* 章節標題 */
    .research-title-container {
        margin-bottom: 64px;
    }
    .research-reason {
        margin: 64px 0 96px;
    }
    .research-title {
        font-weight: var(--en-h4-weight);
        margin-bottom: 32px;
        text-align: center;
    }

    /* 灰底引言帶（同 ProblemSection） */
    .problem-intro {
        background-color: var(--gray-100, #f2f2f7);
        padding: 100px 0;
    }
    .problem-intro-container p {
        font-size: var(--tw-h5-size);
        font-weight: var(--tw-h5-weight);
        line-height: var(--tw-h5-lineheight);
        font-style: italic;
        color: var(--gray-800);
        margin: 0;
    }
    .problem-intro-container p span {
        color: var(--main-700);
    }

    @media (max-width: 768px) {
        .research-title {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
        }
        .research-title span {
            display: block;
        }
    }
</style>
