<template>
    <div>
        <SiteCaseHero photo="/images/streetsnap/streetsnap_hero.png" focus-mobile="42% 50%" phone="/images/streetsnap/streetsnap_mockup.png" phone-alt="streetsnap mockup">
            <!-- 原檔是米白色，這裡用同一個檔案當遮罩換成深色 -->
            <template #title><span class="logo" role="img" aria-label="Streetsnap"></span></template>
            <template #subtitle><span>重塑街拍攝影師的</span><span>靈感與成長</span></template>
        </SiteCaseHero>

        <ProblemSection />
        <ResearchSection />
        <DesignSection />
    </div>
</template>

<script setup>
    import ProblemSection from "~/components/ProblemSection-streetsnap.vue";
    import ResearchSection from "~/components/ResearchSection-streetsnap.vue";
    import DesignSection from "~/components/DesignSection-streetsnap.vue";

    usePageMeta({ title: "StreetSnap", description: "為街頭攝影設計的概念 App。", image: "/og/streetsnap.jpg", path: "/streetsnap" });
</script>

<style scoped>
    .logo {
        display: block;
        width: 270px;
        aspect-ratio: 242 / 35;
        background: var(--s-ink);
        mask: url("/images/streetsnap/logo-streetsnap2.svg") left center / contain no-repeat;
    }
    @media (max-width: 768px) {
        .logo {
            width: 208px;
        }
    }
</style>
