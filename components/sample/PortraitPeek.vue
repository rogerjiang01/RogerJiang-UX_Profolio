<!-- 照片概念 A：從 RJ 兩個字母中間探出來。R 上半在他身後，R 下半和 J 在他身前。 -->
<template>
    <svg class="peek" viewBox="1 0 57 62" role="img" aria-label="Roger Jiang portrait">
        <defs>
            <clipPath id="peek-gap"><rect x="0" y="0" width="37" height="62" /></clipPath>
        </defs>
        <path class="block" style="--i: 0" d="M9.77 0h4.38C21.41 0 27.31 5.95 27.31 13.29s-5.9 13.28-13.16 13.28H1V8.86C1 3.97 4.93 0 9.77 0Z" />
        <!-- 右側和底部只裁掉被 J 擋住、從圓弧外露出來的部分 -->
        <g clip-path="url(#peek-gap)">
            <image class="person" href="/images/sample/roger_peek.webp" x="7.1" y="6" width="41.5" height="57.1" />
        </g>
        <path class="block" style="--i: 1" d="M1 35.43h8.75c9.69 0 17.56 7.95 17.56 17.73V62H1Z" />
        <path class="block" style="--i: 2" d="M44.85 0H58v40.02C58 52.15 48.25 62 36.24 62h-.16V8.86C36.08 3.97 40.01 0 44.85 0Z" />
    </svg>
</template>

<style scoped>
    .peek {
        display: block;
        width: 100%;
        height: auto;
    }
    .block {
        fill: #33a6b8; /* Logo 原色 */
        animation: peek-block 0.5s var(--s-ease) calc(var(--i) * 0.08s) backwards;
    }
    @keyframes peek-block {
        from {
            opacity: 0;
            transform: translateY(3px);
        }
    }
    /* 字母先站好，人再從 J 後面探出來；滑過時多探出一點 */
    .person {
        animation: peek-in 0.9s var(--s-ease) 0.45s backwards;
        transition: transform 0.5s var(--s-ease);
    }
    @keyframes peek-in {
        from {
            transform: translateX(32px);
        }
    }
    .peek:hover .person {
        transform: translate(-1.4px, -0.4px);
    }
</style>
