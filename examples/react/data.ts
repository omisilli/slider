/*
 * What the page's sliders show — the static example's, its pictures in public/media/
 * (examples/static/media). On a site this is the server's answer; the types are the
 * components' own, in Example.tsx.
 *
 * A picture is a name and its widths: name.avif at its full width and name-<w>.avif
 * at each smaller one, name.jpg for a browser without AVIF. sizes says how wide it
 * is shown; the browser takes the file that is enough for it.
 */
import type { Card, Colour, ColourOf, Outfit, Picture, Scene, Shot, Source } from "./Example";

const M = "/media/";
const WIDE = "(min-width: 48rem)";
const DESK = "(min-width: 64rem)";

const avif = (name: string, width: number, smaller: number[]) =>
    smaller.length ? [...smaller.map((w) => `${M}${name}-${w}.avif ${w}w`), `${M}${name}.avif ${width}w`].join(", ") : `${M}${name}.avif`;

function photo(name: string, width: number, height: number, smaller: number[] = [], sizes?: string, alt = ""): Picture {
    return { src: `${M}${name}.jpg`, width, height, alt, sources: [{ type: "image/avif", srcSet: avif(name, width, smaller), sizes }] };
}

/* Another crop from `media` on: a phone's picture, and a wide screen's. */
function crops(phone: Picture, media: string, wide: Source[]): Picture {
    return { ...phone, sources: [...wide.map((w) => ({ ...w, media })), ...(phone.sources ?? [])].sort((a, b) => Number(!a.type) - Number(!b.type)) };
}

/* 1 · Banner */
const banner = (n: number, height: number) => photo(`banner-${n}`, 1920, height, [640, 1280], `${DESK} 61.5rem, 100vw`);
export const BANNERS = [
    { ...banner(1, 1279), title: ["High technology,", "Quality products…"] },
    { ...banner(2, 1280), title: ["Made to last,", "Made with care…"] },
    { ...banner(3, 1280), title: ["From our looms,", "To your home…"] },
];

/* 2 · Backdrop */
export const SALON: Picture[] = [photo("banner-4", 576, 1024), photo("banner-5", 640, 426), photo("banner-6", 640, 426)];

/* 3 · Side */
export const ROSES: Picture[] = [1, 2, 3].map((n) => photo(`side-${n}`, 800, 533, [400], `${DESK} 35rem, 100vw`));

/* 4 · Columns, 5 and 6 · Cards: the same pictures. */
const card = (n: number, sizes: string) => photo(`card-${n}`, 800, n < 9 ? 449 : 398, [400], sizes);
export const FLOW: Picture[][] = [[1, 2, 3, 4], [5, 6, 7, 8]].map((column) => column.map((n) => card(n, "24rem")));

const row = (name: string, numbers: number[], sizes: string): Card[] => numbers.map((n, i) => ({ ...card(n, sizes), name: `${name} ${i + 1}`, href: "#" }));
const GROW = `${DESK} 21rem, (min-width: 40rem) 40vw, 60vw`;
export const CARDS = row("Card", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], "(min-width: 40rem) 26rem, 18rem");
export const APPS = row("Application", [1, 2, 3, 4, 5, 6, 7, 8, 9], GROW);
export const DEVICES = row("Device", [10, 11, 12, 13, 14, 15, 16, 17], GROW);

/* 7 · Hero */
const film = (n: number) => ({
    src: `${M}hero-${n}.mp4`,
    phone: `${M}hero-${n}-phone.mp4`,
    cover: crops(photo(`hero-${n}-phone`, 608, 1080), WIDE, [{ type: "image/avif", srcSet: `${M}hero-${n}.avif` }, { srcSet: `${M}hero-${n}.jpg` }]),
});
const still = (n: number, width: number, height: number, sizes: string) =>
    crops(photo(`hero-${n}-phone`, width, height), WIDE, [{ type: "image/avif", srcSet: avif(`hero-${n}`, 1920, [1280]), sizes }, { srcSet: `${M}hero-${n}.jpg` }]);
export const SCENES: Scene[] = [
    { film: film(1), kicker: "Our sites", text: "Built where the city meets the sea — glass, light and room to breathe." },
    { film: film(2), kicker: "Craft", text: "Every façade drawn, cut and set by our own hands, from the first line to the last pane." },
    { picture: still(5, 608, 1080, "max(100vw, 161vh)"), kicker: "Tables", text: "Warm wood and red cloth, rooms set for the long dinners." },
    { film: film(3), kicker: "Places", text: "Courtyards that hold the shade, halls that hold the light." },
    { film: film(4), kicker: "Tomorrow", text: "Homes and offices that use less and last longer." },
    { picture: still(6, 576, 1024, "max(100vw, 188vh)"), kicker: "Hands", text: "Dough rested and flour in the air, every day before the doors open." },
];

/* 8 and 9 · Gallery */
const shot = (n: number, tag: string, sizes: string): Shot => ({
    large: photo(`product-${n}`, 1200, 1800, [600], sizes, `Knee-highs, ${tag}, picture ${n}`),
    small: photo(`product-${n}-small`, 200, 300),
    tag,
    zoom: `Knee-highs, ${tag}`,
});
const TAGS = ["black", "tan", "nude", "tan", "nude", "black", "nude"];
export const PRODUCT = TAGS.map((tag, i) => shot(i + 1, tag, `${WIDE} 23rem, 100vw`));
export const LISTING = TAGS.map((tag, i) => shot(i + 1, tag, `${DESK} 33rem, 100vw`));
export const COLOURS: Colour[] = [
    { value: "", label: "All colours", picture: photo("swatch-all", 160, 107) },
    { value: "black", label: "Black", swatch: "#161616" },
    { value: "nude", label: "Nude", swatch: "#e9c6a8" },
    { value: "tan", label: "Tan", swatch: "#b6845d" },
];

/* 10 · Banner with small pictures: 5 / 4 on a phone, 1920 / 585 from 64rem. */
const both = (name: string, widths: number[], type: string) => widths.map((w) => `${M}${name}-${w}.${type} ${w}w`).join(", ");
export const SHOWCASES = [1, 2, 3].map((n) => ({
    picture: {
        src: `${M}showcase-${n}-phone-750.jpg`,
        srcSet: both(`showcase-${n}-phone`, [375, 750], "jpg"),
        sizes: "100vw",
        width: 750,
        height: 600,
        sources: [
            { type: "image/avif", media: DESK, srcSet: both(`showcase-${n}-wide`, [960, 1920], "avif"), sizes: "64rem" },
            { type: "image/avif", srcSet: both(`showcase-${n}-phone`, [375, 750], "avif"), sizes: "100vw" },
            { media: DESK, srcSet: both(`showcase-${n}-wide`, [960, 1920], "jpg"), sizes: "64rem" },
        ],
    },
    thumb: photo(`showcase-${n}-thumb`, 130, 130),
}));

/* 11 · Product cards: a watch, its colours by their code — code, price, how many photos. */
const HERE = "https://www.google.com/";
const CARD = `${DESK} 20rem, 50vw`;
export type Watch = { brand: string; name: string; colours: ColourOf[] };
const watch = (brand: string, name: string, colours: [code: string, price: string, photos: number][]): Watch => ({
    brand,
    name,
    colours: colours.map(([code, price, photos]) => ({
        tag: code.toLowerCase(),
        label: code,
        code,
        price,
        href: HERE,
        photos: Array.from({ length: photos }, (_, i) => photo(`watches/${code.toLowerCase()}-${i + 1}`, 480, 480, [240], CARD)),
        small: photo(`watches/${code.toLowerCase()}-thumb`, 88, 88),
    })),
});
export const WATCHES: Watch[] = [
    watch("LONGINES", "Mini DolceVita", [
        ["L52004750", "99.000 TL", 5],
        ["L52005797", "441.000 TL", 5],
        ["L52004876", "144.000 TL", 3],
        ["L52004716", "115.500 TL", 5],
    ]),
    watch("LONGINES", "La Grande Classique", [
        ["L45122877", "113.000 TL", 4],
        ["L45124976", "90.000 TL", 3],
        ["L45124926", "90.000 TL", 1],
        ["L45124116", "74.000 TL", 4],
        ["L45124916", "90.000 TL", 2],
        ["L45124816", "99.000 TL", 1],
        ["L45124776", "90.000 TL", 1],
        ["L45124746", "106.000 TL", 1],
        ["L45124706", "90.000 TL", 1],
        ["L45122378", "106.000 TL", 1],
        ["L45121987", "102.500 TL", 3],
        ["L45121908", "106.000 TL", 1],
        ["L45121687", "102.500 TL", 3],
        ["L45121087", "102.500 TL", 1],
    ]),
    watch("LONGINES", "PrimaLuna", [
        ["L81154676", "97.000 TL", 1],
        ["L81154986", "99.000 TL", 1],
        ["L81154876", "99.000 TL", 3],
    ]),
    watch("LONGINES", "Conquest", [
        ["L34604126", "81.000 TL", 1],
        ["L34604926", "81.000 TL", 5],
        ["L34604876", "109.500 TL", 4],
        ["L34603187", "93.500 TL", 4],
    ]),
    watch("TISSOT", "Ballade 34mm", [
        ["T1562101109100", "20.660 TL", 5],
        ["T1562101135100", "20.660 TL", 4],
        ["T1562101104100", "20.660 TL", 4],
    ]),
    watch("TISSOT", "Le Locle 29mm", [
        ["T0062072211600", "57.150 TL", 5],
        ["T0062072209601", "55.080 TL", 5],
        ["T0062072209600", "55.080 TL", 4],
        ["T0062072203600", "52.330 TL", 5],
    ]),
];

/* 12 · Product cards with sizes: tag, colour, its dot, the sizes sold out. */
export type Clothes = { name: string; price: string; was?: string; colours: Outfit[] };
const outfit = (name: string, price: string, was: string | undefined, files: string, photos: number, colours: [tag: string, label: string, swatch: string, out: string][]): Clothes => ({
    name,
    price,
    was,
    colours: colours.map(([tag, label, swatch, out]) => ({
        tag,
        label,
        swatch,
        href: HERE,
        photos: Array.from({ length: photos }, (_, i) => photo(`outfits/${files}-${tag}-${i + 1}`, 600, 900, [300], CARD)),
        sizes: ["XS", "S", "M", "L", "XL"].map((size) => ({ label: size, href: HERE, soldOut: out.split(" ").includes(size) })),
    })),
});
export const OUTFITS: Clothes[] = [
    outfit("Lily Fleece Lounge Pant", "$10.00", "$19.99", "lily", 3, [
        ["black", "Black", "#141414", "XL"],
        ["chocolate", "Chocolate", "#5a3a26", ""],
        ["hunter", "Hunter", "#2f4f33", "XS S"],
        ["pink", "Pink", "#e7a1c4", "M"],
    ]),
    outfit("On The Go Fleece Pant Set", "$49.99", undefined, "onthego", 3, [
        ["charcoal", "Charcoal", "#4a4c52", ""],
        ["aqua", "Aqua", "#8fd8e8", "XS"],
        ["blue", "Blue", "#5878c8", "L XL"],
        ["burgundy", "Burgundy", "#5e2430", ""],
    ]),
    outfit("Ed Hardy Flying Skull Pant Set", "$99.99", undefined, "skull", 3, [
        ["pink", "Pink", "#f2bcd6", "S"],
        ["royal", "Royal", "#2346b8", ""],
    ]),
    outfit("Ed Hardy Dreams Pant Set", "$99.99", undefined, "dreams", 3, [
        ["black", "Black", "#141414", ""],
        ["white", "White", "#f4f4f4", "XS XL"],
    ]),
    outfit("The Original Trendsetter Velour Set", "$20.00", "$39.99", "trend", 2, [
        ["black", "Black", "#141414", "M"],
        ["blue", "Blue", "#3f6fd8", ""],
        ["bubblegum", "Bubblegum Pink", "#f06aa6", "S"],
        ["burgundy", "Burgundy", "#5e1f2c", ""],
        ["charcoal", "Charcoal", "#4a4c52", "XL"],
        ["chartreuse", "Chartreuse", "#c9d84a", ""],
        ["chocolate", "Chocolate", "#4e3326", "XS S"],
        ["heather", "Heather Grey", "#b9b9bd", ""],
        ["hunter", "Hunter", "#234a35", ""],
        ["mauve", "Mauve", "#b48a96", "L"],
        ["olive", "Olive", "#6b6a3e", ""],
        ["red", "Red", "#c8202e", "XS"],
        ["white", "White", "#f4f4f4", ""],
        ["yellow", "Yellow", "#f2d64b", "M L"],
    ]),
    outfit("Jamie Fleece Lounge Pant", "$10.00", "$19.99", "jamie", 3, [
        ["black", "Black", "#141414", ""],
        ["chocolate", "Chocolate", "#5a3a26", "L"],
        ["heather", "Heather Grey", "#b9b9bd", ""],
        ["wine", "Wine", "#6b2133", "XS XL"],
    ]),
];
