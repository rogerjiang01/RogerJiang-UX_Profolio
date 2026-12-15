// 每頁的標題、描述與分享預覽（Open Graph / Twitter）。
// image 放在 public/og/，尺寸 1200×630 的 jpg。
const SITE_URL = "https://roger-jiang-ux-profolio.vercel.app";
const SITE_NAME = "Roger Jiang";

export function usePageMeta(opts: { title?: string; description: string; image: string; path: string }) {
    const fullTitle = opts.title ? `${opts.title}｜${SITE_NAME}` : `${SITE_NAME}｜作品集`;
    const url = `${SITE_URL}${opts.path}`;
    const image = `${SITE_URL}${opts.image}`;

    useHead({
        title: fullTitle,
        link: [{ rel: "canonical", href: url }],
    });

    useSeoMeta({
        description: opts.description,
        ogType: "website",
        ogSiteName: SITE_NAME,
        ogLocale: "zh_TW",
        ogTitle: fullTitle,
        ogDescription: opts.description,
        ogUrl: url,
        ogImage: image,
        ogImageWidth: 1200,
        ogImageHeight: 630,
        twitterCard: "summary_large_image",
        twitterTitle: fullTitle,
        twitterDescription: opts.description,
        twitterImage: image,
    });
}
