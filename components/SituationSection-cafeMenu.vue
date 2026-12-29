<template>
    <section id="Situation-section" class="site-section site-column" aria-labelledby="situation-title">
        <SiteReveal class="site-row">
            <h2 id="situation-title" class="site-title"><span class="en">THE SITUATION</span> <span class="en">&amp; TASK</span></h2>
            <div class="site-prose">
                <h3 class="site-lead"><span>蒔在咖啡是一間即將於2024年4月</span><span>開始試營運的咖啡廳，</span><span>店主邀請我為他的店設計菜單。</span></h3>
            </div>
        </SiteReveal>

        <SiteReveal>
            <img class="site-photo" src="/images/cafe-menu/situation-image.jpg" alt="蒔在咖啡店面照片" loading="lazy" width="2400" height="1600" />
        </SiteReveal>

        <SiteReveal class="site-row">
            <div class="site-prose site-row__end">
                <p>這是一間以<span class="site-accent">「溫暖的感受、扎實的記憶性、豐富的風味」</span>為理念而誕生的精品咖啡小店，位於台南小巷的一隅。店內氛圍柔和且放鬆，讓每位來訪的客人都能在日常中找到一段恰到好處的寧靜。</p>
                <p>主要提供店主拿手的<span class="site-accent">「精品手沖咖啡」</span>與女主人用心的<span class="site-accent">「創意風味甜點」</span>，每一杯與每一道甜點都希望成為客人腦海中「喝過、吃過就忘不了」的記憶。</p>
            </div>
        </SiteReveal>

        <SiteReveal class="shop">
            <img src="/images/cafe-menu/situation-gallery-1.jpg" alt="蒔在咖啡店內的窗邊座位，桌上放著菜單" loading="lazy" width="1400" height="2100" />
            <img src="/images/cafe-menu/situation-gallery-2.jpg" alt="玻璃壺裝的花茶" loading="lazy" width="1400" height="2100" />
            <img src="/images/cafe-menu/situation-gallery-3.jpg" alt="提拉米蘇" loading="lazy" width="1267" height="1900" />
        </SiteReveal>

        <SiteReveal class="site-statement">
            <p><span><span>這裡不是一間</span><span>只追求風格的咖啡館，</span></span><span>而是希望讓人帶著好奇來、</span><span>帶著溫度走的空間。</span><span class="site-accent"><span>每一次停留、每一次啜飲，</span><span>都能成為生活裡一段微小而扎實的美好。</span></span></p>
        </SiteReveal>
    </section>
</template>

<style scoped>
    /* 店內照片：電腦版三張並排，手機版第一張整排、後兩張並排 */
    .shop {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 24px;
    }
    .shop img {
        display: block;
        width: 100%;
        height: auto;
        border-radius: var(--s-radius);
    }
    @media (max-width: 768px) {
        .shop {
            gap: 16px;
            margin-inline: -8px;
        }
    }
    @media (max-width: 576px) {
        .shop {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
        }
        .shop img:first-child {
            grid-column: 1 / -1;
            aspect-ratio: 4 / 5;
            object-fit: cover;
            object-position: 50% 60%;
        }
    }
</style>
