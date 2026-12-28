<template>
    <div>
        <Hero />

        <section id="Work" class="works-section container">
            <h3 class="section-title">Work</h3>

            <div class="projects-grid">
                <ProjectCard title="Laeta" description="我為業餘手沖玩家做的沖煮紀錄 App。我從使用者的行為裡，發現產品原本的定位錯了，並把它修正過來。" image="/images/laeta/laeta-cover.svg" variant="reverse" link="/laeta" />

                <ProjectCard title="iTrader" description="交易軟體的一般下單匣：欄位順序與下單邏輯相反。我在無法更動元件與交易邏輯的限制下，用版面與順序重新設計。" image="/images/itrader/itrader-cover.svg" link="/itrader" />

                <ProjectCard title="交易平台" description="桌機版交易平台的視窗與分頁：哪些內容該放在同一個視窗裡，應該由誰來決定。" image="/images/trading-platform/trading-platform-cover.svg" variant="reverse" link="/trading-platform" />

                <ProjectCard title="Reframe" description="為重視健康與體態者設計一款一站式整合App，讓健身與飲食控制更直覺、更能持續下去。" image="/images/reframe-hero.png" link="/reframe" />

                <ProjectCard title="StreetSnap" description="為街頭攝影設計一款概念App，讓街拍擁有前所未有的新體驗。" image="/images/StreetSnap_cover-final.png" variant="reverse" link="/streetsnap" />

                <ProjectCard title="蒔在—咖啡廳菜單" description="為一間台南的新開幕咖啡廳設計一份屬於他們的菜單。" image="/images/cafe-menu.jpg" link="/cafe_menu" />

                <ProjectCard title="Interior—切版練習" description="使用HTML, CSS3進行網站切版練習。" image="/images/interior.png" variant="reverse" link="/interior" />
            </div>
        </section>
    </div>
</template>

<script setup>
    import Hero from "~/components/Hero.vue";
    import ProjectCard from "~/components/projectCard.vue";
</script>

<style scoped>
    .projects-grid {
        display: flex;
        flex-direction: column;
        gap: 100px;
        margin: 64px 0 128px 0;
    }
</style>
