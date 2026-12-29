<template>
    <article class="persona-card">
        <div class="row g-3 align-items-center" :class="reverse ? 'flex-row-reverse' : ''">
            <div v-if="imgSrc" class="persona-img col-12 col-lg-6">
                <img :src="imgSrc" :alt="imgAlt" class="img-fluid" />
            </div>

            <div class="persona-content col-12 px-4" :class="{ 'col-lg-6': imgSrc }">
                <h6 class="persona-title">{{ title }}</h6>
                <p class="persona-description">{{ description }}</p>

                <blockquote v-if="quote" class="blockquote mb-0">
                    <h5 class="persona-quote mb-0">{{ quote }}</h5>
                </blockquote>
            </div>
        </div>
    </article>
</template>

<script setup>
    defineProps({
        title: { type: String, required: true },
        description: { type: String, default: "" },
        quote: { type: String, default: "" },
        imgSrc: { type: String, default: "" },
        imgAlt: { type: String, default: "" },
        reverse: { type: Boolean, default: false },
    });
</script>
<style scoped>
    .persona-card {
        background: var(--white, #fff);
        border-radius: 16px;
        padding: 32px 24px;
        margin: 64px 0;
    }
    .persona-title {
        font-size: var(--en-h5-size);
    }
    .persona-quote {
        font-style: italic;
        color: var(--main-700);
    }
    @media (max-width: 1200px) {
        .persona-img {
            padding: 0 24px;
        }
        .persona-content {
            margin-top: 24px;
        }
    }
</style>
