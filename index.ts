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
 *   banner     one slide across, a picture and a line over it. With a
 *              .swiper of data-pg-slider-thumbs — a small picture a slide,
 *              in the same order — those sit under it from 64rem on, the
 *              mouse passing over one shows its slide, and the dots step
 *              aside; on a phone the dots. Its arrows and dots then go in
 *              the big .swiper, so they sit on the picture. A <picture>
 *              gives each screen its own: --pg-slider-ratio per screen,
 *              and --pg-slider-height: auto from 64rem on, keep the box
 *              the picture's shape
 *   backdrop   the slides move behind one still block of content —
 *              data-pg-slider-content — the same over every picture;
 *              the content sets the height, and the slides do not follow
 *              a finger or the mouse: the buttons on it are for pressing
 *   side       the words — data-pg-slider-content — beside the pictures;
 *              the controls, in data-pg-slider-controls, over the picture
 *              on a phone and under the words from 64rem on
 *   cards      a row of cards, a part of the next one showing. From 64rem
 *              on Swiper moves them, the arrows wherever they are in the
 *              root; under it Swiper is off and the row is the browser's
 *              own sideways scroll, the arrows hidden. Two fingers
 *              sideways on a trackpad — or the wheel with Shift — move it
 *              on either; up and down stays the page's. With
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
 *              the same order — pressed, or with the mouse only passed
 *              over, to show theirs; the one in sight comes to their
 *              middle, as far as the row goes. Buttons with
 *              data-pg-slider-filter="black" go to the nearest slide that
 *              carries data-pg-slider-tag="black" (more than one, spaces
 *              between), ="" to the first; the button of the slide in
 *              sight is the pressed one. data-pg-slider-filter-mode=
 *              "only" on the root: a button leaves only its slides
 *              instead, ="" brings them all back. A link with
 *              data-pg-slider-zoom on a slide opens its href — and the
 *              others in sight — whole, in a dialog: the page stays still
 *              under it, keys and a finger move it. Never round: no loop
 *   variants   a product card, its colours under it: the big .swiper
 *              holds every colour's photos, each slide's
 *              data-pg-slider-tag its colour; a .swiper of
 *              data-pg-slider-swatches holds a button a colour —
 *              data-pg-slider-filter="red" — and the one pressed leaves
 *              only its photos. Anything else in the card with a
 *              data-pg-slider-tag — a code, a price, a link — shows only
 *              for its colour. The mouse moving across the photos goes
 *              through them, with bars along their foot, back to the
 *              first as it leaves; a finger swipes. The mouse moving
 *              along the colours slides them, no press needed; only a
 *              press changes the colour. A colour button may hold a
 *              small photo or a dot of its colour (--pg-slider-colour on a
 *              span). data-pg-slider-more="4" on the colours: four show,
 *              a "+N" shows the rest, the row growing down a line — no
 *              Swiper for that row then. data-pg-slider-sizes
 *              — tagged with a colour too — holds that colour's sizes,
 *              links to the product, one sold out aria-disabled="true":
 *              over the photos' foot while the mouse is on the card, under
 *              them on a phone. Many cards on a page: the arrow keys are
 *              left to the page. Never round: no loop
 *
 * A <video> in a slide plays — muted, from its start — while its slide is
 * the one in sight and the slider goes; held, off screen, in a hidden tab
 * or with reduced motion it waits on its poster. Any type. The film of a
 * slide that leaves plays on until it is out of sight, and the next slide's
 * is fetched once the one in sight has all it needs (not with the browser's
 * data saver). A phone's film and a wide screen's: <source media> in the
 * <video>; their covers: a <picture> just before it — the film comes over
 * it once it plays. Its turn come and not there yet, it carries
 * data-pg-slider-loading until it plays: for a shine over its cover, say.
 *
 * Waiting for its slides: aria-busy="true" on the root. A stand-in — empty
 * boxes in the slides — is laid out by index.css as the slider it is and
 * not started; taken away, or the real one put in its place, it starts.
 *
 * Settings, on the root:
 *   data-pg-slider-autoplay   ms on each slide; none: it waits for a hand.
 *                             It holds under the mouse, while a key is in
 *                             it, off screen and in a hidden tab; with
 *                             reduced motion it starts held. One slide's
 *                             own: data-swiper-autoplay="3000" on it
 *   data-pg-slider-hover      go: it goes on under the mouse — the toggle,
 *                             a key in it and the rest still hold it
 *   data-pg-slider-films      end: a slide with a film stays until the film
 *                             has run — the next one is in as it ends; a
 *                             picture, the autoplay's ms. A film that
 *                             cannot play: those ms too. Without: the ms
 *                             on every slide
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
 *   data-pg-slider-down           a button, or a link to #an-id: the page
 *                                 glides on to what comes after the slider,
 *                                 or to that element. ="pill": a tall round
 *                                 button at the right · ="mouse": a mouse at
 *                                 the foot, in the middle. With data-pg-anchor
 *                                 on it too, the anchor package moves the page
 *
 * Screen widths are Tailwind's: sm 40rem, md 48rem, lg 64rem, xl 80rem,
 * 2xl 96rem.
 *
 * Swiper is given the keyboard (arrow keys: the slider last used, or the
 * largest on screen; none under an open layer) and its accessibility module (carousel roles, "2 / 5" on each slide, a
 * live region). Images: loading="lazy" on the img; the next and previous
 * slides' load ahead — once the slider is a screen away or nearer.
 */
import Swiper from "./vendor/swiper/swiper.mjs";
import type { SwiperOptions } from "./vendor/swiper/swiper.mjs";

export { Swiper };
export type { SwiperOptions };

/** The Swiper inside — the one this release was tested with. */
export const SWIPER_VERSION = "14.5.0";

/** This package's version: kept in step with package.json. */
export const VERSION = "1.6.0";

const ROOT = "data-pg-slider";
/* aria-busy="true" on a root: a stand-in, waiting for its slides. Laid out
   as the slider it is, and left alone until it says so no more. */
const BUSY = "aria-busy";
const AUTOPLAY = "data-pg-slider-autoplay";
const LOOP = "data-pg-slider-loop";
const SPEED = "data-pg-slider-speed";
const EFFECT = "data-pg-slider-effect";
const PAUSED = "data-pg-slider-paused";
/* go: the mouse on it does not hold it. */
const HOVER = "data-pg-slider-hover";
const READY = "data-pg-slider-ready";
const PREV = "data-pg-slider-prev";
const NEXT = "data-pg-slider-next";
const DOTS = "data-pg-slider-dots";
const TOGGLE = "data-pg-slider-toggle";
const DOWN = "data-pg-slider-down";
/* end: a film slide stays as long as its film. */
const FILMS = "data-pg-slider-films";
/* Written on a film once it plays: it comes over the cover under it. */
const PLAYING = "data-pg-slider-playing";
/* Written on a film that is to play and is not there yet, until it plays. */
const LOADING = "data-pg-slider-loading";
/* A film stopped short in the middle is loading only after this long. */
const STALL_MS = 300;
/* hero: the .swiper of words, moving with the pictures. */
const TEXT = "data-pg-slider-text";
/* gallery: the small pictures, the buttons that leave one kind, the kinds
   on a slide, and the link that opens a picture whole. */
const THUMBS = "data-pg-slider-thumbs";
/* gallery: where the small pictures are — "side", a column beside the big
   one — written from --pg-slider-thumbs-at, a screen's choice. */
const AT = "data-pg-slider-thumbs-at";
const FILTER = "data-pg-slider-filter";
/* go (default): a button goes to its kind's nearest slide · only: it
   leaves only its kind's slides. */
const MODE = "data-pg-slider-filter-mode";
const TAG = "data-pg-slider-tag";
/* variants: the row of colour buttons under a product card. */
const SWATCHES = "data-pg-slider-swatches";
/* variants: a colour's sizes, over the photos' foot — links to the product. */
const SIZES = "data-pg-slider-sizes";
/* variants: on the colours, how many show at first; a "+N" button shows
   the rest, the row growing down a line. */
const MORE = "data-pg-slider-more";
/* Its words for a screen reader; {n} is the count. */
const MORE_LABEL = "data-pg-slider-more-label";
const ZOOM = "data-pg-slider-zoom";
const VIEWER = "data-pg-slider-viewer";

/* A ring dot: a dot inside, and round it the time to the next slide —
   --pg-slider-left, 1 to 0, written as autoplay runs. */
const RING =
    '<svg viewBox="0 0 28 28" aria-hidden="true" focusable="false"><circle data-pg-slider-ring-time cx="14" cy="14" r="12" pathLength="1"/><circle data-pg-slider-ring-dot cx="14" cy="14" r="6"/></svg>';
/* Written on a card wholly past the start edge — the sliver left in the
   padding is hidden, so the row starts clean. */
const OUT = "data-pg-slider-out";

/* cards: Swiper from 64rem on; under it, the browser's own scroll. */
const wide = typeof matchMedia === "undefined" ? null : matchMedia("(min-width: 64rem)");
const fits = (root: HTMLElement): boolean => root.getAttribute(ROOT) !== "cards" || !!wide?.matches;

/* Drawn into an empty arrow button — a chevron, pointing right; the prev
   button's is turned round in CSS. Taken out again when the slider goes. */
const ARROW =
    '<svg data-pg-slider-arrow viewBox="0 0 12 22" aria-hidden="true" focusable="false"><path d="M1 1l10 10L1 21" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* The chevron at the foot of data-pg-slider-down="mouse". */
const DOWN_ARROW =
    '<svg viewBox="0 0 8.239 5" aria-hidden="true" focusable="false"><path transform="translate(-5.656 -123.495)" fill="currentColor" d="M9.456,128.363,5.789,124.7a.453.453,0,0,1,0-.64l.428-.428a.453.453,0,0,1,.64,0l2.92,2.906,2.92-2.906a.453.453,0,0,1,.64,0l.428.428a.453.453,0,0,1,0,.64L10.1,128.363a.453.453,0,0,1-.64,0Z"/></svg>';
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
    /* Ring dots: the time left is written for them. */
    rings: boolean;
    /* The slide in sight, and those still on their way out of it. */
    shown: HTMLElement | undefined;
    out: Set<HTMLElement>;
    /* data-pg-slider-films="end": the film that says when to move on. */
    lead: HTMLVideoElement | null;
    frame: number;
    /* Where the leading film was last seen to move, and when. */
    at: number;
    since: number;
    off: (() => void)[];
};

/* Films the browser would not play — low power, a lost file. */
const failed = new WeakSet<HTMLVideoElement>();
/* A film's own loop, before this file set it. */
const loops = new WeakMap<HTMLVideoElement, boolean>();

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
        // The neighbours to fetch: near() asks for them.
        lazyPreloadPrevNext: 0,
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

/* Columns, round: Swiper's loop copies nothing — it carries slides from
   one end to the other, so it needs those in sight and as many again
   half over. Too few, and the package copies the column's slides, whole
   rounds, before Swiper starts; the copies are hidden from screen readers
   and the Tab key, and go with the slider. */
function fill(container: HTMLElement): HTMLElement[] {
    const wrapper = container.querySelector<HTMLElement>(".swiper-wrapper");
    const slides = wrapper ? ([...wrapper.children] as HTMLElement[]) : [];
    const first = slides[0];
    if (!wrapper || !first) return [];
    const gap = space(container);
    // Before Swiper, a slide is stretched to the column: its picture's
    // box is a slide's height.
    const step = (first.firstElementChild ?? first).getBoundingClientRect().height + gap;
    if (step <= gap) return [];
    // In sight, centred: odd, one more on the way in — and one to spare
    // for a taller column after a resize.
    let inSight = Math.ceil((container.getBoundingClientRect().height + gap) / step);
    if (inSight % 2 === 0) inSight += 1;
    const need = inSight + Math.ceil(inSight / 2) + 1;
    const copies: HTMLElement[] = [];
    while (slides.length + copies.length < need) {
        slides.forEach((slide) => {
            const copy = slide.cloneNode(true) as HTMLElement;
            copy.setAttribute("aria-hidden", "true");
            copy.inert = true;
            copy.removeAttribute("id");
            copies.push(copy);
        });
    }
    wrapper.append(...copies);
    return copies;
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
    // variants: a card among many — the mouse goes through the photos
    // by moving, never by dragging, and the arrow keys stay the page's.
    const card = type === "variants";

    return {
        slidesPerView: cards ? "auto" : 1,
        spaceBetween: space(own<HTMLElement>(root, ".swiper")[0] ?? root),
        // A gallery is never round: its filter takes slides out and in.
        loop: root.hasAttribute(LOOP) && type !== "gallery" && !card,
        speed: reduced() ? 0 : number(root, SPEED, 600),
        effect: fade && !cards ? "fade" : "slide",
        fadeEffect: { crossFade: true },
        allowTouchMove: !still,
        simulateTouch: !card,
        grabCursor: !still && !card,
        // The neighbours to fetch: near() asks for them.
        lazyPreloadPrevNext: 0,
        keyboard: { enabled: !card, onlyInViewport: true },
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

const videosOf = (el: Element | undefined): HTMLVideoElement[] => (el ? [...el.querySelectorAll("video")] : []);

/* The film that says when to move on — its slide stays as long as it runs —
   or null: the clock does. */
function leading(s: Slider, slide: HTMLElement | undefined): HTMLVideoElement | null {
    if (!s.autoplay || s.clock || s.root.getAttribute(FILMS) !== "end") return null;
    // Alone, or given its own time: round and round.
    if (!slide || s.swipers[0].slides.length < 2 || slide.hasAttribute("data-swiper-autoplay")) return null;
    const film = videosOf(slide)[0];
    return film && !failed.has(film) ? film : null;
}

/* The videos of the slide in sight play while the slider goes, from their
   start when a slide comes; one whose slide is leaving plays on until it is
   out of sight; every other one waits at its start. */
function films(s: Slider): void {
    const main = s.swipers[0];
    if (!main || main.destroyed) return;
    const active = main.slides[main.activeIndex];
    s.lead = leading(s, active);
    main.slides.forEach((slide) =>
        videosOf(slide).forEach((video) => {
            if (!loops.has(video)) loops.set(video, video.loop);
            const leaves = s.out.has(slide);
            // A leading film runs once, its last frame there till it is out
            // of sight; held — the mouse on it — round again.
            const once = leaves ? s.root.getAttribute(FILMS) === "end" : video === s.lead && free(s);
            video.loop = !once && loops.get(video)!;
            if (slide !== active && !leaves) {
                video.pause();
                if (video.currentTime > 0) video.currentTime = 0;
            } else if (!s.going) video.pause();
            else if (video.paused && !(leaves && video.ended)) {
                video.muted = true;
                video.play().then(
                    () => failed.delete(video),
                    (error: DOMException) => {
                        // Paused before it began is no refusal.
                        if (error.name === "AbortError" || failed.has(video)) return;
                        failed.add(video);
                        if (sliders.get(s.root) === s) settle(s);
                    },
                );
            }
        }),
    );
    if (s.lead && s.going && !s.frame) {
        s.since = performance.now();
        s.frame = requestAnimationFrame(() => follow(s));
    }
    ahead(s);
}

/* While a film leads: the ring says how far it is, and as it comes to its
   end the next slide comes in — begun a move's time before, so the film
   never stands still on the screen. A short one: at its end. */
function follow(s: Slider): void {
    s.frame = 0;
    const film = s.lead;
    const main = s.swipers[0];
    if (!film || !s.going || main.destroyed) return;
    const move = (main.params.speed as number) / 1000;
    const whole = film.duration;
    const end = whole > 2 * move ? whole - move : whole;
    const now = performance.now();
    if (s.rings && Number.isFinite(end)) s.root.style.setProperty("--pg-slider-left", String(Math.max(0, 1 - film.currentTime / end)));
    if (film.currentTime !== s.at || !free(s)) {
        s.at = film.currentTime;
        s.since = now;
    }
    // Run — or stuck, the film not coming, for as long as a picture stays.
    const done = film.ended || film.currentTime >= end || now - s.since > number(s.root, AUTOPLAY, 0);
    if (done && free(s) && !main.animating) {
        if (main.params.loop || !main.isEnd) main.slideNext();
        else main.slideTo(0);
    }
    if (s.lead && !s.frame) s.frame = requestAnimationFrame(() => follow(s));
}

/* The next slide's films, fetched while this one's plays — once it has all
   it needs, so the two never share a slow line. */
function ahead(s: Slider): void {
    const main = s.swipers[0];
    const count = main.slides.length;
    if (!s.going || count < 2 || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    if (videosOf(main.slides[main.activeIndex]).some((v) => v.readyState < 4 && !failed.has(v))) return;
    const next = main.params.loop
        ? main.slides.find((slide) => Number(slide.getAttribute("data-swiper-slide-index")) === (main.realIndex + 1) % count)
        : main.slides[(main.activeIndex + 1) % count];
    videosOf(next).forEach((video) => {
        if (video.preload === "auto") return;
        video.preload = "auto";
        if (video.readyState === 0 && video.networkState !== 2) video.load();
    });
}

/* The film this screen takes: the first <source> whose media fits. */
const sourceOf = (video: HTMLVideoElement): string | undefined =>
    [...video.querySelectorAll("source")].find((el) => !el.media || matchMedia(el.media).matches)?.src;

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
   Swiper's thumbs module marks the one in sight; it is brought to the
   middle of the row, and at the row's ends the row stops. */
function thumbOptions(container: HTMLElement, few: boolean): SwiperOptions {
    return {
        slidesPerView: "auto",
        centeredSlides: true,
        centeredSlidesBounds: true,
        // banner: a short row sits in the middle, not at the start.
        centerInsufficientSlides: few,
        spaceBetween: space(container),
        speed: reduced() ? 0 : 300,
        watchSlidesProgress: true,
        // The wheel along the row's way only: a column beside the big
        // picture scrolls with it, a row leaves it to the page; at an end,
        // the page's again.
        mousewheel: { enabled: true, forceToAxis: true, releaseOnEdges: true },
        keyboard: { enabled: false },
        a11y: { enabled: false },
        autoplay: false,
    };
}

/* May it move on by itself now — and by the clock, no film leading? */
const free = (s: Slider): boolean =>
    !s.root.hasAttribute(PAUSED) &&
    !(s.under && s.root.getAttribute(HOVER) !== "go") &&
    !s.focused &&
    s.inSight &&
    !s.hidden;
const goes = (s: Slider): boolean => free(s) && !s.lead;

/* variants: the colours — as many as fit, moved a colour at a time by the
   mouse or dragged by a finger; a press is the only thing that changes a
   colour. */
function swatchOptions(container: HTMLElement): SwiperOptions {
    return {
        slidesPerView: "auto",
        spaceBetween: space(container),
        speed: reduced() ? 0 : 300,
        watchSlidesProgress: true,
        slideToClickedSlide: false,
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
    const go = goes(s);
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

function add(root: HTMLElement, sights: IntersectionObserver | null, nears: IntersectionObserver | null): void {
    const columns = root.getAttribute(ROOT) === "columns";
    const hero = root.getAttribute(ROOT) === "hero";
    const gallery = root.getAttribute(ROOT) === "gallery";
    const banner = root.getAttribute(ROOT) === "banner";
    const variants = root.getAttribute(ROOT) === "variants";
    const containers = root.classList.contains("swiper")
        ? [root]
        : own<HTMLElement>(root, ".swiper")
              .filter((c) => !c.hasAttribute(TEXT) && !c.hasAttribute(THUMBS) && !c.hasAttribute(SWATCHES))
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
    const thumbsEl = gallery || banner ? own<HTMLElement>(root, `.swiper[${THUMBS}]`)[0] : undefined;
    const pictures = gallery || variants ? slidesOf(containers[0]) : [];
    const smalls = slidesOf(thumbsEl);
    let thumbs: Swiper | undefined;
    let watch: ResizeObserver | undefined;
    if (thumbsEl) {
        // The dots and the arrows say the same to a screen reader and a key.
        thumbsEl.setAttribute("aria-hidden", "true");
        // gallery: a row under the big picture, or a column beside it — as
        // CSS says for this screen; asked again when the screen changes.
        const atSide = (): boolean =>
            gallery && getComputedStyle(root).getPropertyValue("--pg-slider-thumbs-at").trim() === "side";
        let side = atSide();
        if (side) root.setAttribute(AT, "side");
        thumbs = new Swiper(thumbsEl, { ...thumbOptions(thumbsEl, banner), direction: side ? "vertical" : "horizontal" });
        if (gallery) {
            watch = new ResizeObserver(() => {
                const now = atSide();
                if (now === side || !thumbs || thumbs.destroyed) return;
                side = now;
                if (side) root.setAttribute(AT, "side");
                else root.removeAttribute(AT);
                thumbs.changeDirection(side ? "vertical" : "horizontal");
            });
            watch.observe(root);
        }
        thumbs.on("beforeResize", () => {
            thumbs!.params.spaceBetween = space(thumbsEl);
        });
        options[0].thumbs = { swiper: thumbs };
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
    const copies = columns && root.hasAttribute(LOOP) ? containers.flatMap(fill) : [];
    const swipers = containers.map((container, i) => {
        const swiper = new Swiper(container, options[i]);
        // Swiper starts the autoplay itself on init; settle() decides.
        if (options[i].autoplay) swiper.autoplay.stop();
        // A move made while it waits — an arrow, a dot, a small picture
        // under the mouse — ends with Swiper going on by itself: it waits
        // again while it should.
        if (options[i].autoplay)
            swiper.on("autoplayResume", () => {
                const s = sliders.get(root);
                if (s && !goes(s)) swiper.autoplay.pause();
            });
        // The room between slides may change with the screen: read it
        // again as Swiper measures.
        swiper.on("beforeResize", () => {
            swiper.params.spaceBetween = space(container);
        });
        return swiper;
    });
    if (thumbs) swipers.push(thumbs);
    const rowEl = variants ? own<HTMLElement>(root, `.swiper[${SWATCHES}]`)[0] : undefined;
    let row: Swiper | undefined;
    // With a "+N" the colours wrap: no Swiper for the row.
    if (rowEl && !rowEl.hasAttribute(MORE)) {
        row = new Swiper(rowEl, swatchOptions(rowEl));
        row.on("beforeResize", () => {
            row!.params.spaceBetween = space(rowEl);
        });
        swipers.push(row);
    }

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
        rings: own<HTMLElement>(root, `[${DOTS}="rings"]`).length > 0,
        shown: swipers[0].slides[swipers[0].activeIndex],
        out: new Set(),
        lead: null,
        frame: 0,
        at: -1,
        since: 0,
        off: [
            () => drawn.forEach((el) => el.remove()),
            () => copies.forEach((el) => el.remove()),
            () => thumbsEl?.removeAttribute("aria-hidden"),
            () => watch?.disconnect(),
            () => root.removeAttribute(AT),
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
    // The toggle itself does not count — pressing it is what decides. Nor
    // does a press: a dot or an arrow keeps the focus after it, and the
    // slider would stand still until a press somewhere else.
    on(root, "focusin", (e) => {
        const el = e.target as HTMLElement;
        s.focused = !el.hasAttribute(TOGGLE) && el.matches(":focus-visible");
        settle(s);
    });
    on(root, "focusout", (e) => {
        const to = e.relatedTarget as Node | null;
        if (to && root.contains(to)) return;
        s.focused = false;
        settle(s);
    });

    if (root.getAttribute(ROOT) === "cards") swipers.forEach((swiper) => along(swiper, s, edge(swiper, s)));
    if (root.getAttribute(ROOT) === "cards") swipers.forEach((swiper) => still(swiper, s));

    // Pressed twice quickly, a button selects the text around it.
    on(root, "mousedown", (e) => {
        if (e.detail > 1 && (e.target as Element).closest(`[${PREV}], [${NEXT}], [${DOTS}], [${TOGGLE}], [${DOWN}]`)) e.preventDefault();
    });
    own<HTMLElement>(root, `[${DOWN}]`).forEach((b) => {
        if (b.getAttribute(DOWN) === "mouse" && !b.children.length) {
            b.insertAdjacentHTML("beforeend", DOWN_ARROW);
            drawn.push(b.lastElementChild!);
        }
        on(b, "click", (e) => down(root, b, e));
    });

    // A slide comes: its videos from the start — unless it had not yet gone.
    const main = swipers[0];
    if (!columns) {
        const over = (): void => {
            s.out.clear();
            films(s);
            // The clock, not started while a film led.
            if (s.autoplay && !s.clock && goes(s) && !main.autoplay.running) main.autoplay.start();
        };
        main.on("slideChange", () => {
            const now = main.slides[main.activeIndex];
            if (now !== s.shown) {
                if (s.shown) s.out.add(s.shown);
                if (!s.out.delete(now))
                    videosOf(now).forEach((video) => {
                        if (video.currentTime > 0) video.currentTime = 0;
                    });
                s.shown = now;
                s.at = -1;
                if (s.rings && s.autoplay) root.style.setProperty("--pg-slider-left", "1");
            }
            films(s);
        });
        main.on("transitionEnd", over);
        // Let go just where a slide stands: no move, no end of one.
        main.on("touchEnd", () => setTimeout(() => !main.destroyed && !main.animating && s.out.size && over()));
    }
    const heard = (type: string, fn: (video: HTMLVideoElement) => void): void => {
        // A film's events do not bubble: caught on their way down.
        const hear = (e: Event): void => {
            if (e.target instanceof HTMLVideoElement && e.target.closest(`[${ROOT}]`) === root) fn(e.target);
        };
        root.addEventListener(type, hear, true);
        s.off.push(() => root.removeEventListener(type, hear, true));
    };
    const stalls = new Map<HTMLVideoElement, ReturnType<typeof setTimeout>>();
    const there = (video: HTMLVideoElement): void => {
        clearTimeout(stalls.get(video));
        stalls.delete(video);
        video.removeAttribute(LOADING);
    };
    heard("waiting", (video) => {
        if (video.paused || stalls.has(video)) return;
        // No frame yet: at once. One is showing — a stall, a loop's turn.
        if (video.readyState < 2) return video.setAttribute(LOADING, "");
        stalls.set(
            video,
            setTimeout(() => {
                stalls.delete(video);
                if (!video.paused && video.readyState < 3) video.setAttribute(LOADING, "");
            }, STALL_MS),
        );
    });
    heard("pause", there);
    heard("playing", (video) => {
        there(video);
        video.setAttribute(PLAYING, "");
    });
    heard("canplaythrough", () => ahead(s));
    heard("error", (video) => {
        if (!video.error) return;
        there(video);
        failed.add(video);
        settle(s);
    });
    // A screen that changes — a phone turned: its own film.
    const all = own<HTMLVideoElement>(root, "video");
    new Set(all.flatMap((video) => [...video.querySelectorAll("source")].map((el) => el.media)).filter(Boolean)).forEach((media) => {
        const query = matchMedia(media);
        const swap = (): void => {
            all.forEach((video) => {
                const src = sourceOf(video);
                if (!src || src === video.currentSrc) return;
                video.removeAttribute(PLAYING);
                failed.delete(video);
                video.load();
            });
            settle(s);
        };
        query.addEventListener("change", swap);
        s.off.push(() => query.removeEventListener("change", swap));
    });
    s.off.push(() => {
        cancelAnimationFrame(s.frame);
        s.lead = null;
        root.style.removeProperty("--pg-slider-left");
        all.forEach((video) => {
            there(video);
            video.removeAttribute(PLAYING);
            if (loops.has(video)) video.loop = loops.get(video)!;
            loops.delete(video);
        });
    });
    // Ring dots: the time to the next slide, for CSS to draw.
    if (s.rings) {
        main.on("autoplayTimeLeft", (_sw, _ms, left) => {
            if (!s.lead) root.style.setProperty("--pg-slider-left", String(left));
        });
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

    if (thumbs) glance(main, thumbs, on, s);
    if (variants) {
        sift(root, main, undefined, pictures, [], on, s);
        scrub(main, on);
        if (row) slide(root, row, on, s);
        else if (rowEl) more(rowEl, on, s);
    }
    if (gallery) {
        sift(root, main, thumbs, pictures, smalls, on, s);
        zoomOf(root, main, on);
        // Its links opened by the fancybox package instead: the gallery behind
        // moves with that too.
        const along = (e: Event): void => {
            const to = main.slides.findIndex((slide) => slide.contains(e.target as Node));
            if (to >= 0 && to !== main.activeIndex) main.slideTo(to);
        };
        root.addEventListener("pg-fancybox:show", along);
        s.off.push(() => root.removeEventListener("pg-fancybox:show", along));
    }

    sights?.observe(root);
    if (nears) nears.observe(root);
    else near(s);
    root.setAttribute(READY, "");
    settle(s);
}

/* On to what comes after the slider, or to the link's element — as far from
   the top as the page asks (scroll-padding-top, for a header that stays). */
function down(root: HTMLElement, button: HTMLElement, e: MouseEvent): void {
    // The anchor package moves the page, its own way; another address, the browser.
    if (button.hasAttribute("data-pg-anchor") || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = button.getAttribute("href");
    const to = href?.startsWith("#") ? document.getElementById(decodeURIComponent(href.slice(1))) : null;
    if (href && !to) return;
    e.preventDefault();
    const behavior = reduced() ? "instant" : "smooth";
    if (to) return to.scrollIntoView({ block: "start", behavior });
    const edge = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    window.scrollTo({ top: scrollY + root.getBoundingClientRect().bottom - edge, behavior });
}

/* cards: hide a card once it is wholly past the start edge, show it again
   as one coming back starts to move in. Hidden when a move ends, not as it
   starts — the card leaves in sight, as in the row. */
function edge(swiper: Swiper, s: Slider): () => void {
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
    return () => mark(true);
}

/* cards: two fingers sideways on a trackpad — or the wheel with Shift —
   take the row along, as far as they go; let go, the nearest card comes to
   the start. Swiper's own mousewheel moves one card a turn: too little for
   a long row. Up and down is the page's, and so is all of it where every
   card fits. */
const REST = 120; // ms with no wheel: the fingers are off, their glide too

function along(swiper: Swiper, s: Slider, done: () => void): void {
    const row = swiper as Row;
    const el = swiper.el as HTMLElement;
    let rest = 0;
    let at = 0;

    const stop = (): void => {
        rest = 0;
        if (row.destroyed) return;
        row.slideToClosest(reduced() ? 0 : 300);
        // Already at a card: nothing moves, and nothing says it is over.
        if (!row.animating) done();
    };
    const wheel = (e: WheelEvent): void => {
        // Ctrl: a pinch, the page's zoom.
        if (e.ctrlKey || row.isLocked) return;
        const turned = e.shiftKey && !e.deltaX;
        const x = turned ? e.deltaY : e.deltaX;
        if (!x || (!turned && Math.abs(x) <= Math.abs(e.deltaY))) return;
        // At the row's ends too: there the browser would go a page back. And
        // the little that goes up or down with it does not move the page —
        // Lenis hears the wheel on the window.
        e.preventDefault();
        e.stopPropagation();

        if (!rest) at = row.getTranslate(); // where it is, if still moving
        clearTimeout(rest);
        rest = window.setTimeout(stop, REST);

        const px = e.deltaMode === 1 ? x * 16 : e.deltaMode === 2 ? x * row.size : x;
        at = Math.min(row.minTranslate(), Math.max(row.maxTranslate(), at - (row.rtlTranslate ? -px : px)));
        row.translateTo(at, 0, false);
        row.updateActiveIndex(); // the card it is at: the nearest is counted from it
    };
    el.addEventListener("wheel", wheel, { passive: false });
    s.off.push(() => {
        clearTimeout(rest);
        el.removeEventListener("wheel", wheel);
    });
}

/* cards: focus on a card — by Tab, or coming back as a story or a dialog
   closes — moves the row only for one not wholly in sight. Swiper by itself
   takes every one to the start. Heard on the root: before Swiper, on the row. */
function still(swiper: Swiper, s: Slider): void {
    const focus = (e: FocusEvent): void => {
        const slide = (e.target as Element).closest(".swiper-slide");
        const a11y = swiper.params.a11y as { scrollOnFocus?: boolean } | undefined;
        if (!slide || !a11y || !swiper.el.contains(slide)) return;
        const card = slide.getBoundingClientRect();
        const row = swiper.el.getBoundingClientRect();
        a11y.scrollOnFocus = card.left < row.left - 1 || card.right > row.right + 1;
    };
    s.root.addEventListener("focus", focus, true);
    s.off.push(() => s.root.removeEventListener("focus", focus, true));
}

type On = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => void;

/* gallery and banner: the small picture in sight comes to the row's middle; the mouse
   passing over one shows it, no press needed — a mouse only: a finger's
   touch is a press, and the row is dragged. */
/* variants: the colours' row moves only as far as it must — a colour half
   out of sight, or under an arrow, comes just whole, with the room beside
   it, and stays under the mouse; one wholly in sight stays, its room under
   an arrow or not. The arrows go along one colour at a time. */
type Row = Swiper & {
    isLocked?: boolean;
    animating: boolean;
    rtlTranslate: boolean;
    size: number;
    getTranslate(): number;
    slideToClosest(speed?: number): void;
    minTranslate(): number;
    maxTranslate(): number;
    translateTo(translate: number, speed?: number, runCallbacks?: boolean): void;
    updateActiveIndex(): void;
};
const STEP = "data-pg-slider-step";

// What an arrow covers at each end, when it shows.
function covered(row: Swiper): [number, number] {
    const el = row.el as HTMLElement;
    const width = (side: string): number =>
        el.querySelector<HTMLElement>(`:scope > [${STEP}="${side}"]`)?.offsetWidth ?? 0;
    return [width("prev"), width("next")];
}

function shift(row: Swiper, to: number): void {
    const go = row as Row;
    const at = Math.min(go.minTranslate(), Math.max(go.maxTranslate(), to));
    if (Math.abs(at - row.translate) < 0.5) return;
    go.translateTo(at, reduced() ? 0 : 300, false);
    go.updateActiveIndex();
}

// Where a colour sits in the row — from the layout and the row's place to
// be, so a row still sliding counts where it is going.
function spot(row: Swiper, i: number): [number, number] {
    const left = row.slidesGrid[i] + row.translate;
    return [left, left + row.slidesSizesGrid[i]];
}

function reveal(row: Swiper, i: number, always = false): void {
    if (!row.slides[i] || row.destroyed || (row as Row).isLocked) return;
    const [left, right] = spot(row, i);
    const [before, after] = covered(row);
    const from = before;
    const to = (row as Row).size - after;
    if (!always && left >= from - 0.5 && right <= to + 0.5) return;
    const room = Number(row.params.spaceBetween) || 0;
    const gapBefore = i === 0 ? 0 : room;
    const gapAfter = i === row.slides.length - 1 ? 0 : room;
    if (left - gapBefore < from - 0.5) shift(row, row.translate + (from - (left - gapBefore)));
    else if (right + gapAfter > to + 0.5) shift(row, row.translate - (right + gapAfter - to));
}

function glance(main: Swiper, thumbs: Swiper, on: On, s: Slider): void {
    // Round (a banner's loop), Swiper moves the big slides about: the small
    // ones are counted by realIndex.
    const round = !!main.params.loop;
    const at = (): number => (round ? main.realIndex : main.activeIndex);
    const middle = (): void => {
        if (!thumbs.destroyed) thumbs.slideTo(at());
    };
    main.on("slideChange", middle);
    middle();
    on(thumbs.el, "pointerover", (e) => {
        if (e.pointerType !== "mouse" || e.buttons) return;
        const slide = (e.target as Element).closest(".swiper-slide");
        const i = slide ? thumbs.slides.indexOf(slide as HTMLElement) : -1;
        if (i < 0 || i === at()) return;
        if (round) main.slideToLoop(i);
        else main.slideTo(i);
    });
    s.off.push(() => main.off("slideChange", middle));
}

/* gallery: a button goes to the nearest slide of its kind, and the button
   of the slide in sight is the pressed one. With filter-mode "only" it
   leaves only the slides of its kind — and their small pictures — taken
   out of Swiper and put back, so the dots count only those in sight; the
   one pressed at the start is shown from the start. */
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
    const kindOf = (el: Element, attr: string): string => (el.getAttribute(attr) ?? "").trim();
    const tagsOf = (slide: Element): string[] => kindOf(slide, TAG).split(/\s+/).filter(Boolean);
    const press = (button: HTMLElement | undefined): void => {
        if (button) buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    };
    buttons.forEach((b) => {
        if (b.tagName === "BUTTON" && !b.getAttribute("type")) b.setAttribute("type", "button");
    });

    // variants: a colour is always only its own photos.
    const only = kindOf(root, MODE) === "only" || root.getAttribute(ROOT) === "variants";
    // Whatever else carries a kind — a code, a price — shows for its kind.
    const notes = own<HTMLElement>(root, `[${TAG}]`).filter((el) => !pictures.includes(el));
    if (!only) {
        // The move a button asked for leaves that button pressed — "" too.
        let asked = false;
        const go = (button: HTMLElement): void => {
            const kind = kindOf(button, FILTER);
            const at = main.activeIndex;
            let to = kind ? -1 : 0;
            if (kind) {
                main.slides.forEach((slide, i) => {
                    if (!tagsOf(slide).includes(kind)) return;
                    // The nearest; of two as near, the one ahead.
                    if (to < 0 || Math.abs(i - at) < Math.abs(to - at) || (Math.abs(i - at) === Math.abs(to - at) && i > at)) to = i;
                });
            }
            press(button);
            if (to < 0 || to === at) return;
            asked = true;
            main.slideTo(to);
        };
        // The slide in sight says which button is pressed: the one pressed
        // still, if it is one of its kinds; else its first kind's; else "".
        const follow = (): void => {
            if (asked) {
                asked = false;
                return;
            }
            const tags = tagsOf(main.slides[main.activeIndex] ?? root);
            const now = buttons.find((b) => b.getAttribute("aria-pressed") === "true");
            if (now && tags.includes(kindOf(now, FILTER))) return;
            press(buttons.find((b) => tags.includes(kindOf(b, FILTER))) ?? buttons.find((b) => !kindOf(b, FILTER)));
        };
        buttons.forEach((b) => on(b, "click", () => go(b)));
        main.on("slideChange", follow);
        const pressed = buttons.find((b) => b.getAttribute("aria-pressed") === "true");
        if (pressed) {
            buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === pressed)));
            go(pressed);
            if (asked) main.slideTo(main.activeIndex, 0);
        } else follow();
        s.off.push(() => main.off("slideChange", follow));
        return;
    }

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
        const kind = kindOf(button, FILTER);
        const kept = kind ? every.filter((i) => tagsOf(pictures[i]).includes(kind)) : every;
        // A kind with no picture: all of them, never an empty gallery.
        place(kept.length ? kept : every);
        notes.forEach((el) => (el.hidden = !!kind && !tagsOf(el).includes(kind)));
        press(button);
    };
    buttons.forEach((b) => on(b, "click", () => show(b)));
    const pressed = buttons.find((b) => b.getAttribute("aria-pressed") === "true");
    if (pressed) show(pressed);
    else buttons.forEach((b) => b.setAttribute("aria-pressed", String(!(b.getAttribute(FILTER) ?? "").trim())));
    // Going: every slide back where it was written.
    s.off.push(() => {
        if (!main.destroyed) place(every);
        notes.forEach((el) => (el.hidden = false));
    });
}

/* variants: the mouse moving across the photos goes through them — its
   place across them is the photo's — back to the first as it leaves. A
   mouse only: a finger swipes. */
function scrub(main: Swiper, on: On): void {
    const el = main.el as HTMLElement;
    on(el, "pointermove", (e) => {
        // Over the sizes, the photo stays: the mouse is on its way to one.
        if (e.pointerType !== "mouse" || main.destroyed || (e.target as Element).closest(`[${SIZES}]`)) return;
        const box = el.getBoundingClientRect();
        const n = main.slides.length;
        const i = Math.min(n - 1, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * n)));
        if (i !== main.activeIndex) main.slideTo(i, 0);
    });
    on(el, "pointerleave", (e) => {
        if (e.pointerType === "mouse" && !main.destroyed && main.activeIndex) main.slideTo(0, 0);
    });
}

/* variants: the colours' row stays under the mouse — a colour half out of
   sight comes just whole, the arrows at the ends go a page along — and, as
   the mouse leaves, the pressed one comes back into sight. */
function slide(root: HTMLElement, row: Swiper, on: On, s: Slider): void {
    const el = row.el as HTMLElement;
    const go = row as Row;
    const pressed = (): number =>
        row.slides.findIndex((b) => b.matches(`[${FILTER}][aria-pressed="true"]`));
    const back = (): void => {
        const i = pressed();
        if (i >= 0) reveal(row, i);
    };
    // An arrow at each end, while there is more that way, as wide as a
    // colour: the mouse on it goes along a colour at a time, on and on while
    // it stays — no press needed, a press goes one more. For the mouse — a
    // key goes through the colours, a finger drags the row.
    const arrows = (["prev", "next"] as const).map((side) => {
        const button = document.createElement("button");
        button.type = "button";
        button.tabIndex = -1;
        button.setAttribute("aria-hidden", "true");
        button.setAttribute(STEP, side);
        button.innerHTML = ARROW;
        el.append(button);
        return button;
    });
    const [prev, next] = arrows;
    const paint = (): void => {
        if (row.destroyed) return;
        prev.disabled = go.isLocked || row.translate >= go.minTranslate() - 0.5;
        next.disabled = go.isLocked || row.translate <= go.maxTranslate() + 0.5;
    };
    row.on("setTranslate", paint);
    row.on("resize", paint);
    paint();
    // One colour along: the first not whole that way comes whole.
    const step = (forth: boolean): void => {
        if (row.destroyed || go.isLocked || (forth ? next : prev).disabled) return;
        const [before, after] = covered(row);
        const spots = row.slides.map((_, i) => spot(row, i));
        const i = forth
            ? spots.findIndex(([, right]) => right > go.size - after + 0.5)
            : spots.map(([left]) => left < before - 0.5).lastIndexOf(true);
        if (i >= 0) reveal(row, i, true);
    };
    let going = 0;
    const stop = (): void => {
        clearInterval(going);
        going = 0;
    };
    arrows.forEach((button) => {
        const forth = button === next;
        on(button, "pointerenter", (e) => {
            if (e.pointerType !== "mouse") return;
            stop();
            step(forth);
            going = window.setInterval(() => (button.disabled ? stop() : step(forth)), 450);
        });
        on(button, "pointerleave", stop);
        on(button, "click", () => step(forth));
    });
    s.off.push(() => {
        stop();
        row.off("setTranslate", paint);
        row.off("resize", paint);
        arrows.forEach((b) => b.remove());
    });

    // The mouse coming onto a colour half out of sight, or under an arrow,
    // brings it just whole; one wholly in sight stays.
    on(el, "pointerover", (e) => {
        if (e.pointerType !== "mouse" || e.buttons || row.destroyed || go.isLocked) return;
        const colour = (e.target as Element).closest(".swiper-slide");
        const i = colour ? row.slides.indexOf(colour as HTMLElement) : -1;
        if (i >= 0) reveal(row, i);
    });
    // A key on a colour: it comes whole.
    on(el, "focusin", (e) => {
        const i = row.slides.indexOf((e.target as Element).closest(".swiper-slide") as HTMLElement);
        if (i >= 0) reveal(row, i);
    });
    on(el, "pointerleave", (e) => {
        if (e.pointerType === "mouse") back();
    });
    on(root, "click", (e) => {
        if ((e.target as Element).closest(`[${FILTER}]`)) back();
    });
    back();
}

/* variants: the first colours, a "+N" for the rest. Pressed, the rest
   show — the row growing down a line, not along — and the button goes;
   no closing. The colour pressed at the start always shows. */
function more(row: HTMLElement, on: On, s: Slider): void {
    const keep = Math.max(1, Math.floor(Number(row.getAttribute(MORE)) || 4));
    const colours = [...row.querySelectorAll<HTMLElement>(`[${FILTER}]`)];
    const rest = colours.filter((b, i) => i >= keep && b.getAttribute("aria-pressed") !== "true");
    if (!rest.length) return;
    rest.forEach((b) => (b.hidden = true));
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute(`${MORE}-button`, "");
    button.setAttribute("aria-label", (row.getAttribute(MORE_LABEL) || "{n} more colours").replace("{n}", String(rest.length)));
    button.textContent = `+${rest.length}`;
    (colours[colours.length - 1].parentElement ?? row).append(button);
    on(button, "click", () => {
        rest.forEach((b) => (b.hidden = false));
        button.remove();
        rest[0].focus();
    });
    s.off.push(() => {
        rest.forEach((b) => (b.hidden = false));
        button.remove();
    });
}

/* gallery: the dialog the pictures open in, whole — one for the page,
   built the first time, its slides the pictures in sight. */
let viewer: HTMLDialogElement | null = null;
let shown: Swiper | null = null;
let backTo: ((index: number) => void) | null = null;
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
        // The slides that open, and where each is in the gallery.
        const indexes: number[] = [];
        const links: HTMLAnchorElement[] = [];
        main.slides.forEach((slide, i) => {
            const a = slide.querySelector<HTMLAnchorElement>(`a[${ZOOM}]`);
            if (a) {
                indexes.push(i);
                links.push(a);
            }
        });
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
                const small = a.querySelector("img");
                img.alt = small?.alt ?? "";
                img.loading = "lazy";
                img.decoding = "async";
                // Until it is here its box has the small one's shape, as its
                // width and height say; then its own, and no larger than it is.
                const shape = (w: number, h: number): void => {
                    if (w && h) box.style.setProperty("--pg-slider-shape", String(w / h));
                };
                shape(Number(small?.getAttribute("width")), Number(small?.getAttribute("height")));
                img.addEventListener("load", () => {
                    shape(img.naturalWidth, img.naturalHeight);
                    box.style.maxWidth = `min(100%, ${img.naturalWidth}px)`;
                });
                // The image and skeleton packages' marks go along: grey until it loads.
                const mark = (from: Element | null, to: Element, ...marks: string[]): void =>
                    marks.forEach((name) => from?.hasAttribute(name) && to.setAttribute(name, from.getAttribute(name)!));
                mark(small, img, "data-pg-image", "data-pg-image-fade");
                mark(small?.closest(".pg-imageGroup") ?? null, box, "data-pg-image-frame", "data-pg-skeleton");
                img.src = a.href;
                box.append(img);
                slide.append(box);
                return slide;
            }),
        );
        dialog.showModal();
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
            on: {
                // The gallery behind moves with it — its small pictures, its
                // dots, its colour too.
                slideChange: (sw: Swiper) => {
                    const to = indexes[sw.activeIndex];
                    if (!main.destroyed && to !== undefined && to !== main.activeIndex) main.slideTo(to);
                },
            },
        });
        // Closed: the gallery shows the picture last looked at, and a key
        // goes on from its link.
        backTo = (index) => {
            const to = indexes[index];
            if (main.destroyed || to === undefined) return;
            main.slideTo(to, 0);
            main.slides[to]?.querySelector<HTMLElement>(`a[${ZOOM}]`)?.focus({ preventScroll: true });
        };
    });
}

/* A slider a screen away or nearer: the slides next to those in sight are
   fetched now, and from here on as it moves. Until then none are — Swiper
   by itself fetches them as it starts, wherever on the page it is. */
function near(s: Slider): void {
    const type = s.root.getAttribute(ROOT);
    // variants: the mouse may go to any photo at once — all near.
    const each = type === "variants" ? 4 : type === "columns" ? 2 : 1;
    s.swipers.forEach((swiper) => {
        // The small pictures, the colours, the words: as they are.
        if (swiper.destroyed || swiper.params.lazyPreloadPrevNext !== 0 || !swiper.slides.length) return;
        if (swiper !== s.swipers[0] && type !== "columns") return;
        swiper.params.lazyPreloadPrevNext = each;
        const count = swiper.slides.length;
        const across = swiper.params.slidesPerView === "auto" ? (swiper as Swiper & { slidesPerViewDynamic(): number }).slidesPerViewDynamic() : 1;
        for (let i = swiper.activeIndex - each; i < swiper.activeIndex + across + each; i++)
            swiper.slides[swiper.params.loop ? ((i % count) + count) % count : i]?.querySelector('[loading="lazy"]')?.removeAttribute("loading");
    });
}

/* ---------- The arrow keys: one slider at a time ---------- */

/* Swiper's keys listen on the whole page, and every slider on screen would
   answer. Before a key reaches them, all but one are switched off: the slider
   last used — pressed, dragged, moved by the wheel, reached by Tab — while it
   is on screen; else the one that takes up most of it. */
let used: Element | null = null;
let keysOff: Swiper[] = [];

/* The part of the slider that is on screen; 0 with a layer over it. */
function onScreen(root: HTMLElement): { area: number; most: boolean } {
    const r = root.getBoundingClientRect();
    const [left, right] = [Math.max(r.left, 0), Math.min(r.right, innerWidth)];
    const [top, bottom] = [Math.max(r.top, 0), Math.min(r.bottom, innerHeight)];
    if (right <= left || bottom <= top) return { area: 0, most: false };
    // An open layer — a dialog, a story, a menu — is what the middle shows.
    const open = [0.25, 0.5, 0.75].some((at) => {
        const el = document.elementFromPoint(left + (right - left) * at, (top + bottom) / 2);
        return !!el && (root.contains(el) || el.contains(root));
    });
    if (!open) return { area: 0, most: false };
    const area = (right - left) * (bottom - top);
    return { area, most: area >= Math.min(r.width * r.height, innerWidth * innerHeight) / 2 };
}

function keyOwner(able: Map<HTMLElement, Swiper>, focus: Element | null): Swiper | undefined {
    // The keys are the layer's: a modal one, or one the focus is in.
    const layers = [...document.querySelectorAll("dialog:modal"), focus?.closest('dialog, [role="dialog"], [aria-modal="true"]')];
    const seen = [...able]
        .filter(([root]) => layers.every((layer) => !layer || layer.contains(root)))
        .map(([root, swiper]) => ({ root, swiper, ...onScreen(root) }))
        .filter((one) => one.area > 0);
    for (let el = used; el; el = el.parentElement?.closest(`[${ROOT}]`) ?? null) {
        const last = seen.find((one) => one.root === el && one.most);
        if (last) return last.swiper;
    }
    return seen.sort((a, b) => b.area - a.area)[0]?.swiper;
}

function onUse(e: Event): void {
    if (e instanceof WheelEvent && !e.shiftKey && Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const root = e.target instanceof Element ? e.target.closest(`[${ROOT}]`) : null;
    if (root) used = root;
}

function onKey(e: KeyboardEvent): void {
    if (!/^(Arrow|Page)/.test(e.key)) return;
    keysOff.forEach((swiper) => {
        if (!swiper.destroyed) swiper.keyboard.enable();
    });
    // One the site itself has switched off stays off.
    const all = [...sliders.values()].flatMap((s) =>
        s.swipers.filter((sw) => !sw.destroyed && sw.keyboard?.enabled).map((sw) => [s.root, sw] as const),
    );
    // With nowhere to go it does not take the keys from another.
    const owner = keyOwner(new Map(all.filter(([, sw]) => !(sw as Swiper & { isLocked?: boolean }).isLocked && sw.slides.length > 1)), e.target instanceof Element ? e.target : null);
    keysOff = all.map(([, sw]) => sw).filter((sw) => sw !== owner);
    keysOff.forEach((sw) => sw.keyboard.disable());
}

/* On the window, on the way down: before Swiper's own, on the document. */
const USES = ["pointerdown", "focusin", "wheel"] as const;
function listenKeys(): () => void {
    USES.forEach((type) => window.addEventListener(type, onUse, { capture: true, passive: true }));
    window.addEventListener("keydown", onKey, true);
    return () => {
        USES.forEach((type) => window.removeEventListener(type, onUse, true));
        window.removeEventListener("keydown", onKey, true);
        used = null;
        keysOff = [];
    };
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

    // A screen above or below: near enough for its next pictures.
    const nears =
        typeof IntersectionObserver === "undefined"
            ? null
            : new IntersectionObserver(
                  (entries) => {
                      entries.forEach((entry) => {
                          const s = sliders.get(entry.target as HTMLElement);
                          if (!entry.isIntersecting || !s) return;
                          nears!.unobserve(entry.target);
                          near(s);
                      });
                  },
                  { rootMargin: "100% 0px" },
              );

    const scan = (): void => {
        sliders.forEach((s) => {
            if (!s.root.isConnected || !fits(s.root)) remove(s);
        });
        document.querySelectorAll<HTMLElement>(`[${ROOT}]`).forEach((root) => {
            if (!sliders.has(root) && fits(root) && root.getAttribute(BUSY) !== "true") add(root, sights, nears);
        });
    };

    let pending = 0;
    const mo = new MutationObserver((records) => {
        records.forEach((r) => {
            if (r.type !== "attributes" || r.attributeName === BUSY) return;
            const s = sliders.get(r.target as HTMLElement);
            if (s) settle(s);
        });
        // Swiper moves its own slides and dots: only a slider coming or
        // going — or no longer waiting — needs a look, once a frame.
        if (pending || !records.some((r) => r.type === "childList" || r.attributeName === BUSY)) return;
        pending = requestAnimationFrame(() => {
            pending = 0;
            if (live === self) scan();
        });
    });
    mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: [PAUSED, HOVER, BUSY] });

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

    // cards: across 64rem, Swiper comes on or goes.
    wide?.addEventListener("change", scan);

    const unlisten = listenKeys();

    scan();

    return () => {
        if (live !== self) return;
        live = null;
        mo.disconnect();
        sights?.disconnect();
        nears?.disconnect();
        cancelAnimationFrame(pending);
        document.removeEventListener("visibilitychange", visibility);
        motion?.removeEventListener("change", motionChange);
        wide?.removeEventListener("change", scan);
        unlisten();
        sliders.forEach(remove);
    };
}
