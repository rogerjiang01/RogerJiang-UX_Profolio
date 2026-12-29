<template>
    <section id="Problem-section" aria-labelledby="problem-title">
        <div class="problem-section-container container">
            <div class="problem-section__header">
                <h3 id="problem-title">The Challenge</h3>
                <h3 class="problem-section__lead">記錄每筆手沖參數的門檻高昂，以至於最後放棄記錄，憑藉感覺去沖煮。</h3>
                <p>角色｜獨立開發。研究、設計、前端到上線</p>
                <p>期間｜2026 年 8 月底至今</p>
                <p>狀態｜已上線，<a class="case-link" href="https://laeta.tw" target="_blank" rel="noopener noreferrer">laeta.tw</a></p>
            </div>
            <div class="problem-section__points">
                <p>自從自己開始手沖咖啡之後，接觸到各式各樣的沖煮法。那些沖煮方法散落在網路世界各處，有些是他人整理的教學影片；有些是咖啡店的沖煮建議；有些則是手沖冠軍透露的獨門做法。有次在聽咖啡podcast訪談時，主持人提問：「你是否有在手沖前為自己的沖煮手法做計劃的紀錄呢？」，接著他說：「如果手沖而不去記錄，那永遠都會像是黑箱無法得到回饋進而無法進步。」</p>
                <p>每次沖煮都必須重複記下大致相同的內容；想要重現上一杯的風味時，卻忘記自己當時設定了什麼參數。</p>
                <p>因此我做了 Laeta，目標是讓紀錄得以模組化，用最直覺的操作體驗讓記錄不再是難以持續的磨練。</p>
            </div>
        </div>

        <div class="problem-intro">
            <div class="problem-intro-container container">
                <p>Laeta 想做到三件事：在手沖咖啡給予使用者正向回饋；引導新手和玩家精進手沖技巧；把散落在網路上的沖煮法整理進自己的紀錄收藏。</p>
                <p>
                    這份案例聚焦在其中一個決策：<span>記錄應該在沖完之後，還是在沖煮當下。</span>
                </p>
            </div>
        </div>
    </section>
</template>

<script setup></script>
<style scoped>
    #Problem-section {
        margin: 128px 0;
        scroll-margin-top: 240px; /*  header  */
    }

    .problem-section-container {
        margin-bottom: 128px;
    }

    .problem-section__header h3 {
        font-size: var(--en-h3-size);
        font-weight: var(--en-h3-weight);
        line-height: var(--en-h3-height);
    }
    /* 連結（同首頁 Hero） */
    .problem-section__header .case-link {
        color: var(--main-700);
        text-decoration: none;
        font-weight: 600;
    }
    .problem-section__points {
        margin-top: 64px;
    }
    .problem-section__points p {
        font-size: var(--tw-h5-size);
        font-weight: var(--tw-h5-weight);
        line-height: var(--tw-h5-lineheight);
    }

    .problem-intro {
        background-color: var(--gray-100, #f2f2f7);
        padding: 100px 0;
    }
    .problem-intro-container {
        display: flex;
        flex-direction: column;
        gap: 32px;
    }
    .problem-intro-container p {
        font-family: var(--ff-sans);
        font-size: var(--tw-h5-size);
        font-weight: var(--tw-h5-weight);
        line-height: var(--tw-h5-lineheight);
        font-style: italic;
        color: var(--gray-800);
    }
    .problem-intro-container p span {
        color: var(--main-700);
    }

    @media (max-width: 768px) {
        #Problem-section {
            margin: 64px 0;
            scroll-margin-top: 120px;
        }

        .problem-section-container {
            margin-bottom: 64px;
        }
    }
</style>
