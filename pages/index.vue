<template>
    <div>
        <Hero />

        <section id="Work" class="works-section container">
            <h3 class="section-title">Work</h3>

            <div class="projects-grid">
                <ProjectCard title="Reframe" description="為重視健康與體態者設計一款一站式整合App，讓健身與飲食控制更直覺、更能持續下去。" image="/images/reframe-hero.webp" link="/reframe" />

                <ProjectCard title="蒔在—咖啡廳菜單" description="為一間台南的新開幕咖啡廳設計一份屬於他們的菜單。" image="/images/cafe-menu.webp" variant="reverse" link="/cafe_menu" />

                <ProjectCard title="Interior—切版練習" description="使用HTML, CSS3進行網站切版練習。" image="/images/interior.webp" link="/interior" />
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
