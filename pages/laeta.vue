<template>
    <div class="page-laeta">
        <!-- Header 已在 default layout 中提供 -->
        <case-hero />

        <problem-section />

        <research-section />

        <!-- 「三個事件」等圖片到齊再放這裡 -->

        <design-section />

        <reflection-section />
        <!-- Footer 已在 default layout 中提供 -->
    </div>
</template>

<script setup>
    import CaseHero from "~/components/caseHero-laeta.vue";
    import ProblemSection from "~/components/ProblemSection-laeta.vue";
    import ResearchSection from "~/components/ResearchSection-laeta.vue";
    import DesignSection from "~/components/DesignSection-laeta.vue";
    import ReflectionSection from "~/components/ReflectionSection-laeta.vue";
</script>
