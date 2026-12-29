// 樣品專用：英文字體和照片呈現用網址參數切換（?en=…&photo=…），選定後會拿掉
const fonts = [
    { id: "instrument", label: "Instrument" },
    { id: "fraunces", label: "Fraunces" },
    { id: "garamond", label: "Garamond" },
    { id: "gloock", label: "Gloock" },
];
const photos = [
    { id: "cutout", label: "圓底去背" },
    { id: "card", label: "圓角小照片" },
    { id: "large", label: "大張並排" },
];
const pick = (list, value) => (list.some((o) => o.id === value) ? value : list[0].id);

export const useSample = () => {
    const route = useRoute();
    const en = computed(() => pick(fonts, route.query.en));
    const photo = computed(() => pick(photos, route.query.photo));
    // 樣品內的連結帶著目前的選擇
    const to = (path, hash) => ({ path, hash, query: { en: en.value, photo: photo.value } });
    return { fonts, photos, en, photo, to };
};
