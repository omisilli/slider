# slider

Ready-made sliders on [Swiper](https://swiperjs.com), set up from HTML
attributes: a full-screen banner, a side slider, columns that flow in
opposite directions, card rows, video and text in step, a product gallery
that filters by colour. With or without Lenis.

> Work in progress: the slider types are being added one by one.

## Swiper comes inside

**Swiper 14.5.0**, in [`vendor/swiper`](vendor/swiper) — nothing loads
Swiper from another CDN. A release of this package and its Swiper are
always the pair that was tested together, so an address that starts
serving a new Swiper cannot break a site.

We try each new Swiper release and keep the one inside current: the
version above is the one this release was last tested with
(`SWIPER_VERSION` says it in code). Swiper is MIT; its licence is in
[`vendor/swiper/LICENSE`](vendor/swiper/LICENSE).

## Install

```sh
npm install @plusguard/slider
```

```ts
import { initSlider } from "@plusguard/slider";
import "@plusguard/slider/index.css";

initSlider(); // every slider on the page, and those rendered later
```

`index.css` brings Swiper's styles with it.

### Without a build step

From this package's own address, pinned to a release — an npm release
never changes, so the page and the code always match:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@plusguard/slider@1.0.0/index.css" />
<script type="module">
    import { initSlider } from "https://cdn.jsdelivr.net/npm/@plusguard/slider@1.0.0/dist/index.js";
    initSlider();
</script>
```

Or copy `dist`, `vendor` and `index.css` to your own server, side by side.

## The markup

A root with the type, Swiper's own markup inside — its classes, as
Swiper's docs write them — and the controls beside it:

```html
<section data-pg-slider="banner" data-pg-slider-autoplay="5000" data-pg-slider-loop>
    <div class="swiper">
        <div class="swiper-wrapper">
            <div class="swiper-slide">
                <div class="pg-imageGroup"><img src="banner-1.jpg" alt="" /></div>
                <h2>High technology, quality products…</h2>
            </div>
            <!-- more slides; loading="lazy" on the pictures after the first -->
        </div>
    </div>
    <button type="button" data-pg-slider-prev aria-label="Previous slide"></button>
    <button type="button" data-pg-slider-next aria-label="Next slide"></button>
    <div data-pg-slider-dots></div>
    <button type="button" data-pg-slider-toggle aria-label="Pause the slides">…</button>
</section>
```

## Types

### banner

One slide across: a picture filling it, whatever else is in the slide
over it, in the middle. On a phone the slide is `--pg-slider-ratio` in
shape (16 / 9); from 62rem on, `--pg-slider-height` tall (500px —
`100svh` for a whole screen). A veil over the picture
(`--pg-slider-shade`) keeps the line on it readable.

### backdrop

The pictures move behind one still block of content — a name, a few
buttons — the same over every picture:

```html
<section data-pg-slider="backdrop" data-pg-slider-autoplay="4000" data-pg-slider-loop>
    <div class="swiper">
        <div class="swiper-wrapper">
            <div class="swiper-slide"><div class="pg-imageGroup"><img src="salon-1.jpg" alt="" /></div></div>
            <!-- more pictures -->
        </div>
    </div>
    <div data-pg-slider-content>
        <h2>Güzellik Salonu</h2>
        <a href="tel:+905555555555">Telephone</a>
    </div>
    <div data-pg-slider-dots="progress"></div>
    <button type="button" data-pg-slider-toggle aria-label="Pause the pictures">…</button>
</section>
```

The content sets the height (`--pg-slider-min` for a floor); the pictures
fill the root behind it, under the same veil. They do not follow a finger
or the mouse — what is on them is for pressing.

### side

The words beside the pictures:

```html
<section data-pg-slider="side" data-pg-slider-autoplay="5000" data-pg-slider-loop>
    <div data-pg-slider-content>
        <h2>Our contribution to renewable energy…</h2>
        <p>…</p>
    </div>
    <div class="swiper">…</div>
    <div data-pg-slider-controls>
        <button type="button" data-pg-slider-prev aria-label="Previous picture"></button>
        <div data-pg-slider-dots="bullets"></div>
        <button type="button" data-pg-slider-next aria-label="Next picture"></button>
        <button type="button" data-pg-slider-toggle aria-label="Pause the pictures">…</button>
    </div>
</section>
```

On a phone the picture comes first and the words under it; the arrows
sit at the picture's sides, the dots at its foot. From 62rem on, the
words are at the left (two parts of five), the pictures at the right
(three), and the controls in a row under the words, coloured
`--pg-slider-accent`. One set of controls, moved by CSS. The picture is
`--pg-slider-ratio` in shape (16 / 9).

### cards

A row of cards, a part of the next one showing:

```html
<section data-pg-slider="cards">
    <header>
        <h2>Card items</h2>
        <button type="button" data-pg-slider-prev aria-label="Previous cards"></button>
        <button type="button" data-pg-slider-next aria-label="Next cards"></button>
    </header>
    <div class="swiper">
        <div class="swiper-wrapper">
            <div class="swiper-slide">
                <a href="/card">
                    <div class="pg-imageGroup"><img src="card.jpg" alt="" /></div>
                    <p>Card title</p>
                </a>
            </div>
            …
        </div>
    </div>
</section>
```

From 62rem on Swiper moves them, one card a press: 5.5 across, 6.5 from
75rem, 7.5 from 87.5rem, 8 from 120rem (`--pg-slider-cards`). The arrows
go wherever they are in the root; at the ends they fade. A card wholly
past the start is hidden, so its sliver in the padding does not show.
Under 62rem Swiper is off — the row is the browser's own sideways
scroll, the arrows hidden — and it comes back as the screen widens.
A card is a square (`--pg-slider-ratio`); whatever else is in it, or in
the one link that fills it, sits over the picture.

#### Cards that grow

Add `data-pg-slider-grow` for whole 16 / 9 cards that grow under the
mouse — a store's rows:

```html
<section data-pg-slider="cards" data-pg-slider-grow>
    <header><h2>Applications</h2><a href="/apps">See all</a></header>
    <div class="swiper">
        <div class="swiper-wrapper">…</div>
        <button type="button" data-pg-slider-prev aria-label="Previous applications"></button>
        <button type="button" data-pg-slider-next aria-label="Next applications"></button>
    </div>
</section>
```

4 across, 5 from 75rem, 6 from 87.5rem, 23px between; under 62rem the
browser's own scroll, a card 75vw, 60vw, then 40vw wide. The name sits at
the foot, over a veil dark only there. Arrows put in the `.swiper` —
with either kind of row — sit round over the row's ends, and with a
mouse they come as it moves onto the row.

### columns

Columns of pictures flowing up and down, every other one the other way.
The first has two whole pictures at its middle, the next one picture
there and the others cut at its edges — and so on, by turns:

```html
<section data-pg-slider="columns" data-pg-slider-autoplay="1000" data-pg-slider-speed="1500" data-pg-slider-loop>
    <div data-pg-slider-content>
        <h2>More info</h2>
        <p>…</p>
    </div>
    <div data-pg-slider-columns>
        <div class="swiper">…</div>
        <div class="swiper">…</div>
        <button type="button" data-pg-slider-toggle aria-label="Pause the pictures">…</button>
    </div>
</section>
```

Every `.swiper` in `data-pg-slider-columns` is a column; there may be
more than two. One clock moves them all at the same moment, so they
stay in step however often they are held and let go; one toggle holds
them. A thin line runs above and below (`--pg-slider-line`): the
columns' own on a phone, across the words too from 62rem on. They move only by themselves:
a finger, the wheel and the arrow keys stay the page's, to scroll past,
and the mouse over them does not hold them.
On a phone the columns come first, side by side, each picture as wide
as its column and `--pg-slider-tile` tall; from 62rem on, the words are
at the left and every picture a square of `--pg-slider-tile`.

### hero

A whole screen of pictures and videos, and the words over them:

```html
<section data-pg-slider="hero" data-pg-slider-autoplay="10000" data-pg-slider-speed="1500" data-pg-slider-loop>
    <div class="swiper">
        <div class="swiper-wrapper">
            <div class="swiper-slide">
                <div class="pg-imageGroup">
                    <video src="film.mp4" poster="film.jpg" muted playsinline loop preload="none"></video>
                </div>
            </div>
            <div class="swiper-slide">
                <div class="pg-imageGroup"><img src="still.jpg" alt="" /></div>
            </div>
        </div>
    </div>
    <div class="swiper" data-pg-slider-text>
        <div class="swiper-wrapper">
            <div class="swiper-slide">
                <div data-swiper-parallax="-150%" data-swiper-parallax-scale=".9" data-swiper-parallax-opacity="0">
                    <p>Our sites</p>
                    <h3>Built where the city meets the sea…</h3>
                </div>
            </div>
            …
        </div>
    </div>
    <div data-pg-slider-dots="rings"></div>
    <button type="button" data-pg-slider-toggle aria-label="Pause the films">…</button>
</section>
```

`--pg-slider-height` tall (`100svh`). The words are a second `.swiper`,
`data-pg-slider-text`, a slide for each picture: it fades as the
pictures move and follows a finger too (Swiper's controller), and what
carries `data-swiper-parallax` drifts as they change. Only the words in
sight can be read aloud or reached by a key. On a phone they sit at the
foot in the middle, above the dots; from 62rem at the bottom left. A
picture slowly comes closer while it is in sight. The words drift past
their box as they change: only the screen's edge cuts them. Moved by
`-150%` of their width, as above, the leaving and the coming words
never meet. The mouse does not
hold a hero — it is all of the screen; a key in it, the toggle, the
screen and the tab do.

### gallery

A product's pictures: the big one, the small ones under it, and buttons
that leave one colour.

```html
<article data-pg-slider="gallery" data-pg-slider-close="Close">
    <div class="swiper">
        <div class="swiper-wrapper">
            <div class="swiper-slide" data-pg-slider-tag="black">
                <a class="pg-imageGroup" href="big-1.jpg" data-pg-slider-zoom="Knee-highs, black">
                    <img src="big-1.jpg" alt="…" />
                </a>
            </div>
            …
        </div>
        <button type="button" data-pg-slider-prev aria-label="Previous picture"></button>
        <button type="button" data-pg-slider-next aria-label="Next picture"></button>
        <div data-pg-slider-dots></div>
    </div>
    <div class="swiper" data-pg-slider-thumbs>
        <div class="swiper-wrapper">
            <div class="swiper-slide"><div class="pg-imageGroup"><img src="small-1.jpg" alt="" /></div></div>
            …
        </div>
    </div>
    <div role="group" aria-label="Colour">
        <button type="button" data-pg-slider-filter="" aria-pressed="true" aria-label="All colours">…</button>
        <button type="button" data-pg-slider-filter="black" aria-pressed="false" aria-label="Black">…</button>
    </div>
</article>
```

- **The small pictures** — a second `.swiper`, `data-pg-slider-thumbs`, a
  slide for each big one, in the same order. Pressed, it shows its own;
  the one in sight is ringed in `--pg-slider-accent` and kept in view. A
  screen reader and a key have the dots and the arrows for the same.
- **The filter** — a button with `data-pg-slider-filter="black"` leaves
  only the slides with `data-pg-slider-tag="black"` (a slide may carry
  more than one, spaces between), and their small pictures; `=""` brings
  them all back. The dots count only those in sight. The button pressed
  at the start (`aria-pressed="true"`) is shown from the start; a kind
  with no picture shows them all, never an empty gallery. What is in a
  button — a swatch, a picture — is the site's; a ring goes round it.
- **Whole** — a link with `data-pg-slider-zoom` opens its `href`, and the
  others in sight, in a dialog: a finger, the arrows and the keys move it;
  the button, `Esc` or a press beside the picture close it. Its name is
  the attribute's value; the close button's is
  `data-pg-slider-close` on the root (`Close`), the arrows' are the
  gallery's own. The page stays still under it, with Lenis too, and the
  sliders behind do not hear the keys. Closed, the gallery shows the
  picture last looked at, and a key goes on from its link.

Below 62rem the arrows sit on the picture and the dots are white; from
62rem the small pictures do the arrows' work and the dots sit on a pill.
A gallery is never round: `data-pg-slider-loop` is left out.

### Videos, in any type

A `<video>` in a slide plays — muted, from its start — while its slide
is the one in sight and the slider goes. Held, off screen, in a hidden
tab or with reduced motion, it waits on its poster. Give it `muted`,
`playsinline` and a `poster`; `preload="none"` keeps the page light until
it plays.

### Ring dots

`data-pg-slider-dots="rings"`, any type: a dot for each slide, and round
the one in sight the time to the next drawn as it goes; the others dim,
as Swiper's own — it stops when
the slider holds. Without autoplay the ring is whole.

## From one slide to the next

`data-pg-slider-effect`: `slide` (default) or `fade` — one picture fades
into the next. Either type.

## Moving by itself

`data-pg-slider-autoplay="5000"`: five seconds on each slide. It holds
under the mouse, while a key is in it (so a link on a slide can be read
and pressed), off screen and in a hidden tab, and goes on after.

- **A button holds it:** `data-pg-slider-toggle` — `aria-pressed="true"`
  while held, hidden while there is nothing to hold. Moving by itself for
  more than five seconds, a slider should have one.
- **From code, or a React prop:** `data-pg-slider-paused` on the root —
  `pauseSlider(el)` and `playSlider(el)` write it; the toggle shows it.
- **Reduced motion:** it starts held, and every move is instant; the
  toggle is there to let it go on.

## Under the mouse — a mouse only

Everything that answers the mouse — a card that grows, a veil that
lifts, arrows that come, a button that fades — is inside
`@media (hover: hover)`, in the package and in the examples. On a
phone a tap leaves the browser thinking the finger is still "over" what
it touched; none of it sticks there. Holding a slider under the mouse
listens for a mouse too (`pointerType`), never a finger. Keep your own
styles on the slider the same way.

## The keyboard and screen readers

The arrow keys move a slider while it is on screen. Swiper's
accessibility module is on: the slider is a "carousel", each slide a
"slide" called "2 / 5", the change is said in a live region while nothing
moves by itself. The arrows' `aria-label` is what is heard — write it in
the page's language; the dots' `aria-label` too, with `{{index}}` for the
number ("Go to slide {{index}}").

## Attributes

| Attribute | On | What it does |
| --- | --- | --- |
| `data-pg-slider` | the root | The type: `banner`, `backdrop`, `side`, `cards`, `columns`, `hero`, `gallery` |
| `data-pg-slider-autoplay` | the root | ms on each slide; none: it waits for a hand |
| `data-pg-slider-loop` | the root | Round and round |
| `data-pg-slider-speed` | the root | ms a move takes (600; 0 with reduced motion) |
| `data-pg-slider-effect` | the root | `slide` · `fade` |
| `data-pg-slider-content` | an element | backdrop: the still block over the pictures · side, columns: the words beside them |
| `data-pg-slider-controls` | an element | side: the arrows, dots and toggle together |
| `data-pg-slider-columns` | an element | columns: holds them — a `.swiper` each — and the toggle |
| `data-pg-slider-paused` | the root | Held — written by the toggle, `pauseSlider()`, a React prop |
| `data-pg-slider-prev`, `-next` | a button | Back, on; empty, the package draws an arrow |
| `data-pg-slider-dots` | an element | A dot a slide · `dynamic` a few, the rest smaller · `progress` a bar · `fraction` 2 / 5 · `rings` the time to the next drawn round |
| `data-pg-slider-toggle` | a button | Holds and goes on |
| `data-pg-slider-ready` | the root | Written once Swiper is on (cards: from 62rem only) |
| `data-pg-slider-out` | a slide | cards: written on one wholly past the start, hidden |
| `data-pg-slider-text` | a `.swiper` | hero: the words, moving with the pictures |
| `data-pg-slider-thumbs` | a `.swiper` | gallery: the small pictures, a slide for each big one |
| `data-pg-slider-filter` | a button | gallery: leaves the slides of its kind · `""` all |
| `data-pg-slider-tag` | a slide | gallery: its kinds, spaces between |
| `data-pg-slider-zoom` | a link on a slide | gallery: opens its `href` whole; the value names the dialog |
| `data-pg-slider-close` | the root | gallery: the dialog's close button's name (`Close`) |
| `data-pg-slider-grow` | the root | cards: whole 16 / 9 cards that grow under the mouse |

## CSS

| Variable | Default | |
| --- | --- | --- |
| `--pg-slider-ratio` | `16 / 9` · cards `1` · gallery `2 / 3` | banner: the slide's shape on a phone · side, cards, gallery: always |
| `--pg-slider-thumb` | `6.25rem` | gallery: a small picture's width |
| `--pg-slider-height` | `500px` · hero `100svh` | banner: its height from 62rem on · hero: always · columns: theirs (`465px`; `555px` from 62rem) |
| `--pg-slider-min` | `0` | backdrop: the least height |
| `--pg-slider-accent` | `currentColor` · cards `#18181b` · gallery `#de0404` | side, from 62rem: the controls under the words · cards: the arrows · gallery: the rings and the dot in sight |
| `--pg-slider-cards` | `5.5` · `6.5` · `7.5` · `8` | cards, from 62rem: how many across |
| `--pg-slider-card` | `60vw` · `37vw` · `25vw` · `20vw` | cards, under 62rem: one card's width |
| `--pg-slider-edge` | `15px` · `28px` from 62rem | cards: the room at the row's ends |
| `--pg-slider-shade-hover` | `rgb(0 0 0 / 0.2)` | cards: the veil under the mouse |
| `--pg-slider-line` | `rgb(128 128 128 / 0.3)` | columns: the line above and below them; `transparent` for none |
| `--pg-slider-tile` | `13.125rem` | columns: a picture's height on a phone, its side from 62rem on |
| `--pg-slider-column-gap` | `1rem` · `2.8rem` from 62rem | columns: between the columns |
| `--pg-slider-space` | `0` · cards `15px`, `20px`, `28px` · columns `15px`, `45px` from 62rem | On a `.swiper`: the room between its slides, in px |
| `--pg-slider-shade` | `rgb(0 0 0 / 0.25)` · cards `0.5` · columns `0.3` · hero two bands | The veil over the picture — hero: a soft band from the top, for a header laid over it, and dark at the foot |
| `--pg-slider-control` | `#fff` | Arrows, dots, toggle |
| `--pg-slider-inset` | `1rem` · `1.75rem` from 62rem | Their distance from the edges |

## From code

| | |
| --- | --- |
| `initSlider()` | Starts every slider, and those rendered later; returns the cleanup |
| `getSlider(el)` | The Swiper behind a slider — a root or its id; columns: the first column's |
| `getSliders(el)` | Every Swiper behind it: one, or a column each |
| `pauseSlider(el)`, `playSlider(el)` | Hold, go on |
| `Swiper`, `SWIPER_VERSION` | The Swiper inside, and its version |

## Example

[`examples/static/index.html`](examples/static/index.html) — every type on
one page, with Lenis and without.

## License

MIT. Swiper inside: MIT, © Vladimir Kharlampidi.
