<template>
    <section id="Research-section" class="site-section site-column" aria-labelledby="research-title">
        <SiteReveal class="site-row">
            <h2 id="research-title" class="site-title"><span>研究過程</span> <span class="en">Research Process</span></h2>
            <div class="site-prose">
                <p>為了釐清使用者在健身與飲食管理上的真實需求，我透過行為地圖與訪談了解痛點，歸納洞察後建立使用者旅程地圖，進一步找出設計介入的機會，並以影響成本矩陣確立 MVP 方向。</p>
            </div>
        </SiteReveal>

        <SiteReveal class="site-row">
            <h3 class="site-subtitle">行為地圖</h3>
            <div class="site-prose">
                <p>為了更貼近使用者的情境，我透過行為地圖拆解使用者在健身與飲食前後所做的所有行為，再思考每個行為背後潛在的痛點，最後整理出 6 個潛在痛點：</p>
                <ol>
                    <li>飲食紀錄不精確、知識不足</li>
                    <li>缺乏長期規劃與明確方向</li>
                    <li>難以堅持訓練、缺乏即時回饋</li>
                    <li>新手起步困難、資訊過載</li>
                    <li>工具與介面操作不直覺</li>
                    <li>生活行程擠壓、缺乏彈性設計</li>
                </ol>
            </div>
        </SiteReveal>

        <SiteReveal class="site-row">
            <h3 class="site-subtitle">訪談</h3>
            <div class="site-prose">
                <p>我訪談了 5 位正在或曾有健身與飲食控制經驗的使用者，了解他們在實際情境中的行為與面臨的挑戰，以及他們如何因應現況。</p>
            </div>
        </SiteReveal>

        <SiteReveal>
            <div class="site-figures" style="--cols: 2">
                <div class="site-card site-figure site-figure--photo"><SiteZoomImage src="/images/reframe/interview-discuss.png" alt="discuss picture" /></div>
                <div class="site-card site-figure"><SiteZoomImage src="/images/reframe/interview-question.png" alt="question picture" /></div>
            </div>
        </SiteReveal>

        <div class="site-stack">
            <SiteReveal v-for="(item, index) in personas" :key="item.title">
                <SiteStoryCard v-bind="item" :reverse="index % 2 === 1" />
            </SiteReveal>
        </div>

        <SiteReveal class="site-row">
            <h3 class="site-subtitle">洞察</h3>
            <div class="site-prose">
                <p>經過使用者訪談後，我從受訪者身上得知雖然健身階段的不同有相異的情境，但仍能夠歸納出一些相似處：</p>
            </div>
        </SiteReveal>

        <SiteReveal class="site-figures">
            <article v-for="item in insights" :key="item.img" class="site-card insight">
                <img :src="item.img" :alt="item.alt" loading="lazy" width="327" height="169" />
                <div class="site-prose">
                    <p>{{ item.description }}</p>
                    <p class="site-accent"><strong>Insight：</strong>{{ item.insight }}</p>
                </div>
            </article>
        </SiteReveal>

        <SiteReveal class="site-row">
            <h3 class="site-subtitle">發想流程</h3>
            <div class="site-prose">
                <p>我將使用者達成目標的整體流程轉化為一張可視化旅程地圖——使用者旅程地圖，以釐清痛點並找出潛在的設計機會。再將這些機會點透過卡片分類法整理成若干集群，並使用影響成本矩陣收斂出最重要且技術門檻最低的核心功能。</p>
            </div>
        </SiteReveal>

        <SiteReveal>
            <div class="site-figures journey">
                <div class="site-card site-figure"><SiteZoomImage src="/images/reframe/journey-map1.jpg" alt="企劃書1" /></div>
                <div class="site-card site-figure"><SiteZoomImage src="/images/reframe/journey-map2.jpg" alt="企劃書2" /></div>
                <div class="site-card site-figure"><SiteZoomImage src="/images/reframe/journey-map3.jpg" alt="企劃書3" /></div>
                <div class="site-card site-figure"><SiteZoomImage src="/images/reframe/matrix.png" alt="影響成本矩陣" /></div>
            </div>
        </SiteReveal>

        <SiteReveal>
            <h3 class="site-subtitle"><span class="en">MVP</span> 核心功能</h3>
        </SiteReveal>

        <SiteReveal class="site-figures">
            <p v-for="text in features" :key="text" class="site-card feature">{{ text }}</p>
        </SiteReveal>
    </section>
</template>

<script setup>
    const personas = [
        {
            title: "初學者（剛接觸健身的新手）",
            description: "許多剛入門的使用者表示，他們雖然明白飲食紀錄的重要性，但當現有 App 操作複雜、資料庫不完整時，就會失去動力。即便有決心開始健身，他們仍感到「資訊太多、起點太高」，不知道該從哪裡著手。",
            quote: "「我知道該怎麼做，但太麻煩我就懶得記。如果能『拍一下就知道』，我一定每天都會記錄。」",
            quoteAuthor: "受訪者",
            note: "新手需要更低門檻、明確導向的起始路徑，讓「開始」不再令人焦慮。",
            imgSrc: "/images/reframe/interview1.png",
            imgAlt: "初學者示意圖",
        },
        {
            title: "有運動基礎者（持續訓練中）",
            description: "這類使用者通常已具備一定訓練經驗，對飲食與訓練的觀念也較完整。然而他們最大的困擾在於「維持」。繁瑣的手動輸入、缺乏即時回饋，讓他們在過程中失去動力。他們希望 App 能自動化記錄，並提供能量消耗與身體變化的多面向回饋，讓努力可視化。",
            quote: "「我會記錄，但很難堅持。外食資訊不透明、計算麻煩，就會漸漸放棄。」",
            quoteAuthor: "受訪者",
            note: "持續性的關鍵在於「便利」與「回饋」，使用者需要系統主動協助，而非被動輸入。",
            imgSrc: "/images/reframe/interview2.png",
            imgAlt: "有運動基礎者示意圖",
        },
        {
            title: "健身老手（進階與熱衷訓練者）",
            description: "對於進階使用者而言，訓練與飲食已成日常習慣，但他們追求的是「效率」與「優化」。他們希望系統能根據目標自動調整計畫，靈活因應時間、設備與體能狀況，甚至能客製化建議。太僵化或過於制式的規劃，反而降低使用意願。",
            quote: "「我想更精準追蹤數據，但每天算營養素太花時間。希望能有一個幫我省時又能掌控細節的工具。」",
            quoteAuthor: "受訪者",
            note: "彈性與客製化是提升進階使用者體驗的核心，系統需能自動化運算並智慧調整。",
            imgSrc: "/images/reframe/interview3.png",
            imgAlt: "健身老手示意圖",
        },
    ];

    const insights = [
        {
            img: "/images/reframe/schedule.png",
            alt: "使用者希望訓練能根據生活調整",
            description: "使用者不喜歡制式的、每天都一樣的訓練。他們希望訓練能根據自己的生活習慣和身體狀況進行調整，例如在沒時間時能有簡短的替代方案。",
            insight: "訓練計畫的設計必須有高度彈性，以適應使用者的不同需求和情境。",
        },
        {
            img: "/images/reframe/feedback.png",
            alt: "使用者需要即時、多維度的回饋",
            description: "使用者感到沒有回饋，就會懷疑自己是否在正確的道路上。他們不只關注體重，更希望看到身體圍度、訓練紀錄等數據的變化。",
            insight: "產品不應該只提供單一的數據，而應建立一個全面的回饋系統，讓使用者看到更完整的進展。",
        },
        {
            img: "/images/reframe/auto.png",
            alt: "使用者渴望自動化與懶人化的方案",
            description: "使用者不喜歡手動輸入或記錄，尤其是在飲食方面，他們希望能夠透過拍照等簡單方式，讓 App 自動幫他們精準計算熱量和營養素；在訓練上，也希望能自動規劃、不需自己動腦。",
            insight: "便利性是維持使用者持續性的關鍵。",
        },
        {
            img: "/images/reframe/beginner.png",
            alt: "新手使用者需要更多引導",
            description: "許多使用者不知道如何開始，資訊過多且分散，擔心走錯方向、白白浪費時間與金錢。",
            insight: "需要一個簡單明確的開始路徑，降低進入門檻。",
        },
    ];

    const features = [
        "提供「模板化的訓練菜單」，讓使用者能快速建立訓練計畫；並能「即時修改組數與重量」，讓訓練過程更直覺流暢。",
        "系統以「各式數據圖」與「體態日誌」呈現個人長期變化，幫助使用者從數據與視覺雙重角度感受成就，激勵持續行動。",
        "在飲食紀錄上，使用者可透過「拍照或條碼掃描」快速紀錄數據。以「今日飲食報告」與「每週營養師分析」提供飲食上的紀錄和建議，同時提供 AI 食材與食譜建議，讓飲食控制更輕鬆可持續。",
        "針對初學者，提供「引導式介面」，幫助快速理解與建立規律習慣，並搭配「影片輔助教學」，降低進入門檻並提升使用信心。",
    ];
</script>

<style scoped>
    .insight {
        display: grid;
        align-content: start;
        gap: 24px;
        padding: 40px;
    }
    .insight img {
        max-width: 100%; /* 原圖寬 327px，不放大才清楚 */
        height: auto;
        border-radius: 8px;
    }
    .insight strong {
        color: inherit;
    }
    .journey {
        --cols: 4;
    }
    .journey .site-figure {
        padding: 16px;
    }
    .feature {
        margin: 0;
        padding: 40px;
        font-family: var(--s-title);
        font-size: 21px;
        font-weight: var(--s-title-weight);
        line-height: 1.75;
        color: var(--s-ink);
        text-wrap: pretty;
    }
    @media (max-width: 1100px) {
        .journey {
            --cols: 2;
        }
    }
    @media (max-width: 768px) {
        .insight,
        .feature {
            padding: 28px 24px;
        }
        .feature {
            font-size: 19px;
        }
        .journey {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .journey .site-figure.site-figure {
            padding: 12px;
        }
    }
</style>
