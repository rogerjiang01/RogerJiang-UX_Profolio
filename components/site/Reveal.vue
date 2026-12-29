<!-- 捲動到畫面內時淡入上移一次。沒有 JS 或開啟「減少動態效果」時，內容直接顯示。 -->
<template>
    <div ref="el" :class="[$style.reveal, hidden && $style.hidden]">
        <slot />
    </div>
</template>

<script setup>
    import { ref, onMounted, onBeforeUnmount } from "vue";

    const el = ref(null);
    const hidden = ref(false);
    let observer;

    onMounted(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        // 已經在畫面內的不隱藏，避免閃一下
        if (el.value.getBoundingClientRect().top < window.innerHeight) return;
        hidden.value = true;
        observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                hidden.value = false;
                observer.disconnect();
            },
            { rootMargin: "0px 0px -80px 0px" },
        );
        observer.observe(el.value);
    });

    onBeforeUnmount(() => observer?.disconnect());
</script>

<style module>
    .reveal {
        transition:
            opacity 0.5s cubic-bezier(0.21, 0.47, 0.32, 0.98),
            transform 0.5s cubic-bezier(0.21, 0.47, 0.32, 0.98);
    }
    .hidden {
        opacity: 0;
        transform: translateY(24px);
    }
    @media (prefers-reduced-motion: reduce) {
        .reveal {
            transition: none;
        }
    }
</style>
