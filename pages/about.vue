<template>
    <section class="site-column about">
        <img class="about__photo site-rise" src="/images/about_me.jpg" alt="Portrait" width="1267" height="1900" />
        <div class="site-prose">
            <h1 class="about__title site-rise" style="--i: 1">Hi，我是<span class="en">Roger</span> 👋</h1>
            <p class="site-rise" style="--i: 2">我由工程背景轉向使用者體驗設計，熱衷以觀察與實驗找出人與科技互動的更自然方式。對我來說，設計不是只讓介面好看，而是讓人與系統的對話更順暢、有意義。</p>
            <p class="site-rise" style="--i: 3">這份作品集涵蓋個人產品、工作專案、團隊專案與個人練習：獨立開發並已上線的 <span class="site-accent">Laeta</span> 讓手沖紀錄跟上沖煮當下的節奏；<span class="site-accent">iTrader</span> 為元大期貨的電腦版交易軟體重新設計下單動線；與團隊完成的 <span class="site-accent">Reframe</span> 展現完整 UX 流程；個人 side project <span class="site-accent">Streetsnap</span> 探索互動式街拍；<span class="site-accent">Interior</span> 強化前端切版能力；為新開咖啡廳設計的<span class="site-accent">蒔在菜單</span>則落實於實體情境。</p>
            <p class="site-rise" style="--i: 4">我持續在設計與技術之間求平衡，期望以人為本的思維，創造直覺、愉悅且有共鳴的使用體驗。</p>
            <p class="site-rise" style="--i: 5"><a class="about__resume" href="https://drive.google.com/file/d/1E1TdoBPHa3c8a9A6oO0zhOApk65tictK/view?usp=sharing" target="_blank" rel="noopener noreferrer" @click="trackResumeClick">Roger's resume</a></p>
        </div>
    </section>
</template>

<script setup>
    usePageMeta({ title: "關於我", description: "Hi，我是 Roger。我由工程背景轉向使用者體驗設計，熱衷以觀察與實驗，找出人與科技互動更自然的方式。", image: "/og/about.jpg", path: "/about" });

    const trackResumeClick = () => {
        useTrackEvent("select_content", {
            content_type: "resume_link",
            content_id: "roger_resume",
            item_id: "roger_resume",
        });
    };
</script>

<style scoped>
    .about {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 440px;
        align-items: center;
        gap: 80px;
        padding-block: 48px 120px;
    }
    .about__photo {
        order: 1; /* 電腦版：文字在左、照片在右 */
        width: 100%;
        height: auto;
        border-radius: var(--s-radius);
    }
    .about__title {
        margin: 0 0 8px;
        font-family: var(--s-title);
        font-size: 44px;
        font-weight: var(--s-title-weight);
        line-height: 1.35;
        color: var(--s-ink);
    }
    .about .about__resume {
        display: inline-block;
        margin-top: 8px;
        padding: 10px 24px;
        border: 1px solid currentColor;
        border-radius: 999px;
        font-size: 16px;
        line-height: 1.6;
        transition:
            background-color 0.15s,
            color 0.15s;
    }
    .about .about__resume:hover {
        background: var(--s-accent);
        color: #fff;
        text-decoration: none;
    }
    @media (max-width: 1100px) {
        .about {
            grid-template-columns: 3fr 2fr;
            gap: 40px;
        }
    }
    @media (max-width: 768px) {
        .about {
            grid-template-columns: minmax(0, 1fr);
            gap: 32px;
            padding-block: 24px 72px;
        }
        .about__photo {
            order: 0;
            width: calc(100% + 16px);
            max-width: none;
            margin-inline: -8px;
            aspect-ratio: 4 / 5;
            object-fit: cover;
            object-position: 50% 20%;
        }
        .about__title {
            font-size: 32px;
        }
    }
</style>
