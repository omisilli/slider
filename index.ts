/*
 * slider — ready-made sliders on Swiper, set up from HTML attributes.
 *
 *   <section data-pg-slider="banner" data-pg-slider-autoplay="5000" data-pg-slider-loop>
 *       <div class="swiper">                       Swiper's own markup:
 *           <div class="swiper-wrapper">           its classes, as its docs
 *               <div class="swiper-slide">…</div>  write them
 *           </div>
 *       </div>
 *       <button data-pg-slider-prev aria-label="Previous slide"></button>
 *       <button data-pg-slider-next aria-label="Next slide"></button>
 *       <div data-pg-slider-dots></div>
 *       <button data-pg-slider-toggle aria-label="Pause the slides"></button>
 *   </section>
 *
 * Swiper comes inside the package (vendor/swiper): nothing loads it from
 * another CDN, so a release and its Swiper are always the pair that was
 * tested together. Its version is SWIPER_VERSION.
 *
 * Types — the value of data-pg-slider:
 *   banner     one slide across, a picture and a line over it
 *   backdrop   the slides move behind one still block of content —
 *              data-pg-slider-content — the same over every picture;
 *              the content sets the height, and the slides do not follow
 *              a finger or the mouse: the buttons on it are for pressing
 *   side       the words — data-pg-slider-content — beside the pictures;
 *              the controls, in data-pg-slider-controls, over the picture
 *              on a phone and under the words from 62rem on
 *   cards      a row of cards, a part of the next one showing. From 62rem
 *              on Swiper moves them, the arrows wherever they are in the
 *              root; under it Swiper is off and the row is the browser's
 *              own sideways scroll, the arrows hidden. With
 *              data-pg-slider-grow: whole 16 / 9 cards that grow under
 *              the mouse, arrows put in the .swiper over the row's sides
 *   columns    columns of pictures flowing up and down, every other one
 *              the other way; two whole pictures at the first one's
 *              middle, one at the next one's, by turns; each .swiper in
 *              data-pg-slider-columns is a column, all held by one
 *              toggle. Only by themselves: no finger, mouse or keys —
 *              those are the page's, to scroll past them
 *   hero       a whole screen of pictures and videos, and the words over
 *              them in a second .swiper — data-pg-slider-text — that
 *              fades and moves with them (Swiper's controller and
 *              parallax: data-swiper-parallax on what should drift).
 *              The mouse does not hold it: it is all of the screen
 *   gallery    a product's pictures: a big one, the small ones under it —
 *              a .swiper with data-pg-slider-thumbs, a slide for each, in
 *              the same order — pressed to show theirs. Buttons with
 *              data-pg-slider-filter="black" leave only the slides that
 *              carry data-pg-slider-tag="black" (more than one, spaces
 *              between); ="" brings them all back. A link with
 *              data-pg-slider-zoom on a slide opens its href — and the
 *              others in sight — whole, in a dialog: the page stays still
 *              under it, keys and a finger move it. Never round: no loop
 *
 * A <video> in a slide plays — muted, from its start — while its slide is
 * the one in sight and the slider goes; held, off screen, in a hidden tab
 * or with reduced motion it waits on its poster. Any type.
 *
 * Settings, on the root:
 *   data-pg-slider-autoplay   ms on each slide; none: it waits for a hand.
 *                             It holds under the mouse, while a key is in
 *                             it, off screen and in a hidden tab; with
 *                             reduced motion it starts held
 *   data-pg-slider-loop       round and round
 *   data-pg-slider-speed      ms a move takes (default 600; 0 with
 *                             reduced motion)
 *   data-pg-slider-effect     slide (default) · fade: one picture fades
 *                             into the next
 *   data-pg-slider-paused     held — the toggle writes it, and so can a
 *                             React prop or pauseSlider()
 *
 * The controls, anywhere inside the root (a nested slider's are its own):
 *   data-pg-slider-prev / -next   buttons; empty, the package draws an arrow.
 *                                 Their aria-label is what a screen reader
 *                                 hears
 *   data-pg-slider-dots           a dot a slide; ="dynamic": only a few, the
 *                                 rest smaller · ="progress": a bar ·
 *                                 ="fraction": 2 / 5 · ="rings": a ring
 *                                 round each, the time to the next one
 *                                 drawn round the one in sight
 *   data-pg-slider-toggle         a button: holds and goes on —
 *                                 aria-pressed="true" while held. Moving
 *                                 by itself for more than five seconds, a
 *                                 slider should have one
 *
 * Swiper is given the keyboard (arrow keys while the slider is on screen)
 * and its accessibility module (carousel roles, "2 / 5" on each slide, a
 * live region). Images: loading="lazy" on the img; the next and previous
 * slides' load ahead.
 */
import Swiper from "./vendor/swiper/swiper.mjs";
import type { SwiperOptions } from "./vendor/swiper/swiper.mjs";

export { Swiper };
export type { SwiperOptions };

/** The Swiper inside — the one this release was tested with. */
export const SWIPER_VERSION = "14.5.0";

/** This package's version: kept in step with package.json. */
export const VERSION = "1.0.0";

const ROOT = "data-pg-slider";
const AUTOPLAY = "data-pg-slider-autoplay";
const LOOP = "data-pg-slider-loop";
const SPEED = "data-pg-slider-speed";
const EFFECT = "data-pg-slider-effect";
const PAUSED = "data-pg-slider-paused";
const READY = "data-pg-slider-ready";
const PREV = "data-pg-slider-prev";
const NEXT = "data-pg-slider-next";
const DOTS = "data-pg-slider-dots";
const TOGGLE = "data-pg-slider-toggle";
/* hero: the .swiper of words, moving with the pictures. */
const TEXT = "data-pg-slider-text";
/* gallery: the small pictures, the buttons that leave one kind, the kinds
   on a slide, and the link that opens a picture whole. */
const THUMBS = "data-pg-slider-thumbs";
const FILTER = "data-pg-slider-filter";
const TAG = "data-pg-slider-tag";
const ZOOM = "data-pg-slider-zoom";
const VIEWER = "data-pg-slider-viewer";

/* A ring dot: a dot inside, and round it the time to the next slide —
   --pg-slider-left, 1 to 0, written as autoplay runs. */
const RING =
    '<svg viewBox="0 0 28 28" aria-hidden="true" focusable="false"><circle data-pg-slider-ring-time cx="14" cy="14" r="12" pathLength="1"/><circle data-pg-slider-ring-dot cx="14" cy="14" r="6"/></svg>';
/* Written on a card wholly past the start edge — the sliver left in the
   padding is hidden, so the row starts clean. */
const OUT = "data-pg-slider-out";

/* cards: Swiper from 62rem on; under it, the browser's own scroll. */
const wide = typeof matchMedia === "undefined" ? null : matchMedia("(min-width: 62rem)");
const fits = (root: HTMLElement): boolean => root.getAttribute(ROOT) !== "cards" || !!wide?.matches;

/* Drawn into an empty arrow button — a chevron, pointing right; the prev
   button's is turned round in CSS. Taken out again when the slider goes. */
const ARROW =
    '<svg data-pg-slider-arrow viewBox="0 0 12 22" aria-hidden="true" focusable="false"><path d="M1 1l10 10L1 21" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CROSS =
    '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 2l12 12M14 2L2 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

type Slider = {
    root: HTMLElement;
    /* One, or a column each. */
    swipers: Swiper[];
    /* Columns: one clock moves them all — each its own autoplay, they
       drift apart as they are held and let go. */
    clock: { every: number; timer: ReturnType<typeof setTimeout> | null } | null;
    toggles: HTMLElement[];
    autoplay: boolean;
    /* Its videos may play: not held, on screen, in a shown tab. */
    going: boolean;
    under: boolean;
    focused: boolean;
    inSight: boolean;
    hidden: boolean;
    off: (() => void)[];
};

const sliders = new Map<HTMLElement, Slider>();
let live: object | null = null;

/* Only a slider's own: a nested slider keeps its controls. */
function own<T extends Element>(root: HTMLElement, selector: string): T[] {
    return [...root.querySelectorAll<T>(selector)].filter((el) => el.closest(`[${ROOT}]`) === root);
}

function number(root: HTMLElement, name: string, fallback: number): number {
    const value = root.getAttribute(name);
    if (value === null || value.trim() === "") return fallback;
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function label(el: HTMLElement | undefined, fallback: string): string {
    return el?.getAttribute("aria-label")?.trim() || fallback;
}

const motion = typeof matchMedia === "undefined" ? null : matchMedia("(prefers-reduced-motion: reduce)");
const reduced = (): boolean => !!motion?.matches;

/* The room between slides: --pg-slider-space on the .swiper, in px — so a
   media query can change it. Read again whenever Swiper measures. */
function space(container: HTMLElement): number {
    return parseFloat(getComputedStyle(container).getPropertyValue("--pg-slider-space")) || 0;
}

/* A column: up or down by itself, never by hand. Every one is centred;
   CSS moves every other one half a step down, so two pictures sit at its
   middle there and one at the next one's. */
function columnOptions(root: HTMLElement, container: HTMLElement): SwiperOptions {
    return {
        direction: "vertical",
        slidesPerView: "auto",
        spaceBetween: space(container),
        centeredSlides: true,
        loop: root.hasAttribute(LOOP),
        speed: reduced() ? 0 : number(root, SPEED, 600),
        allowTouchMove: false,
        keyboard: { enabled: false },
        lazyPreloadPrevNext: 2,
        a11y: {
            enabled: true,
            containerRoleDescriptionMessage: "carousel",
            itemRoleDescriptionMessage: "slide",
            slideLabelMessage: "{{index}} / {{slidesLength}}",
        },
        // Moved by the slider's own clock, all together: see tick().
        autoplay: false,
    };
}

/* Columns: every one moves on at the same moment — the first down, the
   next up, and so on — then waits out the move and the delay again. */
function tick(s: Slider): void {
    if (!s.clock) return;
    s.clock.timer = setTimeout(() => {
        s.swipers.forEach((swiper, i) => {
            if (swiper.destroyed) return;
            if (i % 2 === 0) swiper.slidePrev();
            else swiper.slideNext();
        });
        tick(s);
    }, s.clock.every + (s.swipers[0]?.params.speed as number));
}

/* A dot's name: the dots' aria-label, {{index}} filled in. */
const bulletMessage = (dots: HTMLElement | undefined): string =>
    dots?.getAttribute("aria-label")?.trim() || "Go to slide {{index}}";
const bulletLabel = (dots: HTMLElement | undefined, index: number): string =>
    bulletMessage(dots)
        .split("{{index}}")
        .join(String(index))
        .replace(/[&<>"]/g, (ch: string) => `&#${ch.charCodeAt(0)};`);

function optionsOf(root: HTMLElement): SwiperOptions {
    const prev = own<HTMLElement>(root, `[${PREV}]`)[0];
    const next = own<HTMLElement>(root, `[${NEXT}]`)[0];
    const dots = own<HTMLElement>(root, `[${DOTS}]`)[0];
    const kind = dots?.getAttribute(DOTS) ?? "";
    const delay = number(root, AUTOPLAY, 0);
    const type = root.getAttribute(ROOT);
    const fade = root.getAttribute(EFFECT) === "fade";
    // A backdrop is behind the content: a finger or the mouse is for the
    // buttons on it, never for the slides.
    const still = type === "backdrop";
    // cards: as many as CSS makes room for — --pg-slider-cards.
    const cards = type === "cards";

    return {
        slidesPerView: cards ? "auto" : 1,
        spaceBetween: space(own<HTMLElement>(root, ".swiper")[0] ?? root),
        // A gallery is never round: its filter takes slides out and in.
        loop: root.hasAttribute(LOOP) && type !== "gallery",
        speed: reduced() ? 0 : number(root, SPEED, 600),
        effect: fade && !cards ? "fade" : "slide",
        fadeEffect: { crossFade: true },
        allowTouchMove: !still,
        grabCursor: !still,
        lazyPreloadPrevNext: 1,
        keyboard: { enabled: true, onlyInViewport: true },
        a11y: {
            enabled: true,
            prevSlideMessage: label(prev, "Previous slide"),
            nextSlideMessage: label(next, "Next slide"),
            paginationBulletMessage: bulletMessage(dots),
            containerRoleDescriptionMessage: "carousel",
            itemRoleDescriptionMessage: "slide",
            slideLabelMessage: "{{index}} / {{slidesLength}}",
        },
        navigation: prev || next ? { prevEl: prev ?? null, nextEl: next ?? null } : false,
        pagination: dots
            ? {
                  el: dots,
                  clickable: kind !== "progress",
                  type: kind === "progress" ? "progressbar" : kind === "fraction" ? "fraction" : "bullets",
                  dynamicBullets: kind === "dynamic",
                  // Swiper names a dot only when it draws it: a ring is named here.
                  ...(kind === "rings"
                      ? {
                            renderBullet: (i: number, cls: string) =>
                                `<span class="${cls}" role="button" aria-label="${bulletLabel(dots, i + 1)}">${RING}</span>`,
                        }
                      : {}),
              }
            : false,
        // Started and held by this file, never by Swiper on its own: the
        // toggle, the mouse, a key inside, the screen and the tab all
        // have a say.
        autoplay: delay > 0 ? { delay, disableOnInteraction: false, pauseOnMouseEnter: false } : false,
    };
}

/* The videos of the slide in sight play while the slider goes, from their
   start when a slide comes; every other one waits. */
function films(s: Slider): void {
    const main = s.swipers[0];
    if (!main || main.destroyed) return;
    const active = main.slides[main.activeIndex];
    main.slides.forEach((slide) =>
        slide.querySelectorAll("video").forEach((video) => {
            if (slide === active && s.going) {
                video.muted = true;
                video.play().catch(() => {});
            } else video.pause();
        }),
    );
}

/* hero: the words — one at a time, fading; what carries
   data-swiper-parallax drifts as they change. Led by the pictures. */
function textOptions(root: HTMLElement): SwiperOptions {
    return {
        slidesPerView: 1,
        loop: root.hasAttribute(LOOP),
        speed: reduced() ? 0 : number(root, SPEED, 600),
        effect: "fade",
        fadeEffect: { crossFade: true },
        parallax: !reduced(),
        allowTouchMove: true,
        keyboard: { enabled: false },
        a11y: { enabled: false },
        autoplay: false,
    };
}

/* gallery: the small pictures — as many as fit, pressed to show theirs.
   Swiper's thumbs module marks the one in sight and keeps it in view. */
function thumbOptions(container: HTMLElement): SwiperOptions {
    return {
        slidesPerView: "auto",
        spaceBetween: space(container),
        speed: reduced() ? 0 : 300,
        watchSlidesProgress: true,
        keyboard: { enabled: false },
        a11y: { enabled: false },
        autoplay: false,
    };
}

/* Moving by itself, or held: the one place that decides. */
function settle(s: Slider): void {
    const held = s.root.hasAttribute(PAUSED);
    // With no autoplay there is no toggle: reduced motion keeps videos still.
    s.going = !held && s.inSight && !s.hidden && (s.autoplay || !reduced());
    films(s);
    if (!s.autoplay) return;
    s.toggles.forEach((b) => b.setAttribute("aria-pressed", String(held)));
    const go = !held && !s.under && !s.focused && s.inSight && !s.hidden;
    if (s.clock) {
        // Held: the moves under way end together; going on, a whole wait.
        if (go && s.clock.timer === null) tick(s);
        else if (!go && s.clock.timer !== null) {
            clearTimeout(s.clock.timer);
            s.clock.timer = null;
        }
        return;
    }
    s.swipers.forEach((swiper) => {
        // Only one given an autoplay: Swiper keeps { enabled: false } on the rest.
        if (swiper.destroyed || !(swiper.params.autoplay as { enabled?: boolean } | undefined)?.enabled) return;
        const ap = swiper.autoplay;
        if (go) {
            if (!ap.running) ap.start();
            else if (ap.paused) ap.resume();
        } else if (ap.running && !ap.paused) {
            if (held) ap.stop();
            else ap.pause();
        } else if (held && ap.running) ap.stop();
    });
}

function add(root: HTMLElement, sights: IntersectionObserver | null): void {
    const columns = root.getAttribute(ROOT) === "columns";
    const hero = root.getAttribute(ROOT) === "hero";
    const gallery = root.getAttribute(ROOT) === "gallery";
    const containers = root.classList.contains("swiper")
        ? [root]
        : own<HTMLElement>(root, ".swiper")
              .filter((c) => !c.hasAttribute(TEXT) && !c.hasAttribute(THUMBS))
              .slice(0, columns ? undefined : 1);
    if (!containers.length) return;
    // hero: the words' .swiper comes last, led by the pictures'.
    const text = hero ? own<HTMLElement>(root, `.swiper[${TEXT}]`)[0] : undefined;
    if (text) containers.push(text);
    const options = containers.map((c) =>
        columns ? columnOptions(root, c) : c === text ? textOptions(root) : optionsOf(root),
    );
    // gallery: the slides as written, before Swiper or the filter move them;
    // the small pictures first, for the big ones to be tied to.
    const slidesOf = (c: HTMLElement | undefined): HTMLElement[] =>
        c ? ([...(c.querySelector(".swiper-wrapper")?.children ?? [])] as HTMLElement[]) : [];
    const thumbsEl = gallery ? own<HTMLElement>(root, `.swiper[${THUMBS}]`)[0] : undefined;
    const pictures = gallery ? slidesOf(containers[0]) : [];
    const smalls = slidesOf(thumbsEl);
    let thumbs: Swiper | undefined;
    if (thumbsEl) {
        // The dots and the arrows say the same to a screen reader and a key.
        thumbsEl.setAttribute("aria-hidden", "true");
        thumbs = new Swiper(thumbsEl, thumbOptions(thumbsEl));
        thumbs.on("beforeResize", () => {
            thumbs!.params.spaceBetween = space(thumbsEl);
        });
        options[0].thumbs = { swiper: thumbs, autoScrollOffset: 1 };
    }
    const delay = number(root, AUTOPLAY, 0);
    const autoplay = columns ? delay > 0 : !!options[0].autoplay;
    // Reduced motion: it starts held, its toggle there to go on.
    if (autoplay && reduced() && !root.hasAttribute(PAUSED)) root.setAttribute(PAUSED, "");
    const drawn: Element[] = [];
    own<HTMLElement>(root, `[${PREV}], [${NEXT}]`).forEach((b) => {
        if (b.children.length || b.textContent?.trim()) return;
        b.insertAdjacentHTML("beforeend", ARROW);
        drawn.push(b.lastElementChild!);
    });
    const swipers = containers.map((container, i) => {
        const swiper = new Swiper(container, options[i]);
        // Swiper starts the autoplay itself on init; settle() decides.
        if (options[i].autoplay) swiper.autoplay.stop();
        // The room between slides may change with the screen: read it
        // again as Swiper measures.
        swiper.on("beforeResize", () => {
            swiper.params.spaceBetween = space(container);
        });
        return swiper;
    });
    if (thumbs) swipers.push(thumbs);

    const s: Slider = {
        root,
        swipers,
        clock: columns && autoplay ? { every: delay, timer: null } : null,
        toggles: own<HTMLElement>(root, `[${TOGGLE}]`),
        autoplay,
        going: false,
        under: false,
        focused: false,
        inSight: !sights,
        hidden: document.hidden,
        off: [
            () => drawn.forEach((el) => el.remove()),
            () => thumbsEl?.removeAttribute("aria-hidden"),
        ],
    };
    sliders.set(root, s);

    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
        el.addEventListener(type, fn);
        s.off.push(() => el.removeEventListener(type, fn));
    };

    s.toggles.forEach((b) => {
        b.hidden = !autoplay;
        on(b, "click", () => {
            if (root.hasAttribute(PAUSED)) root.removeAttribute(PAUSED);
            else root.setAttribute(PAUSED, "");
        });
    });
    // Under the mouse — a mouse, not a finger that has just let go. Not
    // columns: nothing on them to read, and the wheel turned over them is
    // the page's scroll, which must not stop them.
    on(root, "pointerenter", (e) => {
        if (e.pointerType !== "mouse" || columns || hero) return;
        s.under = true;
        settle(s);
    });
    on(root, "pointerleave", (e) => {
        if (e.pointerType !== "mouse") return;
        s.under = false;
        settle(s);
    });
    // A key inside: it holds, so a link on a slide can be read and pressed.
    // The toggle itself does not count — pressing it is what decides.
    on(root, "focusin", (e) => {
        s.focused = !(e.target as HTMLElement).hasAttribute(TOGGLE);
        settle(s);
    });
    on(root, "focusout", (e) => {
        const to = e.relatedTarget as Node | null;
        if (to && root.contains(to)) return;
        s.focused = false;
        settle(s);
    });

    if (root.getAttribute(ROOT) === "cards") swipers.forEach((swiper) => edge(swiper, s));

    // A slide comes: its videos from the start.
    const main = swipers[0];
    if (!columns) {
        main.on("slideChange", () => {
            main.slides[main.activeIndex]?.querySelectorAll("video").forEach((video) => {
                video.currentTime = 0;
            });
            films(s);
        });
    }
    // Ring dots: the time to the next slide, for CSS to draw.
    if (own<HTMLElement>(root, `[${DOTS}="rings"]`).length) {
        main.on("autoplayTimeLeft", (_sw, _ms, left) => {
            root.style.setProperty("--pg-slider-left", String(left));
        });
        s.off.push(() => root.style.removeProperty("--pg-slider-left"));
    }
    // hero: the words move with the pictures, and the ones out of sight
    // can be neither read aloud nor reached by a key.
    if (text) {
        const words = swipers[swipers.length - 1];
        main.controller.control = words;
        words.controller.control = main;
        const quiet = (): void => {
            words.slides.forEach((slide, i) => {
                slide.inert = i !== words.activeIndex;
            });
        };
        words.on("slideChange", quiet);
        quiet();
        s.off.push(() => words.slides.forEach((slide) => (slide.inert = false)));
    }

    if (gallery) {
        sift(root, main, thumbs, pictures, smalls, on, s);
        zoomOf(root, main, on);
    }

    sights?.observe(root);
    root.setAttribute(READY, "");
    settle(s);
}

/* cards: hide a card once it is wholly past the start edge, show it again
   as one coming back starts to move in. Hidden when a move ends, not as it
   starts — the card leaves in sight, as in the row. */
function edge(swiper: Swiper, s: Slider): void {
    const mark = (hide: boolean): void => {
        const at = swiper.translate;
        swiper.slides.forEach((slide, i) => {
            const out = (swiper.slidesGrid[i] ?? 0) + (swiper.slidesSizesGrid[i] ?? 0) + at <= 0.5;
            if (!out) slide.removeAttribute(OUT);
            else if (hide) slide.setAttribute(OUT, "");
        });
    };
    swiper.on("setTranslate", () => mark(false));
    swiper.on("transitionEnd", () => mark(true));
    swiper.on("resize", () => mark(true));
    mark(true);
    s.off.push(() => swiper.slides.forEach((slide) => slide.removeAttribute(OUT)));
}

type On = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => void;

/* gallery: a button leaves only the slides of its kind — and their small
   pictures — taken out of Swiper and put back, so the dots count only
   those in sight. The one pressed at the start is shown from the start. */
function sift(
    root: HTMLElement,
    main: Swiper,
    thumbs: Swiper | undefined,
    pictures: HTMLElement[],
    smalls: HTMLElement[],
    on: On,
    s: Slider,
): void {
    const buttons = own<HTMLElement>(root, `[${FILTER}]`);
    if (!buttons.length) return;
    const place = (indexes: number[]): void => {
        // The small ones first: the big ones, as they change, mark theirs.
        if (thumbs) {
            thumbs.removeAllSlides();
            thumbs.appendSlide(indexes.map((i) => smalls[i]).filter(Boolean));
            thumbs.slideTo(0, 0);
        }
        main.removeAllSlides();
        main.appendSlide(indexes.map((i) => pictures[i]));
        main.slideTo(0, 0);
        if (thumbs) main.thumbs.update(true);
    };
    const every = pictures.map((_, i) => i);
    const show = (button: HTMLElement): void => {
        const kind = (button.getAttribute(FILTER) ?? "").trim();
        const kept = kind ? every.filter((i) => (pictures[i].getAttribute(TAG) ?? "").split(/\s+/).includes(kind)) : every;
        // A kind with no picture: all of them, never an empty gallery.
        place(kept.length ? kept : every);
        buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    };
    buttons.forEach((b) => {
        if (b.tagName === "BUTTON" && !b.getAttribute("type")) b.setAttribute("type", "button");
        on(b, "click", () => show(b));
    });
    const pressed = buttons.find((b) => b.getAttribute("aria-pressed") === "true");
    if (pressed) show(pressed);
    else buttons.forEach((b) => b.setAttribute("aria-pressed", String(!(b.getAttribute(FILTER) ?? "").trim())));
    // Going: every slide back where it was written.
    s.off.push(() => {
        if (!main.destroyed) place(every);
    });
}

/* gallery: the dialog the pictures open in, whole — one for the page,
   built the first time, its slides the pictures in sight. */
let viewer: HTMLDialogElement | null = null;
let shown: Swiper | null = null;
let backTo: ((index: number) => void) | null = null;
/* Swiper's keys listen on the whole page: while the dialog is open, the
   sliders under it are given none. */
let keysOff: Swiper[] = [];

function viewerOf(): HTMLDialogElement {
    if (viewer?.isConnected) return viewer;
    const dialog = document.createElement("dialog");
    dialog.setAttribute(VIEWER, "");
    // Lenis leaves the wheel to it; CSS keeps the page still under it.
    dialog.setAttribute("data-lenis-prevent", "");
    dialog.innerHTML = `<div class="swiper"><div class="swiper-wrapper"></div></div><p data-pg-slider-viewer-count aria-hidden="true"></p><button type="button" data-pg-slider-viewer-close>${CROSS}</button><button type="button" data-pg-slider-viewer-prev>${ARROW}</button><button type="button" data-pg-slider-viewer-next>${ARROW}</button>`;
    dialog.querySelector("[data-pg-slider-viewer-close]")!.addEventListener("click", () => dialog.close());
    // A press beside the picture closes it — not the end of a drag.
    dialog.addEventListener("click", (e) => {
        if ((e.target as Element).classList.contains("swiper-slide") && shown?.allowClick !== false) dialog.close();
    });
    dialog.addEventListener("close", () => {
        const at = shown && !shown.destroyed ? shown.activeIndex : -1;
        shown?.destroy(true, true);
        shown = null;
        dialog.querySelector(".swiper-wrapper")!.replaceChildren();
        if (at >= 0) backTo?.(at);
        backTo = null;
        keysOff.forEach((swiper) => {
            if (!swiper.destroyed) swiper.keyboard.enable();
        });
        keysOff = [];
    });
    document.body.append(dialog);
    viewer = dialog;
    return dialog;
}

function zoomOf(root: HTMLElement, main: Swiper, on: On): void {
    const prev = own<HTMLElement>(root, `[${PREV}]`)[0];
    const next = own<HTMLElement>(root, `[${NEXT}]`)[0];
    on(root, "click", (e) => {
        const link = (e.target as Element).closest<HTMLAnchorElement>(`a[${ZOOM}]`);
        if (!link || !root.contains(link) || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const links = main.slides
            .map((slide) => slide.querySelector<HTMLAnchorElement>(`a[${ZOOM}]`))
            .filter((a): a is HTMLAnchorElement => !!a);
        const start = Math.max(0, links.indexOf(link));
        const dialog = viewerOf();
        dialog.setAttribute("aria-label", link.getAttribute(ZOOM)?.trim() || "Pictures");
        const close = dialog.querySelector<HTMLElement>("[data-pg-slider-viewer-close]")!;
        close.setAttribute("aria-label", root.getAttribute("data-pg-slider-close")?.trim() || "Close");
        const back = dialog.querySelector<HTMLElement>("[data-pg-slider-viewer-prev]")!;
        const forth = dialog.querySelector<HTMLElement>("[data-pg-slider-viewer-next]")!;
        back.setAttribute("aria-label", label(prev, "Previous slide"));
        forth.setAttribute("aria-label", label(next, "Next slide"));
        dialog.querySelector(".swiper-wrapper")!.replaceChildren(
            ...links.map((a) => {
                const slide = document.createElement("div");
                slide.className = "swiper-slide";
                const box = document.createElement("div");
                box.className = "pg-imageGroup";
                const img = document.createElement("img");
                img.src = a.href;
                img.alt = a.querySelector("img")?.alt ?? "";
                img.loading = "lazy";
                img.decoding = "async";
                box.append(img);
                slide.append(box);
                return slide;
            }),
        );
        dialog.showModal();
        keysOff = [...sliders.values()].flatMap((sl) => sl.swipers).filter((sw) => !sw.destroyed && sw.keyboard?.enabled);
        keysOff.forEach((sw) => sw.keyboard.disable());
        shown = new Swiper(dialog.querySelector<HTMLElement>(".swiper")!, {
            initialSlide: start,
            spaceBetween: 24,
            speed: reduced() ? 0 : 400,
            lazyPreloadPrevNext: 1,
            keyboard: { enabled: true },
            navigation: { prevEl: back, nextEl: forth },
            pagination: { el: dialog.querySelector("[data-pg-slider-viewer-count]"), type: "fraction" },
            a11y: {
                enabled: true,
                prevSlideMessage: label(back, "Previous slide"),
                nextSlideMessage: label(forth, "Next slide"),
                containerRoleDescriptionMessage: "carousel",
                itemRoleDescriptionMessage: "slide",
                slideLabelMessage: "{{index}} / {{slidesLength}}",
            },
        });
        // Closed: the gallery shows the picture last looked at, and a key
        // goes on from its link.
        backTo = (index) => {
            if (main.destroyed) return;
            main.slideTo(index, 0);
            main.slides[index]?.querySelector<HTMLElement>(`a[${ZOOM}]`)?.focus({ preventScroll: true });
        };
    });
}

function remove(s: Slider): void {
    if (s.clock?.timer != null) clearTimeout(s.clock.timer);
    s.off.forEach((fn) => fn());
    s.swipers.forEach((swiper) => {
        if (!swiper.destroyed) swiper.destroy(true, true);
    });
    s.root.removeAttribute(READY);
    sliders.delete(s.root);
}

function rootsOf(target: Element | string): HTMLElement[] {
    const el = typeof target === "string" ? document.getElementById(target) : target;
    if (!el) return [];
    if (el.hasAttribute(ROOT)) return [el as HTMLElement];
    return [...el.querySelectorAll<HTMLElement>(`[${ROOT}]`)];
}

/** The Swiper behind a slider — a root, or its id — for anything else Swiper can do. Columns: the first column's. */
export function getSlider(target: Element | string): Swiper | undefined {
    return getSliders(target)[0];
}

/** Every Swiper behind a slider: one, or a column each. */
export function getSliders(target: Element | string): Swiper[] {
    const root = rootsOf(target)[0];
    return root ? (sliders.get(root)?.swipers ?? []) : [];
}

/* Hold, or go on, from code — the same as its toggle: it is written on the
   root as data-pg-slider-paused, which is all a React prop needs to do too. */
export function pauseSlider(target: Element | string): void {
    rootsOf(target).forEach((root) => root.setAttribute(PAUSED, ""));
}
export function playSlider(target: Element | string): void {
    rootsOf(target).forEach((root) => root.removeAttribute(PAUSED));
}

/**
 * Start every slider on the page, and those rendered later — a route
 * change, a list that arrives; one taken away is destroyed. Returns the
 * cleanup for a React effect. Only the newest call answers.
 */
export function initSlider(): () => void {
    if (typeof document === "undefined") return () => {};
    const self = {};
    live = self;

    const sights =
        typeof IntersectionObserver === "undefined"
            ? null
            : new IntersectionObserver((entries) => {
                  entries.forEach((entry) => {
                      const s = sliders.get(entry.target as HTMLElement);
                      if (!s) return;
                      s.inSight = entry.isIntersecting;
                      settle(s);
                  });
              });

    const scan = (): void => {
        sliders.forEach((s) => {
            if (!s.root.isConnected || !fits(s.root)) remove(s);
        });
        document.querySelectorAll<HTMLElement>(`[${ROOT}]`).forEach((root) => {
            if (!sliders.has(root) && fits(root)) add(root, sights);
        });
    };

    let pending = 0;
    const mo = new MutationObserver((records) => {
        records.forEach((r) => {
            if (r.type !== "attributes") return;
            const s = sliders.get(r.target as HTMLElement);
            if (s) settle(s);
        });
        // Swiper moves its own slides and dots: only a slider coming or
        // going needs a look, once a frame.
        if (pending || !records.some((r) => r.type === "childList")) return;
        pending = requestAnimationFrame(() => {
            pending = 0;
            if (live === self) scan();
        });
    });
    mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: [PAUSED] });

    const visibility = (): void => {
        sliders.forEach((s) => {
            s.hidden = document.hidden;
            settle(s);
        });
    };
    document.addEventListener("visibilitychange", visibility);

    // Reduced motion asked for now: every slider stops moving by itself
    // and moves at once; asked no more, the speed comes back.
    const motionChange = (): void => {
        sliders.forEach((s) => {
            s.swipers.forEach((swiper) => {
                swiper.params.speed = reduced() ? 0 : number(s.root, SPEED, 600);
            });
            if (reduced()) s.root.setAttribute(PAUSED, "");
        });
    };
    motion?.addEventListener("change", motionChange);

    // cards: across 62rem, Swiper comes on or goes.
    wide?.addEventListener("change", scan);

    scan();

    return () => {
        if (live !== self) return;
        live = null;
        mo.disconnect();
        sights?.disconnect();
        cancelAnimationFrame(pending);
        document.removeEventListener("visibilitychange", visibility);
        motion?.removeEventListener("change", motionChange);
        wide?.removeEventListener("change", scan);
        sliders.forEach(remove);
    };
}
