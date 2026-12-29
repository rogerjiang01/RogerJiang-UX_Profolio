<template>
    <div>
        <SiteCaseHero photo="/images/reframe/reframe_hero.png" phone="/images/reframe/Reframe_mockup2.png" phone-alt="Reframe mockup">
            <template #title><span class="logo"><span class="logo__mark"></span><span class="en">Reframe</span></span></template>
            <template #subtitle><span>一站式</span><span>健身飲食控制</span><span>整合<span class="en">App</span></span></template>
        </SiteCaseHero>

        <ProblemSection />
        <ResearchSection />
        <DesignSection />
        <FinalSection />
    </div>
</template>

<script setup>
    import ProblemSection from "~/components/ProblemSection.vue";
    import ResearchSection from "~/components/ResearchSection.vue";
    import DesignSection from "~/components/DesignSection.vue";
    import FinalSection from "~/components/FinalSection.vue";

    usePageMeta({ title: "Reframe", description: "為重視健康與體態者設計的一站式 App，讓健身與飲食控制更直覺、更能持續。", image: "/og/reframe.jpg", path: "/reframe" });
</script>

<style scoped>
    .logo {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        font-size: 44px;
        color: var(--s-ink);
    }
    /* 原檔是白色，這裡用同一個檔案當遮罩換成深色 */
    .logo__mark {
        width: 37px;
        aspect-ratio: 80 / 113;
        background: currentColor;
        mask: url("/images/reframe/Reframe_logo_w.svg") center / contain no-repeat;
    }
    @media (max-width: 768px) {
        .logo {
            font-size: 34px;
        }
        .logo__mark {
            width: 29px;
        }
    }
</style>
