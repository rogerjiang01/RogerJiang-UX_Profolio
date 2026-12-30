<template>
    <div>
        <SiteCaseHero photo="/images/itrader/itrader_hero_screen.jpg" focus-mobile="73% 50%">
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

    // 分享圖還沒做，先用首頁的
    usePageMeta({ title: "iTrader", description: "這份案例記錄我如何從使用者做決定的順序，找出下單動線的問題，並在無法更動交易邏輯的限制下重新設計，再把同樣的想法延伸到智能單。", image: "/og/home.jpg", path: "/itrader" });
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
