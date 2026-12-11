# Swiper, inside the package

**Swiper 14.5.0** — https://swiperjs.com, MIT (`LICENSE` here, Vladimir Kharlampidi).

It comes with the package, so nothing loads Swiper from another CDN: a
release of `@plusguard/slider` and its Swiper are always the pair it was
tested with, and an address that starts serving a new major cannot break
a site.

| File         | What it is                                                                 |
| ------------ | -------------------------------------------------------------------------- |
| `swiper.mjs` | `swiper/swiper-bundle.min.mjs`, every module, bundled into one file (ESM)   |
| `swiper.css` | `swiper/swiper-bundle.min.css`, unchanged                                   |
| `swiper.d.mts`| the few lines of types the package needs                                   |
| `LICENSE`    | Swiper's licence, unchanged                                                 |

## A new Swiper

Tried with each Swiper release and kept current; the version above is the
one the package was last tested with.

```sh
npm pack swiper@<version> && tar xzf swiper-<version>.tgz
head -11 package/swiper-bundle.min.mjs > banner.txt
npx esbuild package/swiper-bundle.min.mjs --bundle --format=esm --minify \
    --legal-comments=none --banner:js="$(cat banner.txt)" --outfile=swiper.mjs
cp package/swiper-bundle.min.css swiper.css
cp package/LICENSE LICENSE
```

Then every example, with Lenis and without, on a phone and a computer;
the version here, in the package's `SWIPER_VERSION` and in its README.
