<template>
    <section id="Reflection-section" aria-labelledby="reflection-title">
        <div class="container">
            <!-- 章節標題 -->
            <h3 id="reflection-title" class="reflection-title">檢討與復盤 Reflection</h3>

            <!-- 內文與清單（同 ResearchSection 的行為地圖） -->
            <p>紅筆的輕量版還沒發揮作用。老闆試用時沒有用到複製功能。他拿到網址後，直接按右下角的加號開始記錄，沒有切到其他分頁，因此不知道可以這樣用。他也提到自己每次用的豆子都不同。下一步我要設計引導，讓使用者發現這個功能。</p>
            <p class="mb-3">接下來要做的事：</p>
            <ul>
                <li>設計複製功能的引導</li>
                <li>看碼錶上線兩週的使用數據</li>
            </ul>
        </div>

        <div class="back-to-top">
            <a href="#top"><img src="/images/reframe/back-to-top.svg" alt="back-to-top" /></a>
        </div>
    </section>
</template>

<script setup></script>

<style scoped>
    #Reflection-section {
        padding: 100px 0;
    }

    /* 章節標題 */
    .reflection-title {
        font-weight: var(--en-h4-weight);
        margin-bottom: 64px;
        text-align: center;
    }

    /* Back to top（同 FinalSection） */
    .back-to-top {
        text-align: center;
        margin-top: 100px;
    }

    @media (max-width: 768px) {
        #Reflection-section {
            padding: 64px 0;
        }
        .back-to-top {
            width: 48px;
            margin: 64px auto 0;
        }
        .back-to-top img {
            width: 100%;
            height: auto;
        }
    }
</style>
