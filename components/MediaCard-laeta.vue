<template>
    <article class="media-card">
        <div class="media-card__media">
            <img :src="imgSrc" :alt="title" class="pointer" @click="$emit('open')" />
        </div>

        <div class="media-card__body">
            <h4 class="media-card__title">{{ title }}</h4>
            <p class="media-card__desc">{{ description }}</p>
        </div>
    </article>
</template>

<script setup>
    defineProps({
        title: { type: String, required: true },
        description: { type: String, required: true },
        imgSrc: { type: String, required: true },
    });
    defineEmits(["open"]);
</script>

<style scoped>
    .media-card__media img {
        width: 100%;
        height: auto;
        display: block;
        margin-bottom: 24px;
    }
    .pointer {
        cursor: pointer;
    }
    .media-card__title {
        text-align: center;
    }
</style>
