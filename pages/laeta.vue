<template>
    <div class="page-laeta">
        <!-- Header 已在 default layout 中提供 -->
        <case-hero />

        <problem-section />

        <research-section />

        <events-section />

        <design-section />

        <!-- 「成品展示」（FinalSection-laeta.vue）等文字確認後再放這裡 -->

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
    import ProcessSection from "~/components/ProcessSection-laeta.vue";
    import ReflectionSection from "~/components/ReflectionSection-laeta.vue";
</script>
