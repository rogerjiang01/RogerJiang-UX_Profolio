<template>
    <div>
        <SiteCaseHero subtitle="咖啡廳菜單設計" photo="/images/cafe-menu/hero-cafe.jpg" focus-mobile="50% 50%">
            <!-- 用店家的 Logo 檔當遮罩，換成深色 -->
            <template #title><span class="logo" role="img" aria-label="蒔在"></span></template>
        </SiteCaseHero>

        <SituationSection />
        <ActionSection />
        <ResultSection />
    </div>
</template>

<script setup>
    import SituationSection from "~/components/SituationSection-cafeMenu.vue";
    import ActionSection from "~/components/ActionSection-cafeMenu.vue";
    import ResultSection from "~/components/ResultSection-cafeMenu.vue";

    usePageMeta({ title: "蒔在咖啡廳菜單", description: "為台南一間新開幕咖啡廳設計的菜單。", image: "/og/cafe-menu.jpg", path: "/cafe_menu" });
</script>

<style scoped>
    .logo {
        display: block;
        width: 190px;
        aspect-ratio: 1096 / 756;
        background: var(--s-ink);
        mask: url("/images/cafe-menu/logo-sit_tsai.svg") left center / contain no-repeat;
    }
    @media (max-width: 768px) {
        .logo {
            width: 150px;
        }
    }
</style>
