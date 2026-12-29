<template>
    <section id="Events-section" class="site-section site-column" aria-labelledby="events-title">
        <SiteReveal>
            <h2 id="events-title" class="site-title"><span>讓我重新思考的</span><span>三個事件</span></h2>
        </SiteReveal>

        <div class="site-stack">
            <SiteReveal v-for="(item, index) in events" :key="item.title">
                <SiteStoryCard v-bind="item" :reverse="index % 2 === 1" />
            </SiteReveal>
        </div>

        <SiteReveal class="site-row">
            <div class="site-prose site-row__end">
                <p>前兩件事讓我發現原本的定位有問題，於是開始製作碼錶；老闆試用後的回饋，讓我更確定這個方向。沖煮當下會一直依據當下的情境去做調整，但這些調整又很難記下，沖完再回想填寫通常數字並不符合真實狀況。</p>
            </div>
        </SiteReveal>
    </section>
</template>

<script setup>
    const events = [
        {
            title: "一、5 秒的差別喝得出來。",
            description: "第二次訪談時，老闆告訴我，悶蒸時間差 5 秒能輕易喝得出差別；中間停水時間多 7 到 8 秒，那一段的風味會特別顯著。他以前練習時會拿著碼錶，每次停水、注水都按一下。這種精確度，沖完再回想是無法彌補的。",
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
            quote: "「如果有你剛剛說的碼錶，這個問題就不見了。」",
            imgSrc: "/images/laeta/event_3_brewing.jpg",
            imgAlt: "老闆正在手沖咖啡",
        },
    ];
</script>
