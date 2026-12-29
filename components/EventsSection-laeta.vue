<template>
    <section id="Events-section" aria-labelledby="events-title">
        <!-- 章節標題 -->
        <div class="container">
            <h3 id="events-title" class="events-title">讓我重新思考的三個事件</h3>
        </div>

        <!-- 事件卡片（同 ResearchSection 的訪談） -->
        <article class="events-container">
            <div class="container">
                <PersonaCard v-for="(item, index) in events" :key="item.title" v-bind="item" :reverse="index % 2 === 1" />
            </div>
        </article>

        <!-- 總結（同 ResearchSection 的洞察） -->
        <article>
            <div class="container">
                <p>前兩件事讓我發現原本的定位有問題，於是開始製作碼錶；老闆試用後的回饋，讓我更確定這個方向。沖煮當下會一直依據當下的情境去做調整，但這些調整又很難記下，沖完再回想填寫通常數字並不符合真實狀況。</p>
            </div>
        </article>
    </section>
</template>

<script setup>
    import PersonaCard from "~/components/PersonaCard-laeta.vue";

    const events = [
        {
            title: "一、5 秒的差別喝得出來。",
            description: "第二次訪談時，老闆告訴我，悶蒸時間差 5 秒能輕易喝得出差別；中間停水時間多 7 到 8 秒，那一段的風味會特別顯著。他自己在沖煮的時候會拿著碼錶，每次停水、注水都按一下。這種精確度，沖完再回想是無法彌補的。",
            imgSrc: "/images/laeta/event_1_notes.jpg",
            imgAlt: "老闆手寫的沖煮分段紀錄",
        },
        {
            title: "二、測試者主動提到碼錶。",
            description: "9 月做易用性測試時，一位測試者在沒有任何提示下提到碼錶。他用碼錶的分圈來比喻：「它可以是順便幫我計時，然後不會是單純只是在填表格而已。」接著他說了一句我一直記得的話：",
            quote: "「我覺得如果要能持續使用，他要能創造一個我每次沖，我都會很想要把它打開的理由。」",
            imgSrc: "/images/laeta/event_2_testing.jpg",
            imgAlt: "測試者一邊手沖一邊使用 Laeta",
        },
        {
            title: "三、老闆實際試用後的回饋。",
            description: "12 月我請同一位老闆試用 Laeta。我問說這整趟記錄下來你認為最麻煩的地方是什麼？他說最麻煩的地方是事後修改停水時長，要回頭去想剛才停了多久。「我是用聞香味去判斷下水時間，所以沒空去看去記得。」聊到一半我提到正在製作的碼錶，他說：",
            quote: "「如果有你剛剛說的碼錶，就沒有這個問題了。」",
            imgSrc: "/images/laeta/event_3_brewing.jpg",
            imgAlt: "老闆正在手沖咖啡",
        },
    ];
</script>

<style scoped>
    #Events-section {
        margin: 100px 0;
    }

    /* 章節標題 */
    .events-title {
        font-weight: var(--en-h4-weight);
        margin-bottom: 64px;
        text-align: center;
    }

    article {
        margin: 64px 0;
    }

    /* 事件卡片 */
    .events-container {
        padding: 64px 0;
        background-color: var(--gray-100);
    }
    .events-container .persona-card:first-child {
        margin-top: 0;
    }
    .events-container .persona-card:last-child {
        margin-bottom: 0;
    }
</style>
