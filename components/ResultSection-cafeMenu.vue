<template>
    <section id="Result-section" class="site-section site-column" aria-labelledby="result-title">
        <SiteReveal>
            <h2 id="result-title" class="site-title"><span class="en">The Result</span></h2>
        </SiteReveal>

        <SiteReveal>
            <img class="site-photo" src="/images/cafe-menu/result_hero.jpg" alt="result solution" loading="lazy" width="2400" height="1200" />
        </SiteReveal>

        <SiteReveal class="site-row">
            <div class="site-prose site-row__end">
                <p>最終成品成功延續了咖啡廳的溫度與品牌感，同時保有清晰的資訊呈現、易讀性與日常使用者的便利性。成品在木製底板的襯托下更具質感，讓菜單不只是工具，也是空間氛圍的一部分。</p>
            </div>
        </SiteReveal>

        <div class="photos">
            <SiteReveal class="photos__wide"><img class="site-photo" src="/images/cafe-menu/hero-cafe.jpg" alt="成品照片1" loading="lazy" width="2880" height="1800" /></SiteReveal>
            <SiteReveal><img class="site-photo" src="/images/cafe-menu/final-mockup1.jpg" alt="成品照片2" loading="lazy" width="1800" height="1200" /></SiteReveal>
            <SiteReveal><img class="site-photo" src="/images/cafe-menu/final-mockup2.jpg" alt="成品照片3" loading="lazy" width="1800" height="1200" /></SiteReveal>
        </div>

        <a class="site-top" href="#top"><img src="/images/reframe/back-to-top.svg" alt="back-to-top" /></a>
    </section>
</template>

<style scoped>
    .photos {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 24px;
    }
    .photos__wide {
        grid-column: 1 / -1;
    }
    @media (max-width: 768px) {
        .photos {
            gap: 20px;
            margin-inline: -8px;
        }
        /* 外層已經往外推 8px */
        .photos .site-photo {
            width: 100%;
            margin-inline: 0;
        }
    }
    @media (max-width: 576px) {
        .photos {
            grid-template-columns: minmax(0, 1fr);
        }
    }
</style>
