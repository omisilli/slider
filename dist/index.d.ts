import Swiper from "../vendor/swiper/swiper.mjs";
import type { SwiperOptions } from "../vendor/swiper/swiper.mjs";
export { Swiper };
export type { SwiperOptions };
/** The Swiper inside — the one this release was tested with. */
export declare const SWIPER_VERSION = "14.5.0";
/** This package's version: kept in step with package.json. */
export declare const VERSION = "1.3.0";
/** The Swiper behind a slider — a root, or its id — for anything else Swiper can do. Columns: the first column's. */
export declare function getSlider(target: Element | string): Swiper | undefined;
/** Every Swiper behind a slider: one, or a column each. */
export declare function getSliders(target: Element | string): Swiper[];
export declare function pauseSlider(target: Element | string): void;
export declare function playSlider(target: Element | string): void;
/**
 * Start every slider on the page, and those rendered later — a route
 * change, a list that arrives; one taken away is destroyed. Returns the
 * cleanup for a React effect. Only the newest call answers.
 */
export declare function initSlider(): () => void;
