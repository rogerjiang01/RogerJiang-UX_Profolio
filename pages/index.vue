<template>
    <div>
        <Hero />

        <section id="Work" class="works-section container">
            <h3 class="section-title">Work</h3>

            <div class="projects-grid">
                <ProjectCard title="Laeta" description="為手沖咖啡愛好者設計一款紀錄 App，在沖煮當下，用最小的摩擦力做到最精準的紀錄。" image="/images/laeta_cover.jpg" link="/laeta" />

                <ProjectCard title="Reframe" description="為重視健康與體態者設計一款一站式整合App，讓健身與飲食控制更直覺、更能持續下去。" image="/images/reframe-hero.png" variant="reverse" link="/reframe" />

                <ProjectCard title="StreetSnap" description="為街頭攝影設計一款概念App，讓街拍擁有前所未有的新體驗。" image="/images/StreetSnap_cover-final.png" link="/streetsnap" />

                <ProjectCard title="蒔在—咖啡廳菜單" description="為一間台南的新開幕咖啡廳設計一份屬於他們的菜單。" image="/images/cafe-menu.jpg" variant="reverse" link="/cafe_menu" />

                <ProjectCard title="Interior—切版練習" description="使用HTML, CSS3進行網站切版練習。" image="/images/interior.png" link="/interior" />
            </div>
        </section>
    </div>
</template>

<script setup>
    import Hero from "~/components/Hero.vue";
    import ProjectCard from "~/components/projectCard.vue";

    usePageMeta({ description: "Roger Jiang 的設計作品集：從定義問題、在限制下做取捨，到把設計親手做成可用的產品。", image: "/og/home.jpg", path: "/" });
</script>

<style scoped>
    .projects-grid {
        display: flex;
        flex-direction: column;
        gap: 100px;
        margin: 64px 0 128px 0;
    }
</style>
