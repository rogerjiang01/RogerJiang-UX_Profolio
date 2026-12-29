<template>
    <div>
        <section class="hero">
            <div class="hero__text sample-column">
                <!-- Logo 本身就是「Laeta」字樣；原檔是米白色，這裡用同一個檔案當遮罩換成深色 -->
                <h1 class="hero__logo sample-rise"><span role="img" aria-label="Laeta"></span></h1>
                <p class="hero__subtitle sample-rise" style="--i: 1">讓手沖紀錄跟上沖煮當下的節奏</p>
            </div>

            <div class="hero__card sample-rise" style="--i: 2">
                <picture>
                    <source media="(max-width: 768px)" srcset="/images/laeta/laeta_hero_mobile.jpg" />
                    <img class="hero__photo" src="/images/laeta/laeta_hero_desktop.jpg" alt="" />
                </picture>
                <img class="hero__phone" src="/images/laeta/laeta_mockup.png" alt="Laeta 碼錶注水中的畫面" />
            </div>
        </section>

        <!-- 以下是現有案例內文，原封不動 -->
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

    definePageMeta({ layout: "sample", validate: (route) => ["ming", "hei"].includes(route.params.font) });
</script>

<style scoped>
    .hero {
        padding: 48px 0 40px;
    }
    .hero__logo {
        margin: 0 0 20px;
        line-height: 0;
    }
    .hero__logo span {
        display: block;
        width: 160px;
        aspect-ratio: 189 / 52;
        background: var(--s-ink);
        mask: url("/images/laeta/laeta_logo.svg") left center / contain no-repeat;
    }
    .hero__subtitle {
        margin: 0;
        font-family: var(--s-title);
        font-size: 44px;
        font-weight: var(--s-title-weight);
        line-height: 1.35;
        color: var(--s-ink);
        white-space: nowrap;
    }
    .hero__card {
        position: relative;
        width: min(var(--s-wide), 100% - 80px);
        height: 640px;
        margin: 48px auto 0;
        overflow: hidden;
        border-radius: var(--s-radius);
    }
    .hero__photo {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    .hero__phone {
        position: absolute;
        right: 120px;
        top: 72px;
        width: 340px;
        height: auto;
        animation: hero-phone 0.7s var(--s-ease) 0.45s backwards;
    }
    @keyframes hero-phone {
        from {
            opacity: 0;
            transform: translateY(48px);
        }
    }

    @media (max-width: 1100px) {
        .hero__card {
            height: 540px;
        }
        .hero__phone {
            right: 56px;
            width: 280px;
        }
    }
    @media (max-width: 768px) {
        .hero {
            padding: 24px 0 16px;
        }
        .hero__logo span {
            width: 120px;
        }
        .hero__logo {
            margin-bottom: 14px;
        }
        .hero__subtitle {
            font-size: 32px;
            white-space: normal;
            text-wrap: balance;
        }
        .hero__card {
            width: calc(100% - 32px);
            height: 540px;
            margin-top: 28px;
        }
        .hero__photo {
            object-position: 62% 50%;
        }
        .hero__phone {
            right: 20px;
            top: 196px;
            width: 204px;
        }
    }
</style>
