<template>
    <div>
        <SiteCaseHero photo="/images/itrader/itrader_hero.jpg" photo-mobile="/images/itrader/itrader_hero_mobile.jpg" focus-mobile="53% 0%">
            <template #title><span class="name en">iTrader</span></template>
            <template #subtitle><span>從下單動線</span><span>重新設計下單匣</span></template>
        </SiteCaseHero>

        <ProblemSection />
        <SolutionSection />
        <ExtensionSection />
        <OutcomeSection />
    </div>
</template>

<script setup>
    import ProblemSection from "~/components/ProblemSection-itrader.vue";
    import SolutionSection from "~/components/SolutionSection-itrader.vue";
    import ExtensionSection from "~/components/ExtensionSection-itrader.vue";
    import OutcomeSection from "~/components/OutcomeSection-itrader.vue";

    usePageMeta({ title: "iTrader", description: "為元大期貨的電腦版交易軟體重新設計下單匣，讓畫面的順序，就是使用者下單交易的順序。", image: "/og/itrader.jpg", path: "/itrader" });
</script>

<style scoped>
    /* 和 Reframe 的標題字級一致 */
    .site .name {
        display: inline-block;
        font-size: 44px;
        color: var(--s-ink);
    }
    @media (max-width: 768px) {
        .site .name {
            font-size: 34px;
        }
    }
</style>
