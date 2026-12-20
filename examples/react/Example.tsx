"use client";

import { useEffect, type CSSProperties, type ReactNode } from "react";
import { initSlider } from "@plusguard/slider";
import "@plusguard/slider/index.css";

/*
 * Next (App Router). Mount once, high in the tree — the root layout:
 *
 *   <body>
 *       <SliderInit />
 *       {children}
 *   </body>
 *
 * It starts every data-pg-slider on the page, those rendered later too — a
 * route change, a list that arrives — and destroys one taken away. Called
 * again before the first cleanup runs (React remounting in development),
 * only the newest call answers.
 *
 * Swiper moves the slides it is given: looping, it moves them from one end
 * to the other; a gallery's colours take some out and put them back. So
 * React must not add, take away or reorder slides afterwards — change
 * what a slide holds (a word, a picture) freely, but give the root a key
 * made of its slides, as below: other slides are then a new slider, built
 * afresh. Settings read at the start — dots, loop, autoplay, effect — are
 * in the key too.
 *
 * Lenis: nothing to connect. The zoom dialog carries data-lenis-prevent and
 * the page stays still under it, with Lenis or without.
 */
export function SliderInit() {
    useEffect(() => initSlider(), []);
    return null;
}

/* Settings are CSS variables: a style prop here, a class or a media query
   in a stylesheet just the same. */
type Vars = CSSProperties & Record<`--pg-slider${string}`, string | number>;

export type Picture = { src: string; width: number; height: number; alt?: string };

/*
 * contain, on the wide ones: the inside — words, arrows, dots, a row of
 * cards — in a middle --pg-slider-contain wide (120rem), the pictures on to
 * the edges (data-pg-slider-contain). Across the whole page is the page's
 * part: the example's .bleed is margin-inline: calc(50% - 50vw).
 */
type Contain = { contain?: boolean };

/* A boolean attribute: there, or not. */
const flag = (on: boolean | undefined) => (on ? "" : undefined);

/* What a slider shows, as its key: other slides, a new slider. */
const keyOf = (...parts: unknown[]) => JSON.stringify(parts);

/* A picture in its box — the box holds the size and the ratio. The first
   one comes at once, the others when they are near. */
function Frame({ picture, first }: { picture: Picture; first?: boolean }) {
    return (
        <div className="pg-imageGroup">
            <img src={picture.src} alt={picture.alt ?? ""} width={picture.width} height={picture.height} loading={first ? undefined : "lazy"} />
        </div>
    );
}

/*
 * Holds the slides until pressed again — aria-pressed while held, hidden
 * while there is nothing to hold. Moving by itself for more than five
 * seconds, a slider should have one.
 */
function Toggle({ label }: { label: string }) {
    return (
        <button type="button" data-pg-slider-toggle aria-label={label}>
            <svg className="pause" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M3 1h3v12H3zM8 1h3v12H8z" fill="currentColor" />
            </svg>
            <svg className="play" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M3 1l10 6-10 6z" fill="currentColor" />
            </svg>
        </button>
    );
}

/* -------------------------------------------------------------------------- */

export type Dots = "dynamic" | "bullets" | "progress" | "fraction";

/*
 * 1 · Banner — one slide across: arrows, dots, moving by itself. It holds
 * under the mouse, while a key is in it, off screen and in a hidden tab;
 * with reduced motion it starts held.
 *
 * paused: held from outside — a dialog open over it, say. It is written on
 * the root as data-pg-slider-paused, which the toggle and pauseSlider(id) /
 * playSlider(id) write too: a press on the toggle is not seen by React,
 * and React writes the attribute again only when the prop changes.
 */
export function Banner({
    id,
    slides,
    dots = "dynamic",
    autoplay = 5000,
    loop = true,
    paused,
    contain,
}: Contain & {
    id?: string;
    slides: (Picture & { title: ReactNode })[];
    dots?: Dots;
    autoplay?: number | false;
    loop?: boolean;
    paused?: boolean;
}) {
    return (
        <div
            key={keyOf(slides.map((s) => s.src), dots, autoplay, loop)}
            id={id}
            className="banner"
            data-pg-slider="banner"
            data-pg-slider-contain={flag(contain)}
            data-pg-slider-autoplay={autoplay || undefined}
            data-pg-slider-loop={flag(loop)}
            data-pg-slider-paused={flag(paused)}
        >
            <div className="swiper">
                <div className="swiper-wrapper">
                    {slides.map((slide, i) => (
                        <div className="swiper-slide" key={slide.src}>
                            <Frame picture={slide} first={i === 0} />
                            <h2>{slide.title}</h2>
                        </div>
                    ))}
                </div>
            </div>
            <button type="button" data-pg-slider-prev aria-label="Previous slide" />
            <button type="button" data-pg-slider-next aria-label="Next slide" />
            <div data-pg-slider-dots={dots} />
            <Toggle label="Pause the slides" />
        </div>
    );
}

/*
 * 2 · Backdrop — the pictures move behind; one block of content stays over
 * them and sets the height. The pictures do not follow a finger or the
 * mouse: what is on them is for pressing. A bar along the bottom shows
 * where it is; effect "fade" fades one picture into the next.
 */
export function Backdrop({
    pictures,
    effect = "slide",
    children,
    contain,
}: Contain & {
    pictures: Picture[];
    effect?: "slide" | "fade";
    children: ReactNode;
}) {
    return (
        <div
            key={keyOf(pictures.map((p) => p.src), effect)}
            className="salon"
            data-pg-slider="backdrop"
            data-pg-slider-contain={flag(contain)}
            data-pg-slider-autoplay="4000"
            data-pg-slider-loop=""
            data-pg-slider-effect={effect === "fade" ? "fade" : undefined}
        >
            <div className="swiper">
                <div className="swiper-wrapper">
                    {pictures.map((picture, i) => (
                        <div className="swiper-slide" key={picture.src}>
                            <Frame picture={picture} first={i === 0} />
                        </div>
                    ))}
                </div>
            </div>
            <div data-pg-slider-content>{children}</div>
            <div data-pg-slider-dots="progress" />
            <Toggle label="Pause the pictures" />
        </div>
    );
}

/*
 * 3 · Side — the words beside the pictures. On a phone the picture comes
 * first, the arrows and dots over it; from 64rem on the words sit at the
 * left with the controls in a row under them — one set, moved by CSS.
 * accent colours them there.
 */
export function Side({ pictures, accent, children, contain }: Contain & { pictures: Picture[]; accent?: string; children: ReactNode }) {
    const style: Vars | undefined = accent ? { "--pg-slider-accent": accent } : undefined;
    return (
        <div key={keyOf(pictures.map((p) => p.src))} className="roses" data-pg-slider="side" data-pg-slider-contain={flag(contain)} data-pg-slider-autoplay="5000" data-pg-slider-loop="" style={style}>
            <div data-pg-slider-content>{children}</div>
            <div className="swiper">
                <div className="swiper-wrapper">
                    {pictures.map((picture, i) => (
                        <div className="swiper-slide" key={picture.src}>
                            <Frame picture={picture} first={i === 0} />
                        </div>
                    ))}
                </div>
            </div>
            <div data-pg-slider-controls>
                <button type="button" data-pg-slider-prev aria-label="Previous picture" />
                <div data-pg-slider-dots="bullets" />
                <button type="button" data-pg-slider-next aria-label="Next picture" />
                <Toggle label="Pause the pictures" />
            </div>
        </div>
    );
}

/*
 * 4 · Columns — each list a column, flowing the other way from the one
 * before; one clock moves them together, one toggle holds them. They move
 * only by themselves: a finger, the wheel and the arrow keys stay the
 * page's, to scroll past them.
 */
export function Columns({ columns, children, contain }: Contain & { columns: Picture[][]; children: ReactNode }) {
    return (
        <div
            key={keyOf(columns.map((c) => c.map((p) => p.src)))}
            className="flow"
            data-pg-slider="columns"
            data-pg-slider-contain={flag(contain)}
            data-pg-slider-autoplay="1000"
            data-pg-slider-speed="1500"
            data-pg-slider-loop=""
        >
            <div data-pg-slider-content>{children}</div>
            <div data-pg-slider-columns>
                {columns.map((column, c) => (
                    <div className="swiper" key={c}>
                        <div className="swiper-wrapper">
                            {column.map((picture) => (
                                <div className="swiper-slide" key={picture.src}>
                                    <Frame picture={picture} />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
                <Toggle label="Pause the pictures" />
            </div>
        </div>
    );
}

/* -------------------------------------------------------------------------- */

export type Card = Picture & { name: string; href: string };

function CardSlides({ cards }: { cards: Card[] }) {
    return (
        <div className="swiper-wrapper">
            {cards.map((card) => (
                <div className="swiper-slide" key={card.href + card.src}>
                    <a href={card.href}>
                        <Frame picture={card} />
                        <p>{card.name}</p>
                    </a>
                </div>
            ))}
        </div>
    );
}

/*
 * 5 · Cards — from 64rem Swiper moves them, 5.5 across and more as the
 * screen grows (--pg-slider-cards); a card wholly past the start is hidden
 * so the row starts clean. Under 64rem Swiper is off: the row is the
 * browser's own sideways scroll and the arrows go.
 */
export function CardRow({ title, all, cards, contain }: Contain & { title: string; all: string; cards: Card[] }) {
    return (
        <div key={keyOf(cards.map((c) => c.href + c.src))} className="shelf" data-pg-slider="cards" data-pg-slider-contain={flag(contain)}>
            <div className="head">
                <h2>{title}</h2>
                <div className="tools">
                    <a href={all}>See all</a>
                    <div>
                        <button type="button" data-pg-slider-prev aria-label="Previous cards" />
                        <button type="button" data-pg-slider-next aria-label="Next cards" />
                    </div>
                </div>
            </div>
            <div className="swiper">
                <CardSlides cards={cards} />
            </div>
        </div>
    );
}

/*
 * 6 · Cards that grow — whole 16 / 9 cards, 4 · 5 · 6 across as the screen
 * grows; one grows under the mouse. The arrows are in the .swiper, so they
 * sit over the row's ends. across: one fewer for a second row, say, by
 * --pg-slider-cards (here a class in the stylesheet does it).
 */
export function GrowingCards({ className, title, all, cards, contain }: Contain & { className?: string; title: string; all: string; cards: Card[] }) {
    return (
        <div key={keyOf(cards.map((c) => c.href + c.src))} className={className} data-pg-slider="cards" data-pg-slider-grow="" data-pg-slider-contain={flag(contain)}>
            <div className="head">
                <h2>{title}</h2>
                <a href={all}>See all</a>
            </div>
            <div className="swiper">
                <CardSlides cards={cards} />
                <button type="button" data-pg-slider-prev aria-label={`Previous ${title.toLowerCase()}`} />
                <button type="button" data-pg-slider-next aria-label={`Next ${title.toLowerCase()}`} />
            </div>
        </div>
    );
}

/* -------------------------------------------------------------------------- */

export type Scene = {
    /* A film and its cover — a phone's, and from 48rem a wide screen's — or
       a picture that slowly comes closer. */
    film?: { src: string; phone: string; cover: string; phoneCover: string };
    picture?: Picture;
    kicker: string;
    text: ReactNode;
};

/*
 * 7 · Hero — videos and words in step, a whole screen. The words are a
 * second .swiper (data-pg-slider-text) that fades with the pictures; what
 * carries data-swiper-parallax drifts. A film plays from its start while
 * its slide is in sight — muted, which React sets as a property — and
 * waits on its cover when held, off screen or with reduced motion. The
 * ring dots draw the time to the next slide.
 *
 * films "end": a film's slide stays as long as the film; "time": six
 * seconds on every slide. down: the button that goes on down the page.
 */
export function Hero({ scenes, films = "end", down = "pill", contain }: Contain & { scenes: Scene[]; films?: "end" | "time"; down?: "pill" | "mouse" | "none" }) {
    return (
        <div
            key={keyOf([films, down, scenes.map((s) => s.film?.src ?? s.picture?.src)])}
            className="stage"
            data-pg-slider="hero"
            data-pg-slider-contain={flag(contain)}
            data-pg-slider-autoplay="6000"
            data-pg-slider-films={films === "end" ? "end" : undefined}
            data-pg-slider-speed="1500"
            data-pg-slider-loop=""
        >
            <div className="swiper">
                <div className="swiper-wrapper">
                    {scenes.map((scene, i) => (
                        <div className="swiper-slide" key={i}>
                            {scene.film ? (
                                <div className="pg-imageGroup">
                                    <picture>
                                        <source media="(min-width: 48rem)" srcSet={scene.film.cover} />
                                        <img src={scene.film.phoneCover} alt="" width={608} height={1080} fetchPriority={i === 0 ? "high" : undefined} loading={i === 0 ? undefined : "lazy"} />
                                    </picture>
                                    <video muted playsInline loop preload="none">
                                        <source media="(min-width: 48rem)" src={scene.film.src} type="video/mp4" />
                                        <source src={scene.film.phone} type="video/mp4" />
                                    </video>
                                </div>
                            ) : (
                                scene.picture && <Frame picture={scene.picture} first={i === 0} />
                            )}
                        </div>
                    ))}
                </div>
            </div>
            <div className="swiper" data-pg-slider-text>
                <div className="swiper-wrapper">
                    {scenes.map((scene, i) => (
                        <div className="swiper-slide" key={i}>
                            <div data-swiper-parallax="-150%" data-swiper-parallax-scale=".9" data-swiper-parallax-opacity="0">
                                <p className="kicker">{scene.kicker}</p>
                                <h3>{scene.text}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div data-pg-slider-dots="rings" />
            {down !== "none" && <button type="button" data-pg-slider-down={down} aria-label="On down the page" />}
            <Toggle label="Pause the films" />
        </div>
    );
}

/* -------------------------------------------------------------------------- */

export type Shot = {
    /* The big picture, also the one the dialog opens. */
    large: Picture;
    /* Its small one, under it. */
    small: string;
    /* The colours it shows, by the filters' values: "black", "nude tan". */
    tag: string;
    /* The dialog's name for it. */
    zoom: string;
};

export type Colour = { value: string; label: string; swatch: string } | { value: ""; label: string; picture: Picture };

/*
 * 8 · Gallery — the big picture, and under it the small ones (the thumbs
 * .swiper), pressed to show theirs — with a mouse, passed over. A round
 * button goes to the nearest slide whose tag holds its value — "" the
 * first — and the button of the slide in sight is the pressed one.
 * mode "only": a button leaves only those slides instead, "" all of them,
 * and the dots count only those. A picture's link opens it whole in a
 * dialog on <body>, the page still under it; Escape, the cross or a press
 * beside the picture close it, back on the picture it ended on.
 *
 * The package writes aria-pressed on the colour in sight; React writes it
 * at the start only. In "only" the colours move slides in and out: give
 * the gallery its key (below), and keep what the page does with a colour
 * — a size list, a price — in the site's own state from the button's
 * onClick.
 *
 * 9 · Gallery, small pictures at the side — the same component, another
 * class: from 64rem the small pictures are a column beside the big one,
 * as tall as it, with round arrows on it and no dots; on a phone a row
 * under it still. A screen's choice, so the stylesheet's:
 *
 *   .listing { --pg-slider-ratio: 4 / 5; }
 *   .listing .pictures { min-width: 0; }
 *   @media (min-width: 64rem) {
 *       .listing { display: grid; grid-template-columns: minmax(0, 1fr) 20rem; gap: 2.5rem; --pg-slider-thumbs-at: side; }
 *   }
 *
 *   <Gallery className="listing" shots={…} colours={…}>…</Gallery>
 */
export function Gallery({
    className = "product",
    shots,
    colours,
    mode = "go",
    close = "Close",
    onColour,
    children,
}: {
    className?: string;
    shots: Shot[];
    colours: Colour[];
    mode?: "go" | "only";
    close?: string;
    onColour?: (value: string) => void;
    children: ReactNode;
}) {
    return (
        <article
            key={keyOf(shots.map((s) => s.large.src), colours.map((c) => c.value), mode)}
            className={className}
            data-pg-slider="gallery"
            data-pg-slider-filter-mode={mode === "only" ? "only" : undefined}
            data-pg-slider-close={close}
        >
            <div className="pictures">
                <div className="swiper">
                    <div className="swiper-wrapper">
                        {shots.map((shot) => (
                            <div className="swiper-slide" data-pg-slider-tag={shot.tag} key={shot.large.src}>
                                <a className="pg-imageGroup" href={shot.large.src} data-pg-slider-zoom={shot.zoom}>
                                    <img src={shot.large.src} alt={shot.large.alt ?? ""} width={shot.large.width} height={shot.large.height} loading="lazy" />
                                </a>
                            </div>
                        ))}
                    </div>
                    <button type="button" data-pg-slider-prev aria-label="Previous picture" />
                    <button type="button" data-pg-slider-next aria-label="Next picture" />
                    <div data-pg-slider-dots />
                </div>
                <div className="swiper" data-pg-slider-thumbs>
                    <div className="swiper-wrapper">
                        {shots.map((shot) => (
                            <div className="swiper-slide" key={shot.small}>
                                <div className="pg-imageGroup">
                                    <img src={shot.small} alt="" width={200} height={300} loading="lazy" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="facts">
                {children}
                <div className="swatches" role="group" aria-label="Colour">
                    {colours.map((colour, i) => (
                        <button
                            type="button"
                            key={colour.value}
                            data-pg-slider-filter={colour.value}
                            aria-pressed={i === 0}
                            aria-label={colour.label}
                            onClick={() => onColour?.(colour.value)}
                        >
                            {"picture" in colour ? (
                                <span className="pg-imageGroup">
                                    <img src={colour.picture.src} alt="" width={colour.picture.width} height={colour.picture.height} loading="lazy" />
                                </span>
                            ) : (
                                <span style={{ "--swatch": colour.swatch } as CSSProperties} />
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </article>
    );
}

/* -------------------------------------------------------------------------- */

/* A picture for each screen: the phone's, and the wide one from 64rem on —
   another crop, each in sizes for the browser to choose from. */
export type Crop = { srcSet: string; width: number; height: number };
export type Showcase = { phone: Crop & { src: string }; wide: Crop; thumb: Picture; alt?: string };

/*
 * 10 · Banner with small pictures — a <picture> a slide, round small
 * pictures under it from 64rem on: the mouse passing over one shows its
 * slide, a bar marks the one in sight, the dots step aside; on a phone the
 * dots. The arrows and dots go in the big .swiper, so they sit on the
 * picture. The box takes each screen's shape: --pg-slider-ratio per screen
 * and --pg-slider-height: auto from 64rem — in the stylesheet:
 *
 *   .nursery { --pg-slider-ratio: 5 / 4; }
 *   @media (min-width: 64rem) {
 *       .nursery { --pg-slider-ratio: 1920 / 585; --pg-slider-height: auto; }
 *   }
 */
export function ShowcaseBanner({ shots, autoplay = 5000, contain }: Contain & { shots: Showcase[]; autoplay?: number | false }) {
    return (
        <div
            key={keyOf(shots.map((s) => s.phone.src), autoplay)}
            className="nursery"
            data-pg-slider="banner"
            data-pg-slider-contain={flag(contain)}
            data-pg-slider-effect="fade"
            data-pg-slider-autoplay={autoplay || undefined}
            data-pg-slider-loop=""
        >
            <div className="swiper">
                <div className="swiper-wrapper">
                    {shots.map((shot, i) => (
                        <div className="swiper-slide" key={shot.phone.src}>
                            <div className="pg-imageGroup">
                                <picture>
                                    <source media="(min-width: 64rem)" srcSet={shot.wide.srcSet} sizes="64rem" width={shot.wide.width} height={shot.wide.height} />
                                    <img
                                        src={shot.phone.src}
                                        srcSet={shot.phone.srcSet}
                                        sizes="100vw"
                                        width={shot.phone.width}
                                        height={shot.phone.height}
                                        alt={shot.alt ?? ""}
                                        loading={i === 0 ? undefined : "lazy"}
                                    />
                                </picture>
                            </div>
                        </div>
                    ))}
                </div>
                <button type="button" data-pg-slider-prev aria-label="Previous slide" />
                <button type="button" data-pg-slider-next aria-label="Next slide" />
                <div data-pg-slider-dots="bullets" />
                <Toggle label="Pause the slides" />
            </div>
            <div className="swiper" data-pg-slider-thumbs>
                <div className="swiper-wrapper">
                    {shots.map((shot) => (
                        <div className="swiper-slide" key={shot.thumb.src}>
                            <Frame picture={shot.thumb} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* -------------------------------------------------------------------------- */

export type ColourOf = { tag: string; label: string; code: string; price: string; href: string; photos: Picture[]; small: Picture };

/*
 * 11 · Product cards with colours — every colour's photos in one .swiper,
 * each slide tagged with its colour; under it the colours, a button each.
 * The one pressed leaves only its photos, and the code and price tagged
 * with it show. The mouse moving across the photos goes through them; the
 * colours stay under the mouse: one half hidden comes just whole, and the
 * arrows at the row's ends go along a colour at a time while the mouse is on
 * them; only a press changes the colour. The pressed one is read once, at the start: the first colour.
 * Lay the cards out in the site's own grid — two across on a phone, three
 * from 64rem in the example.
 */
export function VariantCard({ brand, name, colours }: { brand: string; name: string; colours: ColourOf[] }) {
    return (
        <article key={keyOf(colours.map((c) => c.tag))} className="watch" data-pg-slider="variants">
            <div className="swiper">
                <div className="swiper-wrapper">
                    {colours.flatMap((colour) =>
                        colour.photos.map((photo) => (
                            <div className="swiper-slide" data-pg-slider-tag={colour.tag} key={photo.src}>
                                <a className="pg-imageGroup" href={colour.href} aria-label={`${brand} ${name} ${colour.code}`}>
                                    <img src={photo.src} alt="" width={photo.width} height={photo.height} loading="lazy" />
                                </a>
                            </div>
                        )),
                    )}
                </div>
                <div data-pg-slider-dots="bullets" />
            </div>
            <div className="swiper" data-pg-slider-swatches role="group" aria-label="Colour">
                <div className="swiper-wrapper">
                    {colours.map((colour, i) => (
                        <button
                            className="swiper-slide"
                            type="button"
                            data-pg-slider-filter={colour.tag}
                            aria-pressed={i === 0}
                            aria-label={colour.label}
                            key={colour.tag}
                        >
                            <span className="pg-imageGroup">
                                <img src={colour.small.src} alt="" width={colour.small.width} height={colour.small.height} loading="lazy" />
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            <div className="facts">
                <p className="brand">{brand}</p>
                <a className="name" href={colours[0]?.href}>
                    {name}
                </a>
                {colours.map((colour) => (
                    <p className="code" data-pg-slider-tag={colour.tag} key={`code-${colour.tag}`}>
                        {colour.code}
                    </p>
                ))}
                {colours.map((colour) => (
                    <p className="price" data-pg-slider-tag={colour.tag} key={`price-${colour.tag}`}>
                        {colour.price}
                    </p>
                ))}
            </div>
        </article>
    );
}

/* -------------------------------------------------------------------------- */

export type Size = { label: string; href: string; soldOut?: boolean };
export type Outfit = { tag: string; label: string; swatch: string; href: string; photos: Picture[]; sizes: Size[] };

/*
 * 12 · Product cards with colours and sizes — the same variants card, the
 * colours as dots: a span with --pg-slider-colour in each button. Each colour has its
 * sizes, tagged with the colour like its photos: links to the product, a
 * size sold out aria-disabled, faded and crossed. With a mouse they come
 * over the photos' foot while it is on the card; on a phone they sit under
 * the photos. data-pg-slider-more: the first colours and a "+N" the package
 * draws — pressed, the rest come down a line. Three across from 64rem in
 * the example, two on a phone.
 */
export function OutfitCard({
    name,
    price,
    was,
    colours,
    more = 4,
}: {
    name: string;
    price: string;
    was?: string;
    colours: Outfit[];
    more?: number;
}) {
    return (
        <article key={keyOf(colours.map((c) => c.tag))} className="outfit" data-pg-slider="variants">
            <div className="swiper">
                <div className="swiper-wrapper">
                    {colours.flatMap((colour) =>
                        colour.photos.map((photo) => (
                            <div className="swiper-slide" data-pg-slider-tag={colour.tag} key={photo.src}>
                                <a className="pg-imageGroup" href={colour.href} aria-label={`${name} — ${colour.label}`}>
                                    <img src={photo.src} alt="" width={photo.width} height={photo.height} loading="lazy" />
                                </a>
                            </div>
                        )),
                    )}
                </div>
                <div data-pg-slider-dots="bullets" />
                {colours.map((colour) => (
                    <div data-pg-slider-sizes data-pg-slider-tag={colour.tag} key={`sizes-${colour.tag}`}>
                        <p>Pick a size</p>
                        {colour.sizes.map((size) =>
                            size.soldOut ? (
                                <span aria-disabled="true" key={size.label}>
                                    {size.label}
                                    <span className="sr">, sold out</span>
                                </span>
                            ) : (
                                <a href={size.href} aria-label={`${name}, ${colour.label}, size ${size.label}`} key={size.label}>
                                    {size.label}
                                </a>
                            ),
                        )}
                    </div>
                ))}
            </div>
            <div className="facts">
                <a className="name" href={colours[0]?.href}>
                    {name}
                </a>
                <p className="price">
                    {price}
                    {was && (
                        <>
                            {" "}
                            <s>{was}</s>
                        </>
                    )}
                </p>
            </div>
            <div className="swiper" data-pg-slider-swatches data-pg-slider-more={more} role="group" aria-label="Colour">
                <div className="swiper-wrapper">
                    {colours.map((colour, i) => (
                        <button
                            className="swiper-slide"
                            type="button"
                            data-pg-slider-filter={colour.tag}
                            aria-pressed={i === 0}
                            aria-label={colour.label}
                            key={colour.tag}
                        >
                            <span style={{ "--pg-slider-colour": colour.swatch } as Vars} />
                        </button>
                    ))}
                </div>
            </div>
        </article>
    );
}
