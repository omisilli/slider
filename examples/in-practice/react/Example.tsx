"use client";

import { useEffect, useLayoutEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { initImage } from "@plusguard/image";
import { initLoadingProgress, startLoading } from "@plusguard/loading-progress";
import { initScrollbar } from "@plusguard/scrollbar";
import { initSlider, SWIPER_VERSION } from "@plusguard/slider";
import "lenis/dist/lenis.css";
import "@plusguard/slider/index.css";
import "@plusguard/image/index.css";
import "@plusguard/skeleton/index.css";
import "@plusguard/loading-progress/index.css";
import "@plusguard/scrollbar/index.css";
import "../example.css";
import * as ANSWER from "./data";
// Demo only: the box at the top left. On a site, leave both out.
import { DemoWait, readWait } from "./DemoWait";
import "../demo.css";

/*
 * slider, in practice: the same page as examples/static, the way we would build it
 * on a site — with our other packages doing their part.
 *
 *   skeleton           grey before the data: the pictures, the words, the product
 *                      cards — laid out by slider's own CSS, so each is as big as
 *                      the real one — and a shine over a film's cover until it
 *                      plays
 *   image              each picture's box is grey until its file is there, in the
 *                      window a picture opens in too
 *   loading-progress   the line along the top until all of it is there, and again
 *                      for that window's pictures, above it
 *   scrollbar, Lenis   Plus Scroll: the page's scroll and its bar — what we
 *                      recommend; the page works the same without them. Both stand
 *                      still while the window is open
 *
 * On the skeleton every site of ours has: .pg-body > .pg-bodyUp + .pg-bodyDown.
 * The pictures and films are examples/static/media's, here in public/media.
 *
 * Next (App Router). Mount once, high in the tree — the root layout:
 *
 *   <body>
 *       <LoadingLine />
 *       <PlusGuard />
 *       <SmoothScroll />
 *       <Bar />
 *       <div className="pg-body">…</div>
 *   </body>
 *
 * On Next, loading-progress wants to hear of a route change as well:
 * doneLoading(), in its README.
 *
 * initSlider starts every data-pg-slider on the page, those rendered later too — a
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
 */
export function PlusGuard() {
    // A layout effect: it runs before the page is drawn, so nothing comes in
    // before the packages are there to see it.
    useLayoutEffect(() => {
        const stops = [initLoadingProgress(), initImage(), initSlider(), initScrollbar()];
        return () => stops.reverse().forEach((stop) => stop());
    }, []);
    return null;
}

/* Written "loading": it runs from the first paint, and fills once the page has
   loaded and nothing on it is aria-busy any more. A popover: see ask. */
export function LoadingLine() {
    return <div className="line" popover="manual" data-pg-loading-progress="" data-pg-loading-progress-state="loading" suppressHydrationWarning />;
}

/* Plus Scroll, recommended: Lenis and our own bar. Either works without the
   other, and there is nothing to hand over: the bar reads the real scroll, which
   Lenis moves. autoToggle stops Lenis while an open window locks the page. */
export function SmoothScroll() {
    return (
        <ReactLenis root options={{ autoRaf: true, autoToggle: true }}>
            <LenisHands />
        </ReactLenis>
    );
}

/* Our own bar taken hold of, a glide still running stops there. */
function LenisHands() {
    const lenis = useLenis();
    useEffect(() => {
        if (!lenis) return;
        const onPress = (e: PointerEvent) => {
            if ((e.target as Element).closest('[data-pg-scrollbar=""]')) lenis.scrollTo(lenis.scroll, { immediate: true });
        };
        addEventListener("pointerdown", onPress, true);
        return () => removeEventListener("pointerdown", onPress, true);
    }, [lenis]);
    return null;
}

/* The page's bar: the strip along the edge, the grip you hold, the thumb you
   see. Left out, the browser's own shows. */
export function Bar() {
    return (
        <div data-pg-scrollbar="">
            <div data-pg-scrollbar-grip="">
                <div data-pg-scrollbar-thumb="" />
            </div>
        </div>
    );
}

/* The server, played by a timer: on a site, a fetch — or the server's own HTML,
   with no wait at all. It takes as long as the box at the top left says. The line
   at the top runs meanwhile. */
function useServer<T>(answer: T): T | null {
    const [here, setHere] = useState<T | null>(null);
    useEffect(() => {
        const done = startLoading();
        const timer = setTimeout(() => {
            setHere(answer);
            done();
        }, readWait());
        return () => {
            clearTimeout(timer);
            done();
        };
    }, [answer]);
    return here;
}

/* Asked for later: the line runs again. On
   the top layer, after the window that asks: seen above it. */
function ask<T>(answer: T): Promise<T> {
    const done = startLoading();
    queueMicrotask(() => {
        const line = document.querySelector<HTMLElement>("[data-pg-loading-progress]");
        line?.hidePopover();
        line?.showPopover();
    });
    return new Promise<T>((here) => setTimeout(here, readWait(), answer)).finally(done);
}

/* A picture pressed: slider opens it in its window, grey until its file is there.
   Demo only: the made-up server keeps the files as long as it kept the sliders. On
   a site there is nothing to write here. */
function useSlowPictures() {
    useEffect(() => {
        const onClick = async (event: MouseEvent) => {
            if (!event.defaultPrevented || !(event.target as Element).closest("a[data-pg-slider-zoom]")) return;
            const pictures = [...document.querySelectorAll<HTMLImageElement>("[data-pg-slider-viewer] img")];
            const files = pictures.map((picture) => picture.src);
            pictures.forEach((picture) => picture.removeAttribute("src"));
            (await ask(files)).forEach((file, i) => (pictures[i].src = file));
        };
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, []);
}

/* Settings are CSS variables: a style prop here, a class or a media query
   in a stylesheet just the same. */
type Vars = CSSProperties & Record<`--pg-slider${string}`, string | number>;

/* A picture in its sizes: <source>s for the browser to choose from — AVIF, another
   crop for a wide screen — and an <img>, for one that takes none of them. */
export type Source = { type?: string; media?: string; srcSet: string; sizes?: string };
export type Picture = { src: string; width: number; height: number; alt?: string; srcSet?: string; sizes?: string; sources?: Source[] };

/*
 * contain, on the wide ones: the inside — words, arrows, dots, a row of
 * cards — in a middle --pg-slider-contain wide (120rem), the pictures on to
 * the edges (data-pg-slider-contain). bleed: across the whole page — the
 * page's part: the example's .bleed is margin-inline: calc(50% - 50vw).
 */
type Contain = { contain?: boolean; bleed?: boolean };

/* A boolean attribute: there, or not. */
const flag = (on: boolean | undefined) => (on ? "" : undefined);

/* What a slider shows, as its key: other slides, a new slider. */
const keyOf = (...parts: unknown[]) => JSON.stringify(parts);

/* Each comes when it is near; `first`, the one seen as the page opens, at once.
   `across`: over the whole page, so a wider file may be needed. */
type Shown = { picture: Picture; first?: boolean; across?: boolean };
function Img({ picture, first, across }: Shown) {
    return (
        <picture>
            {picture.sources?.map((s, i) => (
                <source key={i} type={s.type} media={s.media} srcSet={s.srcSet} sizes={across && s.sizes ? "100vw" : s.sizes} />
            ))}
            <img
                data-pg-image=""
                src={picture.src}
                srcSet={picture.srcSet}
                sizes={picture.sizes}
                alt={picture.alt ?? ""}
                width={picture.width}
                height={picture.height}
                loading={first ? undefined : "lazy"}
                fetchPriority={first ? "high" : undefined}
            />
        </picture>
    );
}

/* A picture in its box — the box holds the size and the ratio, and image's and
   skeleton's marks: grey, and a shine over it, until the file is there. */
function Frame(shown: Shown) {
    return (
        <div className="pg-imageGroup" data-pg-image-frame="" data-pg-skeleton="">
            <Img {...shown} />
        </div>
    );
}

const names = (...all: (string | false | undefined)[]) => all.filter(Boolean).join(" ") || undefined;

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
    hover,
    paused,
    first,
    contain,
    bleed,
}: Contain & {
    id?: string;
    /* Seen as the page opens: its first picture is not left for later. */
    first?: boolean;
    slides: (Picture & { title: string[] })[];
    dots?: Dots;
    autoplay?: number | false;
    loop?: boolean;
    /* go: the mouse on it does not hold it. */
    hover?: "go";
    paused?: boolean;
}) {
    return (
        <div
            key={keyOf(slides.map((s) => s.src), dots, autoplay, loop)}
            id={id}
            className={names("banner", bleed && "bleed")}
            data-pg-slider="banner"
            data-pg-slider-contain={flag(contain)}
            data-pg-slider-autoplay={autoplay || undefined}
            data-pg-slider-loop={flag(loop)}
            data-pg-slider-hover={hover}
            data-pg-slider-paused={flag(paused)}
        >
            <div className="swiper">
                <div className="swiper-wrapper">
                    {slides.map((slide, i) => (
                        <div className="swiper-slide" key={slide.src}>
                            <Frame picture={slide} first={first && i === 0} across={bleed} />
                            <h2>
                                {slide.title[0]}
                                <br />
                                {slide.title[1]}
                            </h2>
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
    bleed,
}: Contain & {
    pictures: Picture[];
    effect?: "slide" | "fade";
    children: ReactNode;
}) {
    return (
        <div
            key={keyOf(pictures.map((p) => p.src), effect)}
            className={names("salon", bleed && "bleed")}
            data-pg-slider="backdrop"
            data-pg-slider-contain={flag(contain)}
            data-pg-slider-autoplay="4000"
            data-pg-slider-loop=""
            data-pg-slider-effect={effect === "fade" ? "fade" : undefined}
        >
            <div className="swiper">
                <div className="swiper-wrapper">
                    {pictures.map((picture) => (
                        <div className="swiper-slide" key={picture.src}>
                            <Frame picture={picture} across={bleed} />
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
export function Side({ pictures, accent, children, contain, bleed }: Contain & { pictures: Picture[]; accent?: string; children: ReactNode }) {
    const style: Vars | undefined = accent ? { "--pg-slider-accent": accent } : undefined;
    return (
        <div key={keyOf(pictures.map((p) => p.src))} className={names("roses", bleed && "bleed")} data-pg-slider="side" data-pg-slider-contain={flag(contain)} data-pg-slider-autoplay="5000" data-pg-slider-loop="" style={style}>
            <div data-pg-slider-content>{children}</div>
            <div className="swiper">
                <div className="swiper-wrapper">
                    {pictures.map((picture) => (
                        <div className="swiper-slide" key={picture.src}>
                            <Frame picture={picture} across={bleed} />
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
export function Columns({ columns, children, contain, bleed }: Contain & { columns: Picture[][]; children: ReactNode }) {
    return (
        <div
            key={keyOf(columns.map((c) => c.map((p) => p.src)))}
            className={names("flow", bleed && "bleed")}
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
export function CardRow({ title, all, cards, contain, bleed }: Contain & { title: string; all: string; cards: Card[] }) {
    return (
        <div key={keyOf(cards.map((c) => c.href + c.src))} className={names("shelf", bleed && "bleed")} data-pg-slider="cards" data-pg-slider-contain={flag(contain)}>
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
export function GrowingCards({ className, title, all, cards, contain }: { contain?: boolean; className?: string; title: string; all: string; cards: Card[] }) {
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
    film?: { src: string; phone: string; cover: Picture };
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
export function Hero({ scenes, films = "end", down = "pill", first, contain, bleed }: Contain & { scenes: Scene[]; first?: boolean; films?: "end" | "time"; down?: "pill" | "mouse" | "none" }) {
    return (
        <div
            key={keyOf([films, down, scenes.map((s) => s.film?.src ?? s.picture?.src)])}
            className={names("stage", bleed && "bleed")}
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
                                <div className="pg-imageGroup" data-pg-image-frame="" data-pg-skeleton="">
                                    <Img picture={scene.film.cover} first={first && i === 0} />
                                    <video muted playsInline loop preload="none">
                                        <source media="(min-width: 48rem)" src={scene.film.src} type="video/mp4" />
                                        <source src={scene.film.phone} type="video/mp4" />
                                    </video>
                                    {/* Seen while the film is on its way: slider marks the <video>. */}
                                    <div className="wait" data-pg-skeleton="" />
                                </div>
                            ) : (
                                scene.picture && <Frame picture={scene.picture} first={first && i === 0} />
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
    small: Picture;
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
    buy,
}: {
    className?: string;
    shots: Shot[];
    colours: Colour[];
    mode?: "go" | "only";
    close?: string;
    onColour?: (value: string) => void;
    children: ReactNode;
    /* What comes after the colours. */
    buy?: ReactNode;
}) {
    return (
        <article
            key={keyOf(shots.map((s) => s.large.src), colours.map((c) => c.value), mode)}
            className={className}
            data-pg-slider="gallery"
            data-pg-slider-filter-mode={mode === "only" ? "only" : undefined}
            data-pg-slider-close={close}
        >
            {/* off: these links open the window, they do not leave the page. */}
            <div className="pictures" data-pg-loading-progress="off">
                <div className="swiper">
                    <div className="swiper-wrapper">
                        {shots.map((shot) => (
                            <div className="swiper-slide" data-pg-slider-tag={shot.tag} key={shot.large.src}>
                                <a className="pg-imageGroup" data-pg-image-frame="" data-pg-skeleton="" href={shot.large.src} data-pg-slider-zoom={shot.zoom}>
                                    <Img picture={shot.large} />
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
                            <div className="swiper-slide" key={shot.small.src}>
                                <Frame picture={shot.small} />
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
                                <span className="pg-imageGroup" data-pg-image-frame="" data-pg-skeleton="">
                                    <Img picture={colour.picture} />
                                </span>
                            ) : (
                                <span style={{ "--swatch": colour.swatch } as CSSProperties} />
                            )}
                        </button>
                    ))}
                </div>
                {buy}
            </div>
        </article>
    );
}

/* -------------------------------------------------------------------------- */

/* A picture for each screen: the phone's, and another crop from 64rem on. */
export type Showcase = { picture: Picture; thumb: Picture };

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
export function ShowcaseBanner({ shots, autoplay = 5000, contain, bleed }: Contain & { shots: Showcase[]; autoplay?: number | false }) {
    return (
        <div
            key={keyOf(shots.map((s) => s.picture.src), autoplay)}
            className={names("nursery", bleed && "bleed")}
            data-pg-slider="banner"
            data-pg-slider-contain={flag(contain)}
            data-pg-slider-effect="fade"
            data-pg-slider-autoplay={autoplay || undefined}
            data-pg-slider-loop=""
        >
            <div className="swiper">
                <div className="swiper-wrapper">
                    {shots.map((shot) => (
                        <div className="swiper-slide" key={shot.picture.src}>
                            <Frame picture={shot.picture} across={bleed} />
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
                                <a className="pg-imageGroup" data-pg-image-frame="" data-pg-skeleton="" href={colour.href} aria-label={`${brand} ${name} ${colour.code}`}>
                                    <Img picture={photo} />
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
                            <span className="pg-imageGroup" data-pg-image-frame="" data-pg-skeleton="">
                                <Img picture={colour.small} />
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
                                <a className="pg-imageGroup" data-pg-image-frame="" data-pg-skeleton="" href={colour.href} aria-label={`${name} — ${colour.label}`}>
                                    <Img picture={photo} />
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

/* ---------------------------------------------------------------------
 * Before the data: each slider in grey. The package's own classes on a root with
 * aria-busy="true" — slider lays it out as it will the real one, and leaves it
 * alone; the line at the top waits for it. In place of a picture its box, in
 * place of words as many lines.
 * ------------------------------------------------------------------- */

function Waiting({ as: Tag = "div", type, className, contain, bleed, children }: Contain & { as?: "div" | "article"; type?: string; className: string; children: ReactNode }) {
    return (
        <Tag className={names(className, bleed && "bleed")} data-pg-slider={type} data-pg-slider-contain={flag(contain)} aria-busy="true">
            {children}
        </Tag>
    );
}

const Box = () => <div className="pg-imageGroup" data-pg-skeleton="" />;

/* lines: how many on a phone, and from each width on; long: how long they are;
   last: the last one, in the others' measure. */
type Lines = { as?: "p" | "h2" | "h3" | "span"; className?: string; lines?: number; lines40?: number; lines48?: number; lines64?: number; long?: string; last?: string };
function Line({ as: Tag = "p", className, lines, lines40, lines48, lines64, long, last }: Lines) {
    const style = { "--lines": lines, "--lines-40": lines40, "--lines-48": lines48, "--lines-64": lines64, "--long": long, "--last": last };
    return <Tag className={className} data-pg-skeleton="text" style={style as CSSProperties} />;
}

/* A row of n slides, each with a picture's box — and what is under or over it. */
function Slides({ n = 1, thumbs, children }: { n?: number; thumbs?: boolean; children?: ReactNode }) {
    return (
        <div className="swiper" data-pg-slider-thumbs={flag(thumbs)}>
            <div className="swiper-wrapper">
                {Array.from({ length: n }, (_, i) => (
                    <div className="swiper-slide" key={i}>
                        {children ?? <Box />}
                    </div>
                ))}
            </div>
        </div>
    );
}

export function BannerWaiting(props: Contain) {
    return (
        <Waiting type="banner" className="banner" {...props}>
            <Slides>
                <Box />
                <Line as="h2" lines={2} long="7.4em" />
            </Slides>
        </Waiting>
    );
}

export function BackdropWaiting(props: Contain) {
    return (
        <Waiting type="backdrop" className="salon" {...props}>
            <Slides />
            <div data-pg-slider-content>
                <Line as="h2" long="6.1em" />
                <div className="actions">
                    {["15.95rem", "15.5rem", "12.45rem"].map((long) => (
                        <span key={long} data-pg-skeleton="" style={{ "--long": long } as CSSProperties} />
                    ))}
                </div>
            </div>
        </Waiting>
    );
}

export function SideWaiting(props: Contain) {
    return (
        <Waiting type="side" className="roses" {...props}>
            <div data-pg-slider-content>
                <Line as="h2" lines={3} lines48={2} lines64={4} last="70%" />
                <Line lines={4} lines48={2} lines64={4} last="60%" />
            </div>
            <Slides />
            <div data-pg-slider-controls>
                <span data-pg-skeleton="circle" />
                <span data-pg-skeleton="circle" />
                <span data-pg-skeleton="circle" />
            </div>
        </Waiting>
    );
}

export function ColumnsWaiting(props: Contain) {
    return (
        <Waiting type="columns" className="flow" {...props}>
            <div data-pg-slider-content>
                <Line as="h2" long="6em" />
                <Line lines={3} lines48={2} last="70%" />
                <span className="more" data-pg-skeleton="" />
            </div>
            <div data-pg-slider-columns>
                <Slides n={3} />
                <Slides n={3} />
            </div>
        </Waiting>
    );
}

/* The row's own words are the page's: there from the start. */
export function CardRowWaiting({ title, all, ...props }: Contain & { title: string; all: string }) {
    return (
        <Waiting type="cards" className="shelf" {...props}>
            <div className="head">
                <h2>{title}</h2>
                <div className="tools">
                    <a href={all}>See all</a>
                    <div>
                        <button type="button" data-pg-slider-prev="" aria-label="Previous cards" />
                        <button type="button" data-pg-slider-next="" aria-label="Next cards" />
                    </div>
                </div>
            </div>
            <Slides n={7}>
                <a>
                    <Box />
                    <Line long="2.9em" />
                </a>
            </Slides>
        </Waiting>
    );
}

export function GrowingCardsWaiting({ className, title, all }: { className: string; title: string; all: string }) {
    return (
        <div className={className} data-pg-slider="cards" data-pg-slider-grow="" aria-busy="true">
            <div className="head">
                <h2>{title}</h2>
                <a href={all}>See all</a>
            </div>
            <Slides n={7}>
                <a>
                    <Box />
                    <Line long="6.5em" />
                </a>
            </Slides>
        </div>
    );
}

export function HeroWaiting(props: Contain) {
    return (
        <Waiting type="hero" className="stage" {...props}>
            <Slides />
            <div className="swiper" data-pg-slider-text="">
                <div className="swiper-wrapper">
                    <div className="swiper-slide">
                        <div>
                            <Line className="kicker" long="6em" />
                            <Line as="h3" lines={2} last="60%" />
                        </div>
                    </div>
                </div>
            </div>
        </Waiting>
    );
}

export function GalleryWaiting({ className = "product", children, buy }: { className?: string; children: ReactNode; buy?: ReactNode }) {
    return (
        <Waiting as="article" type="gallery" className={className}>
            <div className="pictures">
                <Slides />
                <Slides n={7} thumbs />
            </div>
            <div className="facts">
                {children}
                <div className="swatches">
                    {[1, 2, 3, 4].map((i) => (
                        <span key={i} data-pg-skeleton="" />
                    ))}
                </div>
                {buy}
            </div>
        </Waiting>
    );
}

export function ShowcaseBannerWaiting(props: Contain) {
    return (
        <Waiting type="banner" className="nursery" {...props}>
            <Slides />
            <Slides n={3} thumbs />
        </Waiting>
    );
}

export function VariantCardWaiting() {
    return (
        <Waiting as="article" type="variants" className="watch">
            <Slides />
            <div className="swiper" data-pg-slider-swatches="">
                <div className="swiper-wrapper">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="swiper-slide">
                            <Box />
                        </div>
                    ))}
                </div>
            </div>
            <div className="facts">
                <Line className="brand" long="6em" />
                <Line as="span" className="name" long="7em" />
                <Line className="code" long="6em" />
                <Line className="price" long="5.5em" />
            </div>
        </Waiting>
    );
}

export function OutfitCardWaiting() {
    return (
        <Waiting as="article" type="variants" className="outfit">
            <div className="swiper">
                <div className="swiper-wrapper">
                    <div className="swiper-slide">
                        <Box />
                    </div>
                </div>
                <div data-pg-slider-sizes="">
                    <Line long="5.5em" />
                    {[1, 2, 3, 4, 5].map((i) => (
                        <a key={i} data-pg-skeleton="" />
                    ))}
                </div>
            </div>
            <div className="facts">
                <Line as="span" className="name" lines={2} lines40={1} long="100%" last="70%" />
                <Line className="price" long="6em" />
            </div>
            <div className="swiper" data-pg-slider-swatches="">
                <div className="swiper-wrapper">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="swiper-slide">
                            <span data-pg-skeleton="" />
                        </div>
                    ))}
                </div>
            </div>
        </Waiting>
    );
}

/* ---------------------------------------------------------------------
 * The example page, as the static one. The switches are links to this
 * page, each keeping the others; the page is drawn as nothing is changed,
 * and they are read once it is on screen.
 * ------------------------------------------------------------------- */

function useQuery(): URLSearchParams {
    const [query, setQuery] = useState(() => new URLSearchParams());
    useEffect(() => setQuery(new URLSearchParams(location.search)), []);
    return query;
}

const href = (next: URLSearchParams) => `?${next}`;

/* value "": the setting left out — its default. */
function Switch({ query, name, value, children }: { query: URLSearchParams; name: string; value: string; children: ReactNode }) {
    const next = new URLSearchParams(query);
    if (value === "") next.delete(name);
    else next.set(name, value);
    return (
        <a href={href(next)} aria-current={(query.get(name) ?? "") === value ? "true" : undefined}>
            {children}
        </a>
    );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="row">
            <span>{label}</span>
            {children}
        </div>
    );
}

const SIX = [1, 2, 3, 4, 5, 6];

export default function InPractice() {
    const query = useQuery();
    const get = (name: string) => query.get(name) ?? "";
    const withLenis = query.get("lenis") !== "0";
    const withBar = query.get("bar") !== "0";
    const data = useServer(ANSWER);
    /* A slider's Width switch, as its props. */
    const width = (name: string, usual = "page") => {
        const now = get(`width-${name}`) || usual;
        return { bleed: now !== "page", contain: now === "contained" };
    };

    useSlowPictures();

    return (
        <>
            {/* Demo only: how long the made-up server takes. */}
            <DemoWait />
            <LoadingLine />
            <PlusGuard />
            {withLenis && <SmoothScroll />}
            {withBar && <Bar />}

            {/* The skeleton: the page in .pg-bodyUp, the footer in .pg-bodyDown. What
                is fixed over the page stands outside it. */}
            <div className="pg-body">
                <div className="pg-bodyUp">
                    <main>
                        <header>
                            <h1>slider</h1>
                            <p>
                                Ready-made sliders on Swiper, set up from HTML attributes. Swiper comes inside the package — <code>Swiper {SWIPER_VERSION}</code> — so nothing loads it from another CDN.
                            </p>
                            <p>
                                The sliders are fetched after the page: grey until they are here, each the size it will be. Then each picture is grey until its own file is there — a slide&apos;s as it comes near.
                            </p>
                            <div className="switches">
                                <Row label="Smooth scroll">
                                    <Switch query={query} name="lenis" value="">with Lenis</Switch>
                                    <Switch query={query} name="lenis" value="0">without Lenis</Switch>
                                </Row>
                                <Row label="Scrollbar">
                                    <Switch query={query} name="bar" value="">our scrollbar</Switch>
                                    <Switch query={query} name="bar" value="0">the browser&apos;s</Switch>
                                </Row>
                            </div>
                            <SchemeSwitch />
                        </header>

                        <section>
                            <p className="label">1 · Banner</p>
                            <h2>One slide across: arrows, dots, moving by itself</h2>
                            <p><code>data-pg-slider="banner"</code> and Swiper's own markup inside. Every five seconds it moves on (<code>data-pg-slider-autoplay="5000"</code>); it holds under the mouse, while a key is in it, off screen and in a hidden tab. The button at the bottom right holds it until pressed again — with reduced motion it starts held. Arrow keys move it while it is on screen. <code>data-pg-slider-hover="go"</code>: on under the mouse too.</p>
                            <div className="switches">
                                <Row label="Width">
                                    <Switch query={query} name="width-banner" value="">in the page</Switch>
                                    <Switch query={query} name="width-banner" value="bleed">full bleed</Switch>
                                    <Switch query={query} name="width-banner" value="contained">full bleed, contained</Switch>
                                </Row>
                                <Row label="Dots">
                                    <Switch query={query} name="dots" value="">dynamic</Switch>
                                    <Switch query={query} name="dots" value="bullets">every one</Switch>
                                    <Switch query={query} name="dots" value="progress">progress bar</Switch>
                                    <Switch query={query} name="dots" value="fraction">2 / 3</Switch>
                                </Row>
                                <Row label="By itself">
                                    <Switch query={query} name="autoplay" value="">every 5 s</Switch>
                                    <Switch query={query} name="autoplay" value="off">no — waits for a hand</Switch>
                                </Row>
                                <Row label="Under the mouse">
                                    <Switch query={query} name="hover" value="">holds</Switch>
                                    <Switch query={query} name="hover" value="go">goes on</Switch>
                                </Row>
                                <Row label="At the end">
                                    <Switch query={query} name="loop" value="">round again</Switch>
                                    <Switch query={query} name="loop" value="off">stops</Switch>
                                </Row>
                            </div>
                            {data ? (
                                <Banner
                                    id="banner"
                                    first
                                    slides={data.BANNERS}
                                    dots={(get("dots") || "dynamic") as Dots}
                                    autoplay={get("autoplay") === "off" ? false : 5000}
                                    hover={get("hover") === "go" ? "go" : undefined}
                                    loop={get("loop") !== "off"}
                                    {...width("banner")}
                                />
                            ) : (
                                <BannerWaiting {...width("banner")} />
                            )}
                        </section>

                        <section>
                            <p className="label">2 · Backdrop</p>
                            <h2>The pictures move behind; the name and the buttons stay</h2>
                            <p><code>data-pg-slider="backdrop"</code>: one block of content — <code>data-pg-slider-content</code> — over every picture, and it sets the height. The pictures do not follow a finger or the mouse: what is on them is for pressing. A bar along the bottom shows where it is; <code>data-pg-slider-effect="fade"</code> fades one picture into the next.</p>
                            <div className="switches">
                                <Row label="Width">
                                    <Switch query={query} name="width-salon" value="">in the page</Switch>
                                    <Switch query={query} name="width-salon" value="bleed">full bleed</Switch>
                                    <Switch query={query} name="width-salon" value="contained">full bleed, contained</Switch>
                                </Row>
                                <Row label="From one to the next">
                                    <Switch query={query} name="effect" value="">slide</Switch>
                                    <Switch query={query} name="effect" value="fade">fade</Switch>
                                </Row>
                            </div>
                            {data ? (
                                <Backdrop pictures={data.SALON} effect={get("effect") === "fade" ? "fade" : "slide"} {...width("salon")}>
                                    <h2>Güzellik Salonu</h2>
                                    <div className="actions">
                                        <a href="tel:+905555555555">
                                            <svg viewBox="0 0 512 512" aria-hidden="true"><path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z" /></svg>
                                            Telephone: (0555) 555 55 55
                                        </a>
                                        <a href="https://wa.me/905555555555?text=Hello%2C%20I%20would%20like%20to%20make%20an%20appointment." target="_blank" rel="noopener">
                                            <svg viewBox="0 0 90 90" aria-hidden="true"><path fillRule="evenodd" d="M76.735 13.079C68.315 4.649 57.117.005 45.187 0 20.605 0 .599 20.005.589 44.594c-.003 7.86 2.05 15.532 5.953 22.296L.215 90l23.642-6.202c6.514 3.553 13.848 5.426 21.312 5.428h.018c24.579 0 44.587-20.007 44.597-44.597.005-11.916-4.629-23.12-13.049-31.55zM27.076 46.217c-.557-.744-4.55-6.042-4.55-11.527s2.879-8.181 3.9-9.296c1.021-1.115 2.229-1.394 2.972-1.394s1.487.007 2.136.039c.684.035 1.603-.26 2.507 1.913.929 2.231 3.157 7.717 3.436 8.274.279.558.464 1.208.093 1.952-.371.743-.557 1.208-1.114 1.859-.557.651-1.17 1.453-1.672 1.952-.558.556-1.139 1.159-.489 2.274.65 1.116 2.886 4.765 6.199 7.72 4.256 3.797 7.847 4.973 8.961 5.531 1.114.558 1.764.465 2.414-.279.65-.744 2.786-3.254 3.529-4.369.743-1.115 1.486-.929 2.507-.558 1.022.372 6.5 3.068 7.614 3.625 1.114.558 1.857.837 2.136 1.302.279.465.279 2.696-.65 5.29-.929 2.603-5.381 4.979-7.522 5.298-1.92.287-4.349.407-7.019-.442-1.618-.513-3.694-1.199-6.353-2.347-11.168-4.82-18.468-16.075-19.026-16.819z" /></svg>
                                            WhatsApp, around the clock
                                        </a>
                                        <a href="https://www.google.com/maps/search/?api=1&query=Empire+State+Building" target="_blank" rel="noopener">
                                            <svg viewBox="0 0 384 512" aria-hidden="true"><path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z" /></svg>
                                            Open in Google Maps
                                        </a>
                                    </div>
                                </Backdrop>
                            ) : (
                                <BackdropWaiting {...width("salon")} />
                            )}
                        </section>

                        <section>
                            <p className="label">3 · Side</p>
                            <h2>The words beside the pictures</h2>
                            <p><code>data-pg-slider="side"</code>: the words in <code>data-pg-slider-content</code>, the controls in <code>data-pg-slider-controls</code>. On a phone the picture comes first, the arrows and dots over it; from 64rem on, the words sit at the left with the controls in a row under them — one set of controls, moved by CSS. <code>--pg-slider-accent</code> colours them there.</p>
                            <div className="switches">
                                <Row label="Width">
                                    <Switch query={query} name="width-roses" value="">in the page</Switch>
                                    <Switch query={query} name="width-roses" value="bleed">full bleed</Switch>
                                    <Switch query={query} name="width-roses" value="contained">full bleed, contained</Switch>
                                </Row>
                            </div>
                            {data ? (
                                <Side pictures={data.ROSES} {...width("roses")}>
                                    <h2>Our contribution to renewable energy, sustainable production and quality products</h2>
                                    <p>
                                        Grown under glass warmed by the sun, picked by hand and on the way the same day — every stem from our own greenhouses, every box made to be used again.
                                    </p>
                                </Side>
                            ) : (
                                <SideWaiting {...width("roses")} />
                            )}
                        </section>

                        <section>
                            <p className="label">4 · Columns</p>
                            <h2>Columns flowing the other way from each other</h2>
                            <p><code>data-pg-slider="columns"</code>: every <code>.swiper</code> in <code>data-pg-slider-columns</code> is a column. The first goes down with two whole pictures at its middle, the next up with one, and so on; one clock moves them together, one toggle holds them. They move only by themselves — a finger, the wheel and the arrow keys stay the page's, to scroll past them.</p>
                            <div className="switches">
                                <Row label="Width">
                                    <Switch query={query} name="width-flow" value="">in the page</Switch>
                                    <Switch query={query} name="width-flow" value="bleed">full bleed</Switch>
                                    <Switch query={query} name="width-flow" value="contained">full bleed, contained</Switch>
                                </Row>
                            </div>
                            {data ? (
                                <Columns columns={data.FLOW} {...width("flow")}>
                                    <h2>More info</h2>
                                    <p>Every building in these pictures went up with our glass, our steel and our people — from the first drawing to the last pane.</p>
                                    <a className="more" href="#">
                                        Show more
                                    </a>
                                </Columns>
                            ) : (
                                <ColumnsWaiting {...width("flow")} />
                            )}
                        </section>

                        <section>
                            <p className="label">5 · Cards</p>
                            <h2>A row of cards</h2>
                            <p><code>data-pg-slider="cards"</code>: from 64rem on Swiper moves them, 5.5 across and more as the screen grows (<code>--pg-slider-cards</code>); a card wholly past the start is hidden so the row starts clean. Under 64rem Swiper is off: the row is the browser's own sideways scroll and the arrows go.</p>
                            <div className="switches">
                                <Row label="Width">
                                    <Switch query={query} name="width-shelf" value="page">in the page</Switch>
                                    <Switch query={query} name="width-shelf" value="">full bleed</Switch>
                                    <Switch query={query} name="width-shelf" value="contained">full bleed, contained</Switch>
                                </Row>
                            </div>
                            {data ? (
                                <CardRow title="Card items" all="#" cards={data.CARDS} {...width("shelf", "bleed")} />
                            ) : (
                                <CardRowWaiting title="Card items" all="#" {...width("shelf", "bleed")} />
                            )}
                        </section>

                        <section>
                            <p className="label">6 · Cards that grow</p>
                            <h2>Rows of cards that grow under the mouse</h2>
                            <p><code>data-pg-slider="cards"</code> with <code>data-pg-slider-grow</code>: whole 16 / 9 cards, 4 · 5 · 6 across as the screen grows (the second row one fewer, by <code>--pg-slider-cards</code>); one grows under the mouse. The arrows are in the <code>.swiper</code>, so they sit over the row's ends and come with the mouse. Under 64rem, as the row above: the browser's own scroll.</p>
                            <div className="switches">
                                <Row label="Width">
                                    <Switch query={query} name="width-arcade" value="page">in the page</Switch>
                                    <Switch query={query} name="width-arcade" value="">full bleed</Switch>
                                    <Switch query={query} name="width-arcade" value="contained">full bleed, contained</Switch>
                                </Row>
                            </div>
                            <div className={names("arcade", width("arcade", "bleed").bleed && "bleed")}>
                                {data ? (
                                    <GrowingCards className="apps" title="Applications" all="#" cards={data.APPS} />
                                ) : (
                                    <GrowingCardsWaiting className="apps" title="Applications" all="#" />
                                )}
                                {data ? (
                                    <GrowingCards className="devices" title="Devices" all="#" cards={data.DEVICES} />
                                ) : (
                                    <GrowingCardsWaiting className="devices" title="Devices" all="#" />
                                )}
                            </div>
                        </section>

                        <section>
                            <p className="label">7 · Hero</p>
                            <h2>Videos and words in step, a whole screen</h2>
                            <p><code>data-pg-slider="hero"</code>: the pictures' <code>.swiper</code> fills the screen (<code>100svh</code>); the words are a second <code>.swiper</code> — <code>data-pg-slider-text</code> — that fades with them, what carries <code>data-swiper-parallax</code> drifting. A video plays from its start while its slide is in sight, and waits on its poster when held, off screen or with reduced motion; a picture slowly comes closer. <code>data-pg-slider-dots="rings"</code> draws the time to the next slide.</p>
                            <p><code>data-pg-slider-films="end"</code>: a film's slide stays as long as the film, a picture's as long as <code>data-pg-slider-autoplay</code>; the next film is fetched while one plays. Each has a phone's film and cover and a wide screen's — from <code>48rem</code> on. The button that goes on down the page is <code>data-pg-slider-down</code>: <code>pill</code> or <code>mouse</code>.</p>
                            <div className="switches">
                                <Row label="Width">
                                    <Switch query={query} name="width-stage" value="page">in the page</Switch>
                                    <Switch query={query} name="width-stage" value="">full bleed</Switch>
                                    <Switch query={query} name="width-stage" value="contained">full bleed, contained</Switch>
                                </Row>
                                <Row label="Films">
                                    <Switch query={query} name="films" value="">to their end</Switch>
                                    <Switch query={query} name="films" value="time">6 s on every slide</Switch>
                                </Row>
                                <Row label="On down">
                                    <Switch query={query} name="down" value="">pill</Switch>
                                    <Switch query={query} name="down" value="mouse">mouse</Switch>
                                    <Switch query={query} name="down" value="none">none</Switch>
                                </Row>
                            </div>
                            {data ? (
                                <Hero scenes={data.SCENES} films={get("films") === "time" ? "time" : "end"} down={(get("down") || "pill") as "pill" | "mouse" | "none"} {...width("stage", "bleed")} />
                            ) : (
                                <HeroWaiting {...width("stage", "bleed")} />
                            )}
                        </section>

                        <section>
                            <p className="label">8 · Gallery</p>
                            <h2>A product's pictures, filtered by colour</h2>
                            <p><code>data-pg-slider="gallery"</code>: the big picture, and under it a second <code>.swiper</code> — <code>data-pg-slider-thumbs</code> — of small ones, pressed to show theirs; with a mouse, passing over one is enough. The one in sight comes to the row's middle, as far as the row goes. A round button, <code>data-pg-slider-filter="black"</code>, goes to the nearest slide with <code>data-pg-slider-tag="black"</code>, and the button of the slide in sight is the pressed one. With <code>data-pg-slider-filter-mode="only"</code> it leaves only those slides instead; the dots count only them. A picture with <code>data-pg-slider-zoom</code> opens whole in a dialog, the page still under it.</p>
                            <div className="switches">
                                <Row label="A colour pressed">
                                    <Switch query={query} name="filter" value="">goes to its picture</Switch>
                                    <Switch query={query} name="filter" value="only">leaves only its pictures</Switch>
                                </Row>
                            </div>
                            {data ? (
                                <Gallery shots={data.PRODUCT} colours={data.COLOURS} mode={get("filter") === "only" ? "only" : "go"}>
                                    <h3>Sheer knee-highs</h3>
                                    <p>Fine and soft, with a band that stays where it is put — black, nude or tan, in packs of three. Pick a colour to see its pictures.</p>
                                </Gallery>
                            ) : (
                                <GalleryWaiting>
                                    <Line as="h3" long="10em" />
                                    <Line lines={3} lines64={2} last="80%" />
                                </GalleryWaiting>
                            )}
                        </section>

                        <section>
                            <p className="label">9 · Gallery, small pictures at the side</p>
                            <h2>The same gallery, its small pictures in a column beside the big one</h2>
                            <p>One CSS variable moves them: <code>--pg-slider-thumbs-at: side</code> — here from 64rem, so on a phone they stay a row under the picture, as in 8. Beside it they are a column as tall as the big picture, moving up and down with it — the wheel scrolls them; round arrows sit on the picture and the dots go. The colours, the dialog and the rest are the gallery's own.</p>
                            {data ? (
                                <Gallery
                                    className="listing"
                                    shots={data.LISTING}
                                    colours={data.COLOURS}
                                    buy={
                                        <button type="button" className="buy">
                                            Add to basket
                                        </button>
                                    }
                                >
                                    <h3>Sheer knee-highs</h3>
                                    <p className="price">£12.00</p>
                                    <p>Fine and soft, with a band that stays where it is put — black, nude or tan, in packs of three.</p>
                                </Gallery>
                            ) : (
                                <GalleryWaiting className="listing" buy={<span className="buy" data-pg-skeleton="" />}>
                                    <Line as="h3" long="8.5em" />
                                    <Line className="price" long="3.5em" />
                                    <Line lines={2} lines48={1} lines64={3} last="60%" />
                                </GalleryWaiting>
                            )}
                        </section>

                        <section>
                            <p className="label">10 · Banner with small pictures</p>
                            <h2>A picture for each screen, the small ones under it</h2>
                            <p>A <code>data-pg-slider="banner"</code> with a second <code>.swiper</code> — <code>data-pg-slider-thumbs</code>, a small picture a slide, in the same order. From 64rem on they sit under it, round; the mouse passing over one shows its slide, a bar marks the one in sight, and the dots step aside. On a phone: the dots. The arrows and dots go in the big <code>.swiper</code>, so they sit on the picture.</p>
                            <p>Each slide is a <code>{"<picture>"}</code>: a 5 / 4 picture on a phone, a 1920 / 585 one from 64rem on — another crop, not the same one smaller — each in two sizes for the browser to choose from. <code>--pg-slider-ratio</code> follows it per screen, and <code>--pg-slider-height: auto</code> lets the box keep the ratio on a wide screen too.</p>
                            <div className="switches">
                                <Row label="Width">
                                    <Switch query={query} name="width-nursery" value="">in the page</Switch>
                                    <Switch query={query} name="width-nursery" value="bleed">full bleed</Switch>
                                    <Switch query={query} name="width-nursery" value="contained">full bleed, contained</Switch>
                                </Row>
                            </div>
                            {data ? (
                                <ShowcaseBanner shots={data.SHOWCASES} {...width("nursery")} />
                            ) : (
                                <ShowcaseBannerWaiting {...width("nursery")} />
                            )}
                        </section>

                        <section>
                            <p className="label">11 · Product cards with colours</p>
                            <h2>A watch, its colours under it</h2>
                            <p><code>data-pg-slider="variants"</code>: the photos of every colour in one <code>.swiper</code>, each slide's <code>data-pg-slider-tag</code> its colour, and under it a second one — <code>data-pg-slider-swatches</code> — a button a colour. The one pressed leaves only its photos; the code and the price with its tag show with it. The mouse moving across the photos goes through them — the bars at their foot say which — and back to the first as it leaves; a finger swipes. The colours stay under the mouse: one half hidden comes just whole, and the arrows at the row's ends go along a colour at a time while the mouse is on them; only a press changes the watch. Three across from 64rem, two on a phone.</p>
                            <div className="watches">
                                {data ? data.WATCHES.map((watch) => <VariantCard key={watch.name} {...watch} />) : SIX.map((i) => <VariantCardWaiting key={i} />)}
                            </div>
                        </section>

                        <section>
                            <p className="label">12 · Product cards with colours and sizes</p>
                            <h2>A colour, then a size</h2>
                            <p>The same <code>data-pg-slider="variants"</code>, the colours as dots: a <code>{'<span style="--pg-slider-colour: #000">'}</code> in each button instead of a photo. Each colour has its sizes — <code>data-pg-slider-sizes</code>, tagged with the colour like its photos — links to the product; a size sold out is <code>aria-disabled="true"</code>, faded and crossed. With a mouse they come over the photos' foot while it is on the card; on a phone they sit under the photos. <code>data-pg-slider-more="4"</code> on the colours: four show and a "+N" — pressed, the rest come down a line. Which sizes are sold out is made up for the example.</p>
                            <div className="outfits">
                                {data ? data.OUTFITS.map((outfit) => <OutfitCard key={outfit.name} {...outfit} />) : SIX.map((i) => <OutfitCardWaiting key={i} />)}
                            </div>
                        </section>
                    </main>
                </div>
                <div className="pg-bodyDown">
                    <footer className="foot">@plusguard/slider</footer>
                </div>
            </div>
        </>
    );
}

/* ---------- The example's own: the colour scheme, one for every example ---- */

function SchemeSwitch() {
    const [choice, setChoice] = useScheme();
    // Before the paint, not after it: no flash of the other one.
    useLayoutEffect(() => {
        const system = matchMedia("(prefers-color-scheme: dark)");
        const apply = () => {
            const dark = choice === "dark" || (choice === "system" && system.matches);
            document.documentElement.dataset.scheme = dark ? "dark" : "light";
        };
        apply();
        system.addEventListener("change", apply);
        return () => system.removeEventListener("change", apply);
    }, [choice]);
    return (
        <div className="scheme" role="group" aria-label="Colour scheme">
            {["system", "light", "dark"].map((c) => (
                <button key={c} type="button" aria-pressed={c === choice} onClick={() => setChoice(c)}>
                    {c[0].toUpperCase() + c.slice(1)}
                </button>
            ))}
        </div>
    );
}

function useScheme() {
    const value = useSyncExternalStore(
        listen,
        () => localStorage.getItem("pg-example-scheme") || "system",
        () => "system",
    );
    const set = (next: string) => {
        localStorage.setItem("pg-example-scheme", next);
        dispatchEvent(new Event("pg-example:kept"));
    };
    return [value, set] as const;
}
function listen(changed: () => void) {
    addEventListener("storage", changed);
    addEventListener("pg-example:kept", changed);
    return () => {
        removeEventListener("storage", changed);
        removeEventListener("pg-example:kept", changed);
    };
}
