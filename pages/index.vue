<template>
    <div>
        <section class="intro site-column">
            <h1 class="intro__name site-rise"><span class="en">Roger Jiang</span><span class="en intro__role">UX Designer</span></h1>
            <img class="intro__photo site-rise" style="--i: 1" src="/images/portrait.png" alt="Roger Jiang portrait" width="1800" height="2400" />

            <!-- 每段寫在同一行，避免換行在標點前後產生空格；標題只在詞組之間換行 -->
            <p class="intro__lead site-rise" style="--i: 2"><span>近期獨立開發 <NuxtLink class="en" to="/laeta" @click="track('case_link', 'laeta')">Laeta</NuxtLink>，</span><span><span>一款為手沖咖啡愛好者</span><span>設計的紀錄 <span class="en">App</span>。</span></span></p>
            <div class="intro__body site-rise" style="--i: 3">
                <p>過去曾參與 <NuxtLink to="/reframe" @click="track('case_link', 'reframe')">Reframe</NuxtLink> 一站式健身飲食平台的設計專案，並完成 <NuxtLink to="/streetsnap" @click="track('case_link', 'streetsnap')">StreetSnap</NuxtLink> 街頭攝影概念 App、<NuxtLink to="/cafe_menu" @click="track('case_link', 'cafe_menu')">蒔在</NuxtLink>咖啡廳菜單設計與 <NuxtLink to="https://rogerjiang01.github.io/interior/index-all.html" target="_blank" @click="track('case_link', 'interior')">Interior</NuxtLink> 網站切版練習。</p>
                <p>我喜歡從人與環境的互動中尋找設計的意義，設計出能真實地回應使用者生活的作品。<span class="nowrap"><NuxtLink to="/about" @click="track('about_link', 'about_page')">關於我 →</NuxtLink></span></p>
                <SiteSocialLinks />
            </div>
        </section>

        <section id="Work" class="work">
            <h2 class="work__title site-column"><span class="en">Work</span></h2>

            <SiteReveal>
                <SiteCaseCard title="Laeta" description="為手沖咖啡愛好者設計一款紀錄 App，在沖煮當下，用最小的摩擦力做到最精準的紀錄。" facts="獨立開發，已上線" link="/laeta" tint="#eff3ec" layout="top">
                    <div class="phones is-object">
                        <img src="/images/laeta/final_overview.png" alt="" width="600" height="1212" />
                        <SiteLoopVideo src="/_videos/laeta/stopwatch.mp4" poster="/images/laeta/stopwatch_pouring.png" label="Laeta 碼錶" decorative />
                        <img src="/images/laeta/final_records.png" alt="" width="600" height="1212" />
                    </div>
                </SiteCaseCard>
            </SiteReveal>

            <SiteReveal>
                <SiteCaseCard title="iTrader" description="為元大期貨的電腦版交易軟體重新設計下單匣，讓畫面的順序，就是使用者下單交易的順序。" facts="UX/UI 設計師，負責問題定義、設計提案與規格交付；設計已核准並移交開發，尚未上線" link="/itrader" tint="#eceef7" layout="left">
                    <img class="photo is-photo" style="object-position: 53% 30%" src="/images/itrader/itrader_card.jpg" alt="" loading="lazy" />
                </SiteCaseCard>
            </SiteReveal>

            <SiteReveal>
                <SiteCaseCard title="Reframe" description="為重視健康與體態者設計一款一站式整合App，讓健身與飲食控制更直覺、更能持續下去。" facts="四人團隊的領導者，負責 App 介面設計、企劃書與訪談大綱" link="/reframe" tint="#ecf1f3" layout="right">
                    <img class="reframe is-object" src="/images/reframe/Reframe_mockup2_mobile.png" alt="" loading="lazy" />
                </SiteCaseCard>
            </SiteReveal>

            <SiteReveal>
                <SiteCaseCard title="StreetSnap" description="為街頭攝影設計一款概念App，讓街拍擁有前所未有的新體驗。" facts="獨立完成的概念設計，做到可互動的原型" link="/streetsnap" tint="#f6eeec" layout="left">
                    <img class="photo is-photo" style="object-position: 15% 50%" src="/images/streetsnap/streetsnap_hero.png" alt="" loading="lazy" />
                    <img class="streetsnap-phone is-object" src="/images/streetsnap/streetsnap_mockup.png" alt="" loading="lazy" />
                </SiteCaseCard>
            </SiteReveal>

            <SiteReveal>
                <SiteCaseCard title="蒔在—咖啡廳菜單" description="為一間台南的新開幕咖啡廳設計一份屬於他們的菜單。" facts="獨立設計，與店主一起挑選紙材、列印，目前仍在店內使用" link="/cafe_menu" tint="#f6f0e6" layout="right">
                    <img class="photo is-photo" style="object-position: 70% 50%" src="/images/cafe-menu.jpg" alt="" loading="lazy" />
                </SiteCaseCard>
            </SiteReveal>

            <SiteReveal>
                <SiteCaseCard title="Interior—切版練習" description="使用HTML, CSS3進行網站切版練習。" facts="依照現成的設計稿切版" link="https://rogerjiang01.github.io/interior/index-all.html" tint="#f2f0ec" layout="left">
                    <img class="interior is-object" src="/images/interior.png" alt="" loading="lazy" />
                </SiteCaseCard>
            </SiteReveal>
        </section>
    </div>
</template>

<script setup>
    const track = (type, id) => useTrackEvent("select_content", { content_type: type, content_id: id, item_id: id });

    usePageMeta({ description: "Roger Jiang 的設計作品集：從定義問題、在限制下做取捨，到把設計親手做成可用的產品。", image: "/og/home.jpg", path: "/" });
</script>

<style scoped>
    .intro {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 360px;
        grid-template-areas: "name photo" "lead photo" "body photo";
        grid-template-rows: 1fr auto 1fr;
        column-gap: 64px;
        align-items: end;
        padding: 40px 0 72px;
    }
    .nowrap {
        white-space: nowrap;
    }
    .intro__name {
        grid-area: name;
        margin: 0 0 32px;
        font-size: 80px;
        line-height: 1.08;
        color: var(--s-ink);
        white-space: nowrap;
    }
    .intro__name .en {
        display: block;
        line-height: 1.08;
    }
    .intro__role {
        color: var(--s-accent);
    }
    .intro__photo {
        grid-area: photo;
        align-self: center;
        width: 100%;
        height: auto;
        aspect-ratio: 1800 / 1760; /* 裁掉去背圖上下的透明邊 */
        object-fit: cover;
        object-position: 50% 58%;
        scale: -1 1; /* 沿用現有首頁的左右翻轉 */
    }
    .intro__lead {
        grid-area: lead;
        margin: 0 0 24px;
        font-family: var(--s-title);
        font-size: 30px;
        font-weight: var(--s-title-weight);
        line-height: 1.5;
        color: var(--s-ink);
    }
    .intro__lead span:not(.en) {
        display: inline-block;
    }
    .intro__body {
        grid-area: body;
        align-self: start;
    }

    .intro__body p {
        margin: 0 0 16px;
        font-family: var(--s-body);
        font-size: 17px;
        line-height: 1.8;
        color: var(--s-muted);
    }
    .intro a:not([aria-label]) {
        color: var(--s-accent);
        text-decoration: none;
        text-underline-offset: 0.25em;
    }
    .intro a:not([aria-label]):hover {
        text-decoration: underline;
        text-decoration-thickness: 1px;
    }

    .work {
        display: flex;
        flex-direction: column;
        gap: 32px;
        width: min(var(--s-wide), 100% - 80px);
        margin: 0 auto 120px;
        scroll-margin-top: 80px;
    }
    .work__title {
        width: 100%;
        margin-block: 0 8px;
        padding-top: 56px;
        border-top: 2px solid var(--s-line);
        font-size: 56px;
        line-height: 1.2;
        color: var(--s-ink);
    }

    /* 各卡片的圖 */
    .phones {
        display: flex;
        justify-content: center;
        gap: 40px;
        height: 500px;
        padding-top: 8px;
    }
    .phones > * {
        width: 280px;
        height: auto;
        flex: none;
        align-self: flex-start;
    }
    .phones > img {
        margin-top: 72px;
    }
    .photo {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    .reframe {
        position: absolute;
        left: 50%;
        bottom: -8px; /* 滑過上移 8px 時底部不露縫 */
        width: 450px;
        margin-left: -225px;
    }
    .streetsnap-phone {
        position: absolute;
        left: 56px;
        top: 88px;
        width: 260px;
    }
    .interior {
        position: absolute;
        left: 24px;
        top: 96px;
        width: 820px;
        max-width: none;
        border: 1px solid var(--s-line);
        border-radius: 12px;
    }

    @media (max-width: 1100px) {
        .intro {
            grid-template-columns: minmax(0, 1fr) 40%;
            column-gap: 32px;
        }
        .intro__name {
            font-size: 52px;
        }
        .phones {
            gap: 24px;
        }
        .reframe {
            width: 340px;
            margin-left: -170px;
        }
        .streetsnap-phone {
            left: 32px;
            width: 210px;
        }
    }
    @media (max-width: 768px) {
        .intro {
            grid-template-columns: minmax(0, 1fr);
            grid-template-areas: "name" "lead" "body" "photo";
            grid-template-rows: none;
            padding: 24px 0 64px;
        }
        .intro__name {
            margin-bottom: 24px;
            font-size: clamp(36px, 14vw, 64px);
        }
        .intro__photo {
            justify-self: center;
            width: min(320px, 100%);
            margin-top: 32px;
        }
        .intro__lead {
            font-size: 24px;
            margin-bottom: 20px;
        }
        .intro__body p {
            font-size: 16px;
        }
        .work {
            width: calc(100% - 32px);
            gap: 20px;
            margin-bottom: 72px;
        }
        .work__title {
            width: calc(100% - 16px);
            padding-top: 48px;
            font-size: 42px;
        }
        .phones {
            gap: 16px;
            height: 400px;
        }
        .phones > * {
            width: 224px;
        }
        .phones > img {
            margin-top: 48px;
        }
        .photo {
            position: static;
            height: 340px;
        }
        .reframe {
            position: static;
            display: block;
            width: 300px;
            margin: 0 auto -8px;
        }
        .streetsnap-phone {
            left: 24px;
            top: 48px;
            width: 168px;
        }
        .interior {
            position: static;
            display: block;
            width: 100%;
            height: auto;
            min-height: 425px;
            margin-bottom: min(-85px, -13.5%); /* 裁掉底部兩成：原圖左下角自帶大圓弧，和卡片圓角不合 */
            object-fit: cover;
            object-position: left; /* 保留左側的標題 */
            border: 0;
            border-radius: 0;
        }
    }
</style>
