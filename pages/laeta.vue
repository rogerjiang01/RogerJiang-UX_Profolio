<template>
    <div class="page-laeta">
        <!-- Header 已在 default layout 中提供 -->
        <case-hero />

        <problem-section />

        <research-section />

        <events-section />

        <design-section />

        <final-section />

        <process-section />

        <reflection-section />
        <!-- Footer 已在 default layout 中提供 -->
    </div>
</template>

<script setup>
    import CaseHero from "~/components/caseHero-laeta.vue";
    import ProblemSection from "~/components/ProblemSection-laeta.vue";
    import ResearchSection from "~/components/ResearchSection-laeta.vue";
    import EventsSection from "~/components/EventsSection-laeta.vue";
    import DesignSection from "~/components/DesignSection-laeta.vue";
    import FinalSection from "~/components/FinalSection-laeta.vue";
    import ProcessSection from "~/components/ProcessSection-laeta.vue";
    import ReflectionSection from "~/components/ReflectionSection-laeta.vue";

    usePageMeta({ title: "Laeta", description: "為手沖咖啡愛好者設計一款紀錄 App，在沖煮當下，用最小的摩擦力做到最精準的紀錄。", image: "/og/laeta.jpg", path: "/laeta" });
</script>
