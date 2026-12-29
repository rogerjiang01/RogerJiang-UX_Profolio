<!-- 照片概念 C：文字提到哪件作品，照片就換成那件；外框在 Logo 三塊的形狀之間變形。 -->
<template>
    <div class="lens">
        <div class="lens__frame sample-rise" style="--i: 1" :class="`is-${current.shape}`">
            <img v-for="s in shots" :key="s.id" :src="s.src" :alt="s.id === 'me' ? 'Roger Jiang portrait' : ''" :class="{ 'is-on': s.id === active }" :style="{ objectPosition: s.pos }" />
        </div>
        <div class="lens__thumbs sample-rise" style="--i: 2" role="group" aria-label="切換照片">
            <button v-for="s in shots" :key="s.id" type="button" :class="[`is-${s.shape}`, { 'is-on': s.id === active }]" :aria-label="s.label" :aria-pressed="s.id === active" @click="emit('update:active', s.id)">
                <img :src="s.src" alt="" :style="{ objectPosition: s.pos }" />
            </button>
        </div>
    </div>
</template>

<script setup>
    const props = defineProps({ active: { type: String, default: "me" } });
    const emit = defineEmits(["update:active"]);

    const shots = [
        { id: "me", label: "Roger Jiang", shape: "j", src: "/images/sample/roger.jpg", pos: "60% 40%" },
        { id: "laeta", label: "Laeta", shape: "r1", src: "/images/sample/coffee.jpg", pos: "50% 50%" },
        { id: "reframe", label: "Reframe", shape: "r2", src: "/images/sample/reframe.jpg", pos: "50% 50%" },
        { id: "streetsnap", label: "StreetSnap", shape: "j", src: "/images/sample/camera.jpg", pos: "50% 50%" },
        { id: "cafe", label: "蒔在", shape: "r1", src: "/images/cafe-menu.jpg", pos: "78% 50%" },
        { id: "interior", label: "Interior", shape: "r2", src: "/images/interior.png", pos: "78% 50%" },
    ];
    const current = computed(() => shots.find((s) => s.id === props.active) ?? shots[0]);
</script>

<style scoped>
    .lens__frame {
        position: relative;
        aspect-ratio: 480 / 470;
        overflow: hidden;
        background: #33a6b8;
        transition: border-radius 0.5s var(--s-ease);
    }
    /* 圓角比例取自 Logo 的三塊 */
    .is-r1 {
        border-radius: 33.3% 50% 50% 0;
    }
    .is-r2 {
        border-radius: 0 66.7% 0 0;
    }
    .is-j {
        border-radius: 28% 0 62% 0;
    }
    .lens__frame img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0;
        scale: 1.05;
        transition:
            opacity 0.35s ease,
            scale 0.6s var(--s-ease);
    }
    .lens__frame img.is-on {
        opacity: 1;
        scale: 1;
    }
    .lens__thumbs {
        display: flex;
        gap: 12px;
        margin-top: 20px;
    }
    .lens__thumbs button {
        width: 48px;
        height: 48px;
        padding: 0;
        overflow: hidden;
        border: 0;
        opacity: 0.55;
        transition: opacity 0.15s;
    }
    .lens__thumbs button:hover,
    .lens__thumbs button.is-on {
        opacity: 1;
    }
    .lens__thumbs button.is-on {
        box-shadow: 0 4px 0 -1px var(--s-bg), 0 6px 0 -1px var(--s-accent);
    }
    .lens__thumbs img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    @media (max-width: 768px) {
        .lens__thumbs {
            gap: 8px;
        }
    }
</style>
