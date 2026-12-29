<template>
    <div>
        <section class="intro sample-column" :class="`intro--${photo}`">
            <h1 class="intro__name sample-rise"><span class="en">Roger Jiang</span><span class="en intro__role">UX Designer</span></h1>
            <img v-if="photo === 'cutout'" class="intro__photo sample-rise" style="--i: 1" src="/images/portrait.png" alt="Roger Jiang portrait" />
            <img v-else class="intro__photo sample-rise" style="--i: 1" src="/images/about_me.jpg" alt="Roger Jiang portrait" />

            <!-- 每段寫在同一行，避免換行在標點前後產生空格；標題只在詞組之間換行 -->
            <p class="intro__lead sample-rise" style="--i: 2"><span>近期獨立開發 <NuxtLink class="en" :to="to('/sample/ming/laeta')">Laeta</NuxtLink>，</span><span><span>一款為手沖咖啡愛好者</span><span>設計的紀錄 <span class="en">App</span>。</span></span></p>
            <div class="intro__body sample-rise" style="--i: 3">
                <p>過去曾參與 <NuxtLink to="/reframe">Reframe</NuxtLink> 一站式健身飲食平台的設計專案，並完成 <NuxtLink to="/streetsnap">StreetSnap</NuxtLink> 街頭攝影概念 App、<NuxtLink to="/cafe_menu">蒔在</NuxtLink>咖啡廳菜單設計與 <NuxtLink to="/interior">Interior</NuxtLink> 網站切版練習。</p>
                <p>我喜歡從人與環境的互動中尋找設計的意義，設計出能真實地回應使用者生活的作品。<span class="nowrap">👉 <NuxtLink to="/about">關於我</NuxtLink></span></p>
                <SampleSocialLinks />
            </div>
        </section>

        <section id="Work" class="work">
            <h2 class="work__title sample-column"><span class="en">Work</span></h2>

            <SampleReveal>
                <SampleCaseCard title="Laeta" description="為手沖咖啡愛好者設計一款紀錄 App，在沖煮當下，用最小的摩擦力做到最精準的紀錄。" :link="to('/sample/ming/laeta')" layout="top">
                    <div class="phones is-object">
                        <img src="/images/laeta/final_overview.png" alt="" width="600" height="1212" />
                        <video ref="video" src="/_videos/laeta/stopwatch.mp4" poster="/images/laeta/stopwatch_pouring.png" loop muted playsinline preload="metadata" aria-label="Laeta 碼錶" />
                        <img src="/images/laeta/final_records.png" alt="" width="600" height="1212" />
                    </div>
                </SampleCaseCard>
            </SampleReveal>

            <SampleReveal>
                <SampleCaseCard title="Reframe" description="為重視健康與體態者設計一款一站式整合App，讓健身與飲食控制更直覺、更能持續下去。" link="/reframe" layout="right">
                    <img class="reframe is-object" src="/images/reframe/Reframe_mockup2_mobile.png" alt="" loading="lazy" />
                </SampleCaseCard>
            </SampleReveal>

            <SampleReveal>
                <SampleCaseCard title="StreetSnap" description="為街頭攝影設計一款概念App，讓街拍擁有前所未有的新體驗。" link="/streetsnap" layout="left">
                    <img class="photo is-photo" style="object-position: 15% 50%" src="/images/streetsnap/streetsnap_hero.png" alt="" loading="lazy" />
                    <img class="streetsnap-phone is-object" src="/images/streetsnap/streetsnap_mockup.png" alt="" loading="lazy" />
                </SampleCaseCard>
            </SampleReveal>

            <SampleReveal>
                <SampleCaseCard title="蒔在—咖啡廳菜單" description="為一間台南的新開幕咖啡廳設計一份屬於他們的菜單。" link="/cafe_menu" layout="right">
                    <img class="photo is-photo" style="object-position: 70% 50%" src="/images/cafe-menu.jpg" alt="" loading="lazy" />
                </SampleCaseCard>
            </SampleReveal>

            <SampleReveal>
                <SampleCaseCard title="Interior—切版練習" description="使用HTML, CSS3進行網站切版練習。" link="/interior" layout="left">
                    <img class="interior is-object" src="/images/interior.png" alt="" loading="lazy" />
                </SampleCaseCard>
            </SampleReveal>
        </section>
    </div>
</template>

<script setup>
    definePageMeta({ layout: "sample" });

    const { photo, to } = useSample();

    // 不用 autoplay 屬性：開啟「減少動態效果」時停在封面圖，離開畫面就暫停
    const video = ref(null);
    let observer;
    onMounted(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) video.value?.play().catch(() => {});
            else video.value?.pause();
        });
        observer.observe(video.value);
    });
    onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped>
    .intro {
        display: grid;
        grid-template-columns: 1fr auto;
        grid-template-areas: "name photo" "lead lead" "body body";
        align-items: end;
        column-gap: 24px;
        padding: 40px 0 72px;
    }
    .nowrap {
        white-space: nowrap;
    }
    .intro__name {
        grid-area: name;
        margin: 0 0 32px;
        font-size: 64px;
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
        margin-bottom: 32px;
        object-fit: cover;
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
    }

    /* 照片 A：圓底去背（沿用現有首頁的圖和左右翻轉） */
    .intro--cutout .intro__photo {
        width: 200px;
        aspect-ratio: 1800 / 1760; /* 裁掉去背圖上下的透明邊 */
        object-position: 50% 58%;
        scale: -1 1;
    }
    /* 照片 B：和案例卡片同樣圓角的直式小照片 */
    .intro--card .intro__photo {
        width: 184px;
        aspect-ratio: 4 / 5;
        object-position: 50% 30%;
        border-radius: var(--s-radius);
    }
    /* 照片 C：大張直式，和文字左右並排 */
    .intro--large {
        grid-template-columns: minmax(0, 1fr) 440px;
        grid-template-areas: "name photo" "lead photo" "body photo";
        grid-template-rows: 1fr auto auto;
        column-gap: 72px;
    }
    .intro--large .intro__photo {
        width: 100%;
        height: 600px;
        margin: 0;
        object-position: 50% 35%;
        border-radius: var(--s-radius);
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
        width: min(var(--s-column), 100%);
        margin-block: 0 8px;
        padding-top: 56px;
        border-top: 2px solid var(--s-line);
        font-size: 36px;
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
        mix-blend-mode: multiply; /* 影片四角是白底，讓它融進卡片 */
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
        .intro--large {
            grid-template-columns: minmax(0, 1fr) 38%;
            column-gap: 32px;
        }
        .intro--large .intro__name {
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
            padding: 32px 0 64px;
            column-gap: 8px;
        }
        .intro__name {
            margin-bottom: 28px;
            font-size: clamp(30px, 9.7vw, 56px);
        }
        .intro__photo {
            margin-bottom: 28px;
        }
        .intro__lead {
            font-size: 24px;
            margin-bottom: 20px;
        }
        .intro--cutout .intro__photo {
            width: 116px;
        }
        .intro--card .intro__photo {
            width: 112px;
        }
        .intro--large {
            grid-template-columns: 1fr;
            grid-template-areas: "name" "photo" "lead" "body";
            grid-template-rows: none;
        }
        .intro--large .intro__photo {
            height: auto;
            aspect-ratio: 1;
            margin-bottom: 28px;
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
            font-size: 28px;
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
            width: 440px;
            margin: 0 0 -48px 24px;
        }
    }
</style>
