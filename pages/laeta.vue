<template>
    <div>
        <SiteCaseHero subtitle="讓手沖紀錄跟上沖煮當下的節奏" photo="/images/laeta/laeta_hero_desktop.jpg" photo-mobile="/images/laeta/laeta_hero_mobile.jpg" phone="/images/laeta/laeta_frame.png" phone-video="/_videos/laeta/opening.mp4" phone-poster="/images/laeta/laeta_opening.jpg" phone-alt="Laeta 的開場畫面與沖煮碼錶">
            <!-- Logo 本身就是「Laeta」字樣；原檔是米白色，這裡用同一個檔案當遮罩換成深色 -->
            <template #title><span class="logo" role="img" aria-label="Laeta"></span></template>
        </SiteCaseHero>

        <ProblemSection />
        <ResearchSection />
        <EventsSection />
        <DesignSection />
        <FinalSection />
        <ProcessSection />
        <ReflectionSection />
    </div>
</template>

<script setup>
    import ProblemSection from "~/components/ProblemSection-laeta.vue";
    import ResearchSection from "~/components/ResearchSection-laeta.vue";
    import EventsSection from "~/components/EventsSection-laeta.vue";
    import DesignSection from "~/components/DesignSection-laeta.vue";
    import FinalSection from "~/components/FinalSection-laeta.vue";
    import ProcessSection from "~/components/ProcessSection-laeta.vue";
    import ReflectionSection from "~/components/ReflectionSection-laeta.vue";

    usePageMeta({ title: "Laeta", description: "為手沖咖啡愛好者設計一款紀錄 App，在沖煮當下，用最小的摩擦力做到最精準的紀錄。", image: "/og/laeta.jpg", path: "/laeta" });
</script>

<style scoped>
    .logo {
        display: block;
        width: 160px;
        aspect-ratio: 189 / 52;
        background: var(--s-ink);
        mask: url("/images/laeta/laeta_logo.svg") left center / contain no-repeat;
    }
    @media (max-width: 768px) {
        .logo {
            width: 120px;
        }
    }
</style>
