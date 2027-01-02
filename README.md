# slider

Ready-made sliders on [Swiper](https://swiperjs.com), set up from HTML
attributes: a full-screen banner, a side slider, columns that flow in
opposite directions, card rows, video and text in step, a product gallery
that filters by colour. With or without Lenis.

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
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@plusguard/slider@1.7.0/index.css" />
<script type="module">
    import { initSlider } from "https://cdn.jsdelivr.net/npm/@plusguard/slider@1.7.0/dist/index.js";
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
shape (16 / 9); from 64rem on, `--pg-slider-height` tall (500px —
`100svh` for a whole screen). A veil over the picture
(`--pg-slider-shade`) keeps the line on it readable.

#### With small pictures, a picture for each screen

```html
<section data-pg-slider="banner" data-pg-slider-effect="fade" data-pg-slider-autoplay="5000" data-pg-slider-loop>
    <div class="swiper">
        <div class="swiper-wrapper">
            <div class="swiper-slide">
                <div class="pg-imageGroup">
                    <picture>
                        <source media="(min-width: 64rem)"
                                srcset="wide-1-960.jpg 960w, wide-1-1920.jpg 1920w"
                                sizes="64rem" width="1920" height="585" />
                        <img src="phone-1-750.jpg"
                             srcset="phone-1-375.jpg 375w, phone-1-750.jpg 750w"
                             sizes="100vw" width="750" height="600" alt="…" />
                    </picture>
                </div>
            </div>
            <!-- more slides -->
        </div>
        <button type="button" data-pg-slider-prev aria-label="Previous slide"></button>
        <button type="button" data-pg-slider-next aria-label="Next slide"></button>
        <div data-pg-slider-dots="bullets"></div>
        <button type="button" data-pg-slider-toggle aria-label="Pause the slides">…</button>
    </div>
    <div class="swiper" data-pg-slider-thumbs>
        <div class="swiper-wrapper">
            <div class="swiper-slide"><div class="pg-imageGroup"><img src="thumb-1.jpg" alt="" width="130" height="130" loading="lazy" /></div></div>
            <!-- a small picture a slide, in the same order -->
        </div>
    </div>
</section>
```

```css
.banner { --pg-slider-ratio: 5 / 4; }
@media (min-width: 64rem) {
    .banner { --pg-slider-ratio: 1920 / 585; --pg-slider-height: auto; }
}
```

- **The small pictures** — a second `.swiper`, `data-pg-slider-thumbs`.
  From 64rem on they sit under the banner, round, `--pg-slider-thumb`
  wide (4.0625rem); a short row stays in the middle. The mouse passing
  over one shows its slide — no press needed; a bar
  (`--pg-slider-accent`) marks the one in sight, and the dots step
  aside. On a phone they are hidden: the dots and a finger do it. The
  arrows and the dots go in the big `.swiper`, so they sit on the
  picture and not on the row under it.
- **A picture for each screen** — a wide screen and a phone often want
  another crop, not the same picture smaller: `<picture>`, a `<source
  media>` for the wide one, the `<img>` the phone's (mobile first). Each
  gives sizes for the browser to choose from (`srcset` + `sizes`), and
  `width` / `height` on both, so the box holds its shape before the
  picture comes. Only the one for the screen is fetched.
- **The box keeps the picture's shape** — `--pg-slider-ratio` per screen;
  `--pg-slider-height: auto` from 64rem on lets the ratio hold there too,
  instead of a fixed height.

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
sit at the picture's sides, the dots at its foot. From 64rem on, the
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

From 64rem on Swiper moves them, one card a press: 5.5 across, 6.5 from
80rem, 8 from 96rem (`--pg-slider-cards`). The arrows
go wherever they are in the root; at the ends they fade. A card wholly
past the start is hidden, so its sliver in the padding does not show.
Two fingers sideways on a trackpad, or the wheel with Shift, take the row
along as far as they go; then the nearest card comes to the start. Up and
down stays the page's.
Under 64rem Swiper is off — the row is the browser's own sideways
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

4 across, 5 from 80rem, 6 from 96rem, 23px between; under 64rem the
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
columns' own on a phone, across the words too from 64rem on. They move only by themselves:
a finger, the wheel and the arrow keys stay the page's, to scroll past,
and the mouse over them does not hold them.
On a phone the columns come first, side by side, each picture as wide
as its column and `--pg-slider-tile` tall; from 64rem on, the words are
at the left and every picture a square of `--pg-slider-tile`.

Round and round with few pictures: Swiper's loop copies nothing — it
carries pictures from one end to the other, so it needs those in sight
and half as many again. With too few, the package copies the column's
pictures, whole rounds, before Swiper starts; the copies are hidden from
screen readers and the Tab key, and go with the slider.

### hero

A whole screen of pictures and videos, and the words over them:

```html
<section data-pg-slider="hero" data-pg-slider-autoplay="6000" data-pg-slider-films="end" data-pg-slider-speed="1500" data-pg-slider-loop>
    <div class="swiper">
        <div class="swiper-wrapper">
            <div class="swiper-slide">
                <div class="pg-imageGroup">
                    <picture>
                        <source media="(min-width: 48rem)" srcset="film-wide.jpg" />
                        <img src="film-phone.jpg" alt="" />
                    </picture>
                    <video muted playsinline loop preload="none">
                        <source media="(min-width: 48rem)" src="film-wide.mp4" type="video/mp4" />
                        <source src="film-phone.mp4" type="video/mp4" />
                    </video>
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
    <button type="button" data-pg-slider-down="pill" aria-label="On down the page"></button>
    <button type="button" data-pg-slider-toggle aria-label="Pause the films">…</button>
</section>
```

`--pg-slider-height` tall (`100svh`). The words are a second `.swiper`,
`data-pg-slider-text`, a slide for each picture: it fades as the
pictures move and follows a finger too (Swiper's controller), and what
carries `data-swiper-parallax` drifts as they change. Only the words in
sight can be read aloud or reached by a key. On a phone they sit at the
foot in the middle, above the dots; from 64rem at the bottom left. A
picture slowly comes closer while it is in sight. The words drift past
their box as they change: only the screen's edge cuts them. Moved by
`-150%` of their width, as above, the leaving and the coming words
never meet. The mouse does not
hold a hero — it is all of the screen; a key in it, the toggle, the
screen and the tab do.

### gallery

A product's pictures: the big one, the small ones under it, and buttons
that go to a colour — or leave only it.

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
  slide for each big one, in the same order. Pressed, it shows its own —
  with a mouse, passing over it is enough. The one in sight is ringed in
  `--pg-slider-accent` and comes to the row's middle; near the row's ends
  the row stops at its end. A screen reader and a key have the dots and
  the arrows for the same.
- **The colours** — a button with `data-pg-slider-filter="black"` goes
  to the nearest slide with `data-pg-slider-tag="black"` (a slide may
  carry more than one, spaces between; of two as near, the one ahead);
  `=""` goes to the first. The button of the slide in sight is the
  pressed one (`aria-pressed`): moving on to a tan picture presses tan.
  A button pressed at the start goes to its slide from the start. What is
  in a button — a swatch, a picture — is the site's; a ring goes round
  it.
- **Only one colour** — `data-pg-slider-filter-mode="only"` on the root:
  a button leaves only its slides, and their small pictures; `=""`
  brings them all back. The dots count only those in sight. The button
  pressed at the start is shown from the start; a kind with no picture
  shows them all, never an empty gallery.
- **Whole** — a link with `data-pg-slider-zoom` opens its `href`, and the
  others in sight, in a dialog: a finger, the arrows and the keys move it;
  the button, `Esc` or a press beside the picture close it. Its name is
  the attribute's value; the close button's is
  `data-pg-slider-close` on the root (`Close`), the arrows' are the
  gallery's own. The page stays still under it, with Lenis too, and the
  sliders behind do not hear the keys. The gallery behind moves with it —
  its small pictures, its dots and its colour follow the picture in the
  dialog. Closed, a key goes on from the link of the picture last looked
  at. Until a picture is there its box already has the picture's shape, by
  the `width` and `height` of the one in the gallery, and nothing moves as
  it comes.
- **Or with [fancybox](https://github.com/omisilli/fancybox)** — zoom, a
  slideshow, the other pictures beside it, an address for each: the links
  carry `data-pg-fancybox="photos"` in place of `data-pg-slider-zoom`, and
  the page calls `initFancybox()` (1.3.0 on). The gallery moves with it just
  the same.

Below 64rem the arrows sit on the picture and the dots are white; from
64rem the small pictures do the arrows' work and the dots sit on a pill.
A gallery is never round: `data-pg-slider-loop` is left out.

#### The small pictures at the side

The same markup, the small pictures in a column at the big one's left —
as tall as it, moving up and down with it (the wheel scrolls them), round
arrows on the big picture and no dots. Where they go is a screen's
choice, so it is CSS's: `--pg-slider-thumbs-at: side` (default `under`).
The package reads it, again as the screen changes, and writes
`data-pg-slider-thumbs-at="side"` on the root for its own CSS. Here from
64rem; on a phone they stay a row under the picture:

```css
.listing {
    --pg-slider-ratio: 4 / 5;
}
@media (min-width: 64rem) {
    .listing {
        --pg-slider-thumbs-at: side;
        --pg-slider-thumb: 5rem; /* the column's width */
    }
}
```

The two `.swiper`s share a parent, which becomes a grid: the column, then
the big picture. Put in a grid or a flex row of the page's own, that
parent wants `min-width: 0` — Swiper's slides are as wide as their
`.swiper`, and an item left to its content would grow with them.

### variants

A product card, its colours under it — a shop's list, many cards on a
page:

```html
<article data-pg-slider="variants">
    <div class="swiper">
        <div class="swiper-wrapper">
            <!-- every colour's photos, each slide tagged with its colour -->
            <div class="swiper-slide" data-pg-slider-tag="red"><a class="pg-imageGroup" href="/red"><img src="red-1.jpg" alt="" width="480" height="480" loading="lazy" /></a></div>
            <div class="swiper-slide" data-pg-slider-tag="red"><a class="pg-imageGroup" href="/red"><img src="red-2.jpg" alt="" width="480" height="480" loading="lazy" /></a></div>
            <div class="swiper-slide" data-pg-slider-tag="steel"><a class="pg-imageGroup" href="/steel"><img src="steel-1.jpg" alt="" width="480" height="480" loading="lazy" /></a></div>
        </div>
        <div data-pg-slider-dots="bullets"></div>
    </div>
    <div class="swiper" data-pg-slider-swatches role="group" aria-label="Colour">
        <div class="swiper-wrapper">
            <button class="swiper-slide" type="button" data-pg-slider-filter="red" aria-pressed="true" aria-label="Red">
                <span class="pg-imageGroup"><img src="red-small.jpg" alt="" width="88" height="88" loading="lazy" /></span>
            </button>
            <button class="swiper-slide" type="button" data-pg-slider-filter="steel" aria-pressed="false" aria-label="Steel">…</button>
        </div>
    </div>
    <p data-pg-slider-tag="red">L52004750 · 99.000 TL</p>
    <p data-pg-slider-tag="steel">L52005797 · 441.000 TL</p>
</article>
```

- **The colours** — a second `.swiper`, `data-pg-slider-swatches`, a
  button a colour (`data-pg-slider-filter`). The one pressed —
  `aria-pressed="true"` in the markup, the first at the start — leaves
  only its photos. The row stays under the mouse: a colour wholly in
  sight does not move it, even with the room beside it under an arrow;
  one half out of sight, or under an arrow, comes just whole and stays
  under the mouse. While there are more colours that way and the mouse
  is on the card, an arrow sits at each end, as big as a colour, in a box of its own
  (`--pg-slider-ground`, white), a clean edge and its shadow over the
  colours. The mouse on it goes along a colour at a time, on and on while
  it stays — no press needed; a press goes one more. For the mouse only —
  a key goes through the colours, each coming whole, and a finger drags
  the row. No press needed; only a press changes the colour,
  and as the mouse leaves the pressed one comes back into sight. A finger
  drags the row.
- **What goes with a colour** — anything else in the card with a
  `data-pg-slider-tag` (a code, a price, a link) shows only while its
  colour is pressed.
- **The photos** — `--pg-slider-ratio` (4 / 5), the product whole in its
  box (`object-fit: contain`). The mouse moving across them goes through
  them — its place across them is the photo's — and back to the first as
  it leaves; a finger swipes. The dots are bars along their foot: on a
  phone always, with a mouse while it is over the card.
- **Many on a page** — the arrow keys stay the page's, and a mouse
  never drags the photos: it goes through them by moving. Never round:
  no loop. The grid of cards is the site's.

#### With sizes, colours as dots

```html
<article data-pg-slider="variants">
    <div class="swiper">
        <div class="swiper-wrapper">
            <div class="swiper-slide" data-pg-slider-tag="black"><a class="pg-imageGroup" href="/pant?color=black"><img src="black-1.jpg" alt="" width="600" height="900" loading="lazy" /></a></div>
            <div class="swiper-slide" data-pg-slider-tag="pink"><a class="pg-imageGroup" href="/pant?color=pink"><img src="pink-1.jpg" alt="" width="600" height="900" loading="lazy" /></a></div>
        </div>
        <div data-pg-slider-dots="bullets"></div>
        <!-- a colour's sizes, tagged with the colour, inside the photos' .swiper -->
        <div data-pg-slider-sizes data-pg-slider-tag="black">
            <p>Pick a size</p>
            <a href="/pant?color=black&size=s" aria-label="Pant, Black, size S">S</a>
            <a href="/pant?color=black&size=m" aria-label="Pant, Black, size M">M</a>
            <span aria-disabled="true">L<span class="sr-only">, sold out</span></span>
        </div>
        <div data-pg-slider-sizes data-pg-slider-tag="pink">…</div>
    </div>
    <a href="/pant">Lily Fleece Lounge Pant</a>
    <div class="swiper" data-pg-slider-swatches role="group" aria-label="Colour">
        <div class="swiper-wrapper">
            <button class="swiper-slide" type="button" data-pg-slider-filter="black" aria-pressed="true" aria-label="Black"><span style="--pg-slider-colour: #141414"></span></button>
            <button class="swiper-slide" type="button" data-pg-slider-filter="pink" aria-pressed="false" aria-label="Pink"><span style="--pg-slider-colour: #e7a1c4"></span></button>
        </div>
    </div>
</article>
```

- **A colour as a dot** — in its button a `<span>` with
  `--pg-slider-colour` instead of a small photo: round, the pressed one
  ringed in `--pg-slider-accent`.
- **The sizes** — `data-pg-slider-sizes`, one for each colour, tagged
  like its photos: only the pressed colour's show. Each size is a link
  to the product in that colour and size — the site's page picks it up.
  A size sold out is a `<span aria-disabled="true">`: faded, a line
  across it, no link. A child that is neither (a heading) takes a line
  of its own.
- **A few colours, then "+N"** — `data-pg-slider-more="4"` on the
  colours' `.swiper`: four show and a "+N" button after them. Pressed,
  the rest show, the row growing down a line instead of along, and the
  button goes — no closing. The colour pressed at the start always
  shows. The row is no Swiper then: it wraps. A screen reader hears
  "10 more colours" — `data-pg-slider-more-label="{n} renk daha"` for
  other words.
- **Where** — with a mouse over the photos' foot, on
  `--pg-slider-panel`, while the mouse is on the card or a key is in it;
  the mouse over them leaves the photo in sight. On a phone under the
  photos, always. The dots go to the photos' top.

### Videos, in any type

A `<video>` in a slide plays — muted, from its start — while its slide
is the one in sight and the slider goes. Held, off screen, in a hidden
tab or with reduced motion, it waits on its poster. Give it `muted`,
`playsinline` and a `poster`; `preload="none"` keeps the page light until
it plays. The film of a slide that leaves plays on until it is out of
sight, then goes back to its start.

**How long a film's slide stays** — with `data-pg-slider-autoplay`:

- **As long as the film:** `data-pg-slider-films="end"` on the root. The
  move begins its own time (`data-pg-slider-speed`) before the film's end,
  so the next slide is in just as the film runs out and it never stands
  still on the screen. Slides with a picture stay the autoplay's ms — and
  so does one whose film cannot play: low power, a lost file, a line too
  slow. The ring dots draw the film's time.
- **As long as every slide:** without it. A film shorter than that goes
  round again if it has `loop`.
- **One slide its own time:** `data-swiper-autoplay="3000"` on the
  `.swiper-slide` — Swiper's own; it wins over the film.

**The next film is fetched while one plays** — once the one in sight has
all it needs, so the two never share a slow line; not with the browser's
data saver on. The rest wait.

**A film for a phone, another for a wide screen:** `<source media>` in the
`<video>`, the wide one first, the phone's last and without `media`, as
in the [hero](#hero). Only the one the screen takes is fetched; a phone
turned, or a window made wider, takes the other. A `poster` is one for all,
so for a cover each put a `<picture>` just before the `<video>`, and no
`poster`: it shows until the film plays, then the film comes over it. Make
the cover the film's first frame and nobody sees the change.

**While it is on its way** — its turn has come and it cannot play yet — the
`<video>` carries `data-pg-slider-loading`, until it plays: for a shine over
its cover, say (see [In practice](#in-practice-with-our-other-packages)).

### Ring dots

`data-pg-slider-dots="rings"`, any type: a dot for each slide, and round
the one in sight the time to the next drawn as it goes; the others dim,
as Swiper's own — it stops when
the slider holds. Without autoplay the ring is whole.

### On down the page

`data-pg-slider-down`, any type: a button that takes the page on to what
comes after the slider — gliding, or at once with reduced motion. It
stops under a fixed header if the page has a `scroll-padding-top`.

```html
<button type="button" data-pg-slider-down="pill" aria-label="On down the page"></button>
<a href="#collection" data-pg-slider-down="mouse" aria-label="To the collection"></a>
```

- `="pill"` — a tall round button at the right, a little over the middle.
  Where the arrows are at the sides it would sit on the next one: the
  mouse there.
- `="mouse"` — a mouse at the foot, in the middle, over the dots; a
  hero's words on a phone move up for it.
- No value — the press only; where it sits and how it looks are the
  site's.
- **A link** goes to its `#id` instead. With `data-pg-anchor` on it too,
  [`@plusguard/anchor`](https://github.com/omisilli/anchor) moves the page
  — its time and curve, or your Lenis's. Without, the browser's own smooth
  scroll, on a page with Lenis as well.

## Across the page, the inside contained

A wide slider can sit three ways — the page's part is the first two, the
package's the third:

- **In the page:** in the site's own column.
- **Full bleed:** across the whole width — on the site, for instance
  `margin-inline: calc(50% - 50vw)`.
- **Full bleed, contained:** the same, with `data-pg-slider-contain` on
  the root — or on a band round a few, as two rows of cards. The pictures
  go on to the edges; what sits on them stays in a middle
  `--pg-slider-contain` wide (`120rem` — 1920px): banner and backdrop
  their arrows and toggle, hero its words and toggle, cards their row,
  side and columns their words (the pictures go on to the edge). Below
  that width nothing moves; above it `--pg-slider-side` is the room at
  each side — a page's own part in the root, a row's title, lines up with
  `padding-inline: calc(var(--pg-slider-edge) + var(--pg-slider-side, 0px))`.

## From one slide to the next

`data-pg-slider-effect`: `slide` (default) or `fade` — one picture fades
into the next. Either type.

## Moving by itself

`data-pg-slider-autoplay="5000"`: five seconds on each slide. It holds
under the mouse, while a key is in it (so a link on a slide can be read
and pressed), off screen and in a hidden tab, and goes on after. A dot or
an arrow pressed with the mouse or a finger does not hold it.

- **A button holds it:** `data-pg-slider-toggle` — `aria-pressed="true"`
  while held, hidden while there is nothing to hold. Moving by itself for
  more than five seconds, a slider should have one.
- **From code, or a React prop:** `data-pg-slider-paused` on the root —
  `pauseSlider(el)` and `playSlider(el)` write it; the toggle shows it.
- **On under the mouse too:** `data-pg-slider-hover="go"` on the root — the
  toggle alone decides. For a banner with little to read, where the mouse
  often rests; a key in it still holds it.
- **Reduced motion:** it starts held, and every move is instant; the
  toggle is there to let it go on.

## What loads, and when

`loading="lazy"` on every picture but the one seen as the page opens. A lazy
picture loads as it nears the screen; one on the next slide is off to the
side, so the package loads it — but only once **the slider** is a screen away
or nearer. A page of ten sliders opens with the first one's picture, not with
thirty.

A `<picture>` works wherever an `<img>` does, in every type: AVIF with a JPEG
behind it, the file as wide as the picture is drawn (`srcset`, `sizes`), another
crop for a phone (`<source media>`).

### Before the data: a slider that waits

Slides that come later — a fetch, a component not there yet — can have a
stand-in: the same root and classes, empty boxes in place of pictures, and
**`aria-busy="true"`** on the root. The package's CSS lays it out as the real
one will be, row, columns and all; its script leaves it alone.

```html
<div class="shelf" data-pg-slider="cards" aria-busy="true">
    <div class="swiper">
        <div class="swiper-wrapper">
            <div class="swiper-slide"><div class="pg-imageGroup" data-pg-skeleton></div></div>
            <!-- as many as are seen at once -->
        </div>
    </div>
</div>
```

Put the real slider in its place, or the real slides in it and take
`aria-busy` away: it starts then. The grey here is
[`@plusguard/skeleton`](https://github.com/omisilli/skeleton)'s; any will do.

## Under the mouse — a mouse only

Everything that answers the mouse — a card that grows, a veil that
lifts, arrows that come, a button that fades — is inside
`@media (hover: hover)`, in the package and in the examples. On a
phone a tap leaves the browser thinking the finger is still "over" what
it touched; none of it sticks there. Holding a slider under the mouse
listens for a mouse too (`pointerType`), never a finger. Keep your own
styles on the slider the same way.

## The keyboard and screen readers

The arrow keys move one slider, however many are on the page: the one last
used — pressed, dragged, moved with two fingers on a trackpad, reached by
Tab — while at least half of it is on screen; else the one that takes up the
most of the screen. Under an open layer (a dialog, a story, a menu over the
page) none moves. Swiper's
accessibility module is on: the slider is a "carousel", each slide a
"slide" called "2 / 5", the change is said in a live region while nothing
moves by itself. The arrows' `aria-label` is what is heard — write it in
the page's language; the dots' `aria-label` too, with `{{index}}` for the
number ("Go to slide {{index}}").

## Attributes

| Attribute | On | What it does |
| --- | --- | --- |
| `data-pg-slider` | the root | The type: `banner`, `backdrop`, `side`, `cards`, `columns`, `hero`, `gallery`, `variants` |
| `data-pg-slider-autoplay` | the root | ms on each slide; none: it waits for a hand |
| `data-swiper-autoplay` | a slide | Swiper's own: ms on this slide alone |
| `data-pg-slider-hover` | the root | `go` — it moves on under the mouse too |
| `data-pg-slider-films` | the root | `end` — a film's slide stays until its film has run |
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
| `data-pg-slider-down` | a button, a link | On to what comes after the slider, or to the link's `#id` · `pill` a tall round button at the right · `mouse` a mouse at the foot |
| `aria-busy="true"` | the root | A stand-in: laid out, not started, until it is taken away |
| `data-pg-slider-loading` | a `<video>` | Written while it is to play and is not there yet |
| `data-pg-slider-playing` | a `<video>` | Written once it plays: it comes over the `<picture>` before it |
| `data-pg-slider-ready` | the root | Written once Swiper is on (cards: from 64rem only) |
| `data-pg-slider-out` | a slide | cards: written on one wholly past the start, hidden |
| `data-pg-slider-text` | a `.swiper` | hero: the words, moving with the pictures |
| `data-pg-slider-thumbs` | a `.swiper` | banner, gallery: the small pictures, a slide for each big one |
| `data-pg-slider-thumbs-at` | the root | gallery: `side` — written from `--pg-slider-thumbs-at`, for the package's CSS |
| `data-pg-slider-filter` | a button | gallery: goes to the nearest slide of its kind · `""` the first · variants: a colour, leaving only its slides |
| `data-pg-slider-swatches` | a `.swiper` | variants: the row of colour buttons |
| `data-pg-slider-more` | the colours' `.swiper` | variants: how many colours show at first; a "+N" shows the rest, a line down |
| `data-pg-slider-more-label` | the colours' `.swiper` | variants: the "+N" button's words for a screen reader, `{n}` the count (`{n} more colours`) |
| `data-pg-slider-sizes` | an element in the photos' `.swiper` | variants: a colour's sizes — tag it with the colour; links, a sold out one `aria-disabled="true"` |
| `data-pg-slider-filter-mode` | the root | gallery: `go` (default) · `only` — a button leaves only its kind's slides, `""` all |
| `data-pg-slider-tag` | a slide | gallery, variants: its kinds, spaces between · variants: on anything else in the card too, shown only for its colour |
| `data-pg-slider-zoom` | a link on a slide | gallery: opens its `href` whole; the value names the dialog |
| `data-pg-slider-close` | the root | gallery: the dialog's close button's name (`Close`) |
| `data-pg-slider-grow` | the root | cards: whole 16 / 9 cards that grow under the mouse |
| `data-pg-slider-contain` | the root, or a band round a few | Across the page, the inside in a middle `--pg-slider-contain` wide |

## CSS

Screen widths are Tailwind's — `sm` 40rem, `md` 48rem, `lg` 64rem, `xl`
80rem, `2xl` 96rem — mobile first, with `min-width`.

| Variable | Default | |
| --- | --- | --- |
| `--pg-slider-ratio` | `16 / 9` · cards `1` · gallery `2 / 3` · variants `4 / 5` | banner: the slide's shape on a phone, and from 64rem with `--pg-slider-height: auto` · side, cards, gallery, variants: always |
| `--pg-slider-thumb` | banner `4.0625rem` · gallery `6.25rem` · at the side `5rem` | banner, gallery: a small picture's width |
| `--pg-slider-thumbs-at` | `under` | gallery: `side` — the small pictures a column at the big one's left; a screen's choice |
| `--pg-slider-thumbs-gap` | `1rem` | gallery, at the side: between the column and the big picture |
| `--pg-slider-swatch` | `2.75rem` | variants: a colour's width |
| `--pg-slider-colour` | `currentColor` | variants: a colour dot's colour, on the span in its button |
| `--pg-slider-panel` | `rgb(255 255 255 / 0.95)` | variants: the ground of the sizes over the photos |
| `--pg-slider-ground` | `#fff` | variants: the ground of the row's arrows |
| `--pg-slider-step-colour` | `#000` | variants: the chevron of the row's arrows, on their ground |
| `--pg-slider-step-shadow` | `rgb(0 0 0 / 0.22)` | variants: the shadow of the row's arrows, over the colours |
| `--pg-slider-viewer-shade` | `rgb(30 30 30 / 0.87)` | gallery: the dialog's ground — the gallery moving behind shows through. The dialog is on `<body>`: set it on `:root` |
| `--pg-slider-height` | `500px` · hero `100svh` | banner: its height from 64rem on (`auto`: by `--pg-slider-ratio`) · hero: always · columns: theirs (`465px`; `555px` from 64rem) |
| `--pg-slider-min` | `0` | backdrop: the least height |
| `--pg-slider-accent` | `currentColor` · cards `#18181b` · gallery `#de0404` | side, from 64rem: the controls under the words · banner: the bar under the small picture in sight · cards: the arrows · gallery: the rings and the dot in sight · variants: the bars and the pressed colour |
| `--pg-slider-cards` | `5.5` · `6.5` · `8` | cards, from 64rem: how many across |
| `--pg-slider-card` | `37vw` · `25vw` · `20vw` | cards, under 64rem: one card's width |
| `--pg-slider-edge` | `15px` · `28px` from 64rem | cards: the room at the row's ends |
| `--pg-slider-shade-hover` | `rgb(0 0 0 / 0.2)` | cards: the veil under the mouse |
| `--pg-slider-line` | `rgb(128 128 128 / 0.3)` | columns: the line above and below them; `transparent` for none |
| `--pg-slider-tile` | `13.125rem` | columns: a picture's height on a phone, its side from 64rem on |
| `--pg-slider-column-gap` | `1rem` · `2.8rem` from 64rem | columns: between the columns |
| `--pg-slider-space` | `0` · cards `15px`, `20px`, `28px` · columns `15px`, `45px` from 64rem | On a `.swiper`: the room between its slides, in px |
| `--pg-slider-shade` | `rgb(0 0 0 / 0.25)` · cards `0.5` · columns `0.3` · hero two bands | The veil over the picture — hero: a soft band from the top, for a header laid over it, and dark at the foot |
| `--pg-slider-control` | `#fff` | Arrows, dots, toggle |
| `--pg-slider-inset` | `1rem` · `1.75rem` from 64rem | Their distance from the edges |
| `--pg-slider-down-at` | pill `0.9375rem` · `2.3125rem` from 64rem · mouse `2.8125rem`, over dots `4.25rem` | `data-pg-slider-down`: from the right edge · from the foot |
| `--pg-slider-contain` | `120rem` | With `data-pg-slider-contain`: the widest the inside gets; `--pg-slider-side` is what it leaves at each side |

## From code

| | |
| --- | --- |
| `initSlider()` | Starts every slider, and those rendered later; returns the cleanup |
| `getSlider(el)` | The Swiper behind a slider — a root or its id; columns: the first column's |
| `getSliders(el)` | Every Swiper behind it: one, or a column each |
| `pauseSlider(el)`, `playSlider(el)` | Hold, go on |
| `Swiper`, `SWIPER_VERSION` | The Swiper inside, and its version |

## React (Next)

```tsx
"use client";

import { useEffect } from "react";
import { initSlider } from "@plusguard/slider";

export function SliderInit() {
    useEffect(() => initSlider(), []);
    return null;
}
```

Mount it once, high in the tree: it starts every slider, those rendered
later too, and destroys one taken away. If `initSlider` is called again
before the first cleanup runs (React remounting in development), only the
newest call answers.

Swiper moves the slides it is given — looping, from one end to the other;
a gallery's colours take some out and put them back. So React must not
add, take away or reorder slides afterwards. What a slide holds can
change freely; for other slides, or another setting read at the start
(dots, loop, autoplay, effect), give the root a key made of them — a new
key is a new slider, built afresh:

```tsx
<div key={JSON.stringify([slides.map((s) => s.src), dots, loop])} data-pg-slider="banner" data-pg-slider-loop={loop ? "" : undefined}>
```

`data-pg-slider-paused` is a prop like any other. The toggle writes it
too, unseen by React — React writes it again only when the prop changes.
The gallery's dialog is built on `<body>`, outside React's markup. See
[`examples/react/Example.tsx`](examples/react/Example.tsx).

## In practice, with our other packages

The example page once more, the way we would build it on a site — start from
this one: [`examples/in-practice/static`](examples/in-practice/static/index.html),
[`examples/in-practice/react`](examples/in-practice/react/Example.tsx), and
the look they share, [`example.css`](examples/in-practice/example.css).

| Package | What it does there |
| --- | --- |
| `skeleton` | Grey before the data — the pictures, the words, the product cards — each the size of the real one; a shine over a film's cover until it plays |
| `image` | Each picture's box is grey until its file is there, in the window a picture opens in too |
| `loading-progress` | The line along the top, until nothing on the page is `aria-busy`; again for that window's pictures, above it |
| `scrollbar`, Lenis | The page's scroll and its bar; both stand still while the window is open |

- **The grey is the slider itself**, waiting: see
  [above](#before-the-data-a-slider-that-waits). Nothing about sizes is
  written twice, and nothing moves when the real one comes; only how many
  lines the words take is the page's to say.
- **A picture's box** carries both marks — `data-pg-image-frame` and
  `data-pg-skeleton` — and the `<img>` `data-pg-image`. The gallery's window
  takes them over from the picture pressed, so its big ones are grey too:

  ```html
  <a class="pg-imageGroup" href="large.jpg" data-pg-slider-zoom="Knee-highs" data-pg-image-frame data-pg-skeleton>
      <picture>
          <source type="image/avif" srcset="a-600.avif 600w, a.avif 1200w" sizes="(min-width: 48rem) 23rem, 100vw" />
          <img data-pg-image loading="lazy" src="a.jpg" alt="" width="1200" height="1800" />
      </picture>
  </a>
  ```

  ```css
  /* The shine stops when the picture is there, or could not be. */
  [data-pg-skeleton]:has([data-pg-image-state]) { background-image: none; animation: none; }
  ```
- **A picture's link is not a page's.** `loading-progress` starts its line for
  any link to another address, and a zoom link has one. Tell it so:
  `data-pg-loading-progress="off"` on the pictures' element.
- **The line above the window.** A modal `<dialog>` is over any `z-index`; the
  line is a popover, shown again as each wait starts (`ask`, in the example).
- **A film on its way:** a second skeleton after the video, shown by slider's
  mark once the cover is there:

  ```html
  <video muted playsinline preload="none">…</video>
  <div class="wait" data-pg-skeleton></div>
  ```

  ```css
  .wait { position: absolute; inset: 0; pointer-events: none; }
  .wait:not(.pg-imageGroup:has([data-pg-image-state]) > [data-pg-slider-loading] + .wait) { display: none; }
  ```
- **Lenis with `autoToggle: true`** stops while the window is open.

Lenis with our own bar is what we recommend, and what the page opens with; two
switches show it without either, in the address like the others: `?lenis=0`,
`?bar=0`. It stands on the skeleton every site of ours has — the page in
`.pg-bodyUp`, the footer in `.pg-bodyDown`, both in `.pg-body`.

The box at the top left is the example's, not the page's: how long the
made-up server takes, from 0 to 5 seconds. On a site, leave out its files —
`demo.css`, `static/demo.js` and `react/DemoWait.tsx`.

## Example

[`examples/static/index.html`](examples/static/index.html) — every type on
one page, with Lenis and without; each wide one with a Width switch —
in the page, full bleed, full bleed with the inside contained.

- [`examples/react/Example.tsx`](examples/react/Example.tsx) — the same page
  as components for Next (App Router): the start for the root layout, a
  component a type — `Banner` (its dots, loop and autoplay as props),
  `Backdrop`, `Side`, `Columns`, `CardRow`, `GrowingCards`, `Hero`,
  `Gallery`, `ShowcaseBanner`, `VariantCard`, `OutfitCard` — each keyed by
  its slides, the wide ones with `bleed` and `contain`; then the page. What
  they show is in [`data.ts`](examples/react/data.ts).

## License

MIT. Swiper inside: MIT, © Vladimir Kharlampidi.
