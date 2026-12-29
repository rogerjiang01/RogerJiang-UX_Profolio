<template>
    <div>
        <section class="intro sample-column" @mouseover="follow" @focusin="follow" @mouseleave="hovered = null" @focusout="hovered = null">
            <h1 class="intro__name sample-rise"><span class="en">Roger Jiang</span><span class="en intro__role">UX Designer</span></h1>
            <SamplePortraitPeek v-if="photo === 'peek'" class="intro__photo" />
            <SamplePortraitWindows v-else-if="photo === 'windows'" class="intro__photo" />
            <SamplePortraitLens v-else :active="active" @update:active="pinned = $event" class="intro__photo" />

            <!-- 每段寫在同一行，避免換行在標點前後產生空格；標題只在詞組之間換行 -->
            <p class="intro__lead sample-rise" style="--i: 2"><span>近期獨立開發 <NuxtLink class="en" data-photo="laeta" :to="to('/sample/ming/laeta')">Laeta</NuxtLink>，</span><span><span>一款為手沖咖啡愛好者</span><span>設計的紀錄 <span class="en">App</span>。</span></span></p>
            <div class="intro__body sample-rise" style="--i: 3">
                <p>過去曾參與 <NuxtLink data-photo="reframe" to="/reframe">Reframe</NuxtLink> 一站式健身飲食平台的設計專案，並完成 <NuxtLink data-photo="streetsnap" to="/streetsnap">StreetSnap</NuxtLink> 街頭攝影概念 App、<NuxtLink data-photo="cafe" to="/cafe_menu">蒔在</NuxtLink>咖啡廳菜單設計與 <NuxtLink data-photo="interior" to="/interior">Interior</NuxtLink> 網站切版練習。</p>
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

    // 「跟著文字換」：滑過或用鍵盤移到自介裡的作品名，照片換成那件作品
    const hovered = ref(null);
    const pinned = ref("me"); // 點縮圖選的，滑開後會回到這張
    const active = computed(() => hovered.value ?? pinned.value);
    const follow = (e) => {
        hovered.value = e.target.closest("[data-photo]")?.dataset.photo ?? null;
    };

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
        grid-template-columns: minmax(0, 1fr) 480px;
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
            grid-template-areas: "name" "photo" "lead" "body";
            grid-template-rows: none;
            padding: 24px 0 64px;
        }
        .intro__name {
            margin-bottom: 24px;
            font-size: clamp(36px, 14vw, 64px);
        }
        .intro__photo {
            margin-bottom: 32px;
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
