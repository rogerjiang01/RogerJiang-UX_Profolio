// 樣品專用：英文字體和照片呈現用網址參數切換（?en=…&photo=…），選定後會拿掉
const fonts = [
    { id: "besley", label: "Besley" },
    { id: "kaisei", label: "Kaisei Opti" },
    { id: "corben", label: "Corben" },
];
const photos = [
    { id: "peek", label: "探出名字" },
    { id: "windows", label: "三扇窗" },
    { id: "lens", label: "跟著文字換" },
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
