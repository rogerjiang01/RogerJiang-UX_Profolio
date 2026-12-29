<template>
    <section id="Research-section" class="site-section site-column" aria-labelledby="research-title">
        <SiteReveal class="site-row">
            <h2 id="research-title" class="site-title"><span>研究過程</span> <span class="en">Research Process</span></h2>
            <div class="site-prose">
                <p>為了了解街拍攝影者真正卡住的點，我透過行為地圖與訪談找出痛點，並整理洞察後建立使用者旅程地圖，進一步找出 Streetsnap 的設計機會與價值主張。</p>
            </div>
        </SiteReveal>

        <SiteReveal class="site-row">
            <h3 class="site-subtitle">行為地圖</h3>
            <div class="site-prose">
                <p>透過行為地圖，我把「街拍」拆成五個階段：「靈感探索 → 拍攝前準備 → 現場拍攝 → 回家整理 → 回顧作品」，並發現每個階段都卡在不一樣卻彼此相關的問題點：</p>
                <ol>
                    <li><strong>不知道該去哪裡街拍</strong>：地圖上都是觀光景點，但他們想拍的是有特色的城市鄉村、節慶活動或是特定氛圍的場景，卻找不到相關資訊。</li>
                    <li><strong>拍攝當下毫無靈感</strong>：在拍攝現場時，經常沒有拍攝主題或構圖靈感，沒有方向的進行拍攝導致拍了很多照片卻沒有滿意的作品。</li>
                    <li><strong>不知道如何應付天氣</strong>：街拍與當下的光影息息相關，然而陰天會讓攝影師卻步，不願意在天氣不佳時出門拍照。</li>
                    <li><strong>不知道當地對攝影的接納程度</strong>：當攝影師來到一個新地點時，經常不確定當地居民是否接受街拍行為，導致拍攝時感到不自在。</li>
                </ol>
                <p>「基於初步的行為地圖觀察，我的原始假設是：<strong>只要解決了『地點、天氣、人際界線』這些外部摩擦力，攝影師就能順利產出好作品</strong>。」</p>
            </div>
        </SiteReveal>

        <SiteReveal class="site-row">
            <h3 class="site-subtitle">訪談與人物誌</h3>
            <div class="site-prose">
                <p>透過行為地圖拆解街拍攝影師的日常後，我帶著訪談大綱深入與不同攝影背景的攝影師對話，並且利用親和圖進行歸納，原本零散的抱怨收斂為三個核心痛點：</p>
                <ul>
                    <li><strong>拍攝規劃的阻礙：</strong>問題不在於沒有靈感，而在於無法將抽象的概念轉化為具體的執行計畫。他們缺乏的是將靈感「落地」的引導，導致拍攝地點與手法千篇一律。</li>
                    <li><strong>沒有整理的散落靈感：</strong>靈感與參考圖散落在不同的社群平台，缺乏系統化的整理邏輯。這導致使用者擁有的只是一堆「好看的碎片」，而非可供調用的「風格資料庫」，創作養分無法累積。</li>
                    <li><strong>缺乏成就感的累積：</strong>由於整理照片的過程繁瑣（分類、挑選、修圖），加上缺乏有效的展示與回饋機制，導致「拍攝」這個行為沒有形成正向的回饋循環。未經整理的作品躺在硬碟裡，沒有成為成就感來源。</li>
                </ul>
            </div>
        </SiteReveal>

        <SiteReveal>
            <div class="site-figures" style="--cols: 2">
                <div class="site-card site-figure"><SiteZoomImage src="/images/streetsnap/affinity-mapping1.png" alt="affinity map" /></div>
                <div class="site-card site-figure"><SiteZoomImage src="/images/streetsnap/affinity-mapping2.png" alt="affinity map 2" /></div>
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
                <p>當我帶著「解決地點與天氣問題」的假設進入訪談後，我卻發現一個有趣的現象：即使在天氣完美、地點明確的情況下，許多受訪者依然拍不出滿意的作品，甚至根本不想出門。外部阻力（如天氣、地圖）只是表層的藉口；<strong>真正的阻力來自內部的『創作低潮』與『回饋斷層』。</strong></p>
            </div>
        </SiteReveal>

        <SiteReveal class="site-statement">
            <p>「我原本想做一個『街頭攝影攻略指南』，但使用者真正需要的是一個<span class="site-accent">『策展人與引導者』</span>。街拍的痛點不是『路徑』的指引，而是『正向回饋』的提升。這驅使我重新定義了設計目標：<span class="site-accent"><span>如何透過系統化的整理與回饋，</span><span>修復這個斷裂的創作迴路？<span class="quote-end">」</span></span></span></p>
        </SiteReveal>

        <SiteReveal class="site-row">
            <h3 class="site-subtitle">發想流程</h3>
            <div class="site-prose">
                <p>將洞察帶入使用者旅程地圖 (User Journey Map) 後，我標記出了使用者情緒最低落的三個階段：『拍攝前的迷惘』、『拍攝後的整理惰性』以及『長期缺乏回饋的孤獨感』。基於這些機會點，我發想並收斂出 5 個 MVP 核心功能，旨在打造一個完整的創作回饋循環。</p>
            </div>
        </SiteReveal>

        <SiteReveal>
            <div class="site-figures" style="--cols: 2">
                <div class="site-card site-figure"><SiteZoomImage src="/images/streetsnap/journey-map1.png" alt="企劃書1" /></div>
                <div class="site-card site-figure"><SiteZoomImage src="/images/streetsnap/journey-map2.png" alt="企劃書2" /></div>
            </div>
        </SiteReveal>

        <SiteReveal>
            <h3 class="site-subtitle"><span class="en">MVP</span> 核心功能</h3>
        </SiteReveal>

        <div class="site-figures">
            <SiteReveal v-for="item in features" :key="item.title" class="site-card feature">
                <img :src="item.img" :alt="item.alt" loading="lazy" />
                <div class="site-prose">
                    <p class="feature__eyebrow">{{ item.eyebrow }}</p>
                    <h4 class="site-subtitle">{{ item.title }}</h4>
                    <p v-for="text in item.description" :key="text">{{ text }}</p>
                </div>
            </SiteReveal>
        </div>
    </section>
</template>

<script setup>
    const personas = [
        {
            title: "失去目標的初階街拍者",
            description: "剛接觸到街拍，身邊沒有拍照的朋友，想找新的街拍地點但網路資訊零碎且重複。希望能拍到不同風格作品。",
            quote: "「我不知道接下來還可以去哪裡拍照，網路上的資料好少又好不準確。」",
            noteLabel: "User Story",
            note: "身為初階接拍攝影師，我需要更容易的找到合適的街拍地點，這樣我就能讓攝影作品更加豐富",
            imgSrc: "/images/streetsnap/persona.png",
            imgAlt: "林雯",
        },
        {
            title: "創作低潮的專業攝影師",
            description: "攝影是熱情的出口，但近期感到停滯，回顧這陣子的照片覺得自己正在走下坡，找不到攝影靈感與方向。",
            quote: "「有很多時候我完全不想碰相機。…動機不是永續資源，會枯竭。」",
            noteLabel: "User Story",
            note: "身為一名渴望突破的街拍攝影師，我希望嘗試回顧過去的照片，從中找到屬於自己的新風格，這樣我就能持續創作並享受攝影的樂趣。",
            imgSrc: "/images/streetsnap/persona2.png",
            imgAlt: "林雯",
        },
    ];

    const features = [
        { img: "/images/streetsnap/mvp-inspiration.png", alt: "mvp-1", eyebrow: "Feature 01", title: "靈感任務圖卡", description: ["結合遊戲化機制，系統隨機指派如「夕陽剪影」、「尋找紅色的物體」等具體任務。", "透過「限制」來激發創意，讓使用者不再漫無目的，而是帶著「破關」的心態上街。"] },
        { img: "/images/streetsnap/mvp-map.png", alt: "mvp-2", eyebrow: "Feature 02", title: "街拍地圖", description: ["這不僅是導航，而是「靈感地圖」。地圖上可顯示篩選後的照片及其位置，並結合任務圖卡。", "解決「去哪拍」的焦慮，同時提供當地的拍攝範例作為參考。"] },
        { img: "/images/streetsnap/mvp-filter.png", alt: "mvp-3", eyebrow: "Feature 03", title: "作品瀏覽", description: ["建立基於「攝影要素」的篩選機制，並具備自動推播與推薦功能。", "讓使用者能針對特定風格、技巧、構圖，進行針對性的觀摩學習。"] },
        { img: "/images/streetsnap/mvp-portfolio.png", alt: "mvp-4", eyebrow: "Feature 04", title: "個人攝影集", description: ["提供自由的分類與排版功能，讓作品如個人攝影集呈現。", "讓 App 不只是工具，而是攝影師的「數位策展廳」，滿足自我實現的需求。"] },
    ];
</script>

<style scoped>
    .quote-end {
        color: var(--s-ink);
    }
    .feature {
        display: grid;
        align-content: start;
        gap: 36px;
        padding: 48px;
    }
    .feature img {
        justify-self: center;
        width: min(340px, 100%);
        aspect-ratio: 1;
        object-fit: contain;
        mix-blend-mode: multiply; /* 部分圖片是白底，讓它融進卡片 */
    }
    .feature .site-prose {
        gap: 12px;
    }
    .feature .feature__eyebrow {
        font-size: 14px;
        line-height: 1.4;
    }
    @media (max-width: 768px) {
        .feature {
            gap: 28px;
            padding: 32px 24px;
        }
    }
</style>
