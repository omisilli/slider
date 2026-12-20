// The few types the package needs from Swiper — its options are passed
// through as they are; Swiper's own docs list them.
export type SwiperOptions = Record<string, unknown>;

export declare class Swiper {
    constructor(container: HTMLElement | string, options?: SwiperOptions);
    el: HTMLElement;
    slides: HTMLElement[];
    activeIndex: number;
    realIndex: number;
    previousIndex: number;
    /* On its way to a slide; at its last one (never with loop). */
    animating: boolean;
    isEnd: boolean;
    /* Where each slide starts, and how wide it is, along the track; how
       far the track has moved (≤ 0). */
    slidesGrid: number[];
    slidesSizesGrid: number[];
    translate: number;
    /* false while a finger or the mouse drags it: what ends a drag is not a press. */
    allowClick: boolean;
    destroyed: boolean;
    params: SwiperOptions;
    autoplay: { running: boolean; paused: boolean; start(): boolean; stop(): boolean; pause(): void; resume(): void };
    controller: { control: Swiper | Swiper[] | undefined };
    keyboard: { enabled: boolean; enable(): void; disable(): void };
    thumbs: { swiper: Swiper | null; update(initial?: boolean): void };
    slideNext(speed?: number): boolean;
    slidePrev(speed?: number): boolean;
    slideTo(index: number, speed?: number): boolean;
    slideToLoop(index: number, speed?: number): Swiper;
    update(): void;
    /* gallery: its small pictures from a row to a column, and back. */
    changeDirection(direction?: "horizontal" | "vertical", needUpdate?: boolean): Swiper;
    /* Manipulation: the gallery's filter takes slides out and puts them back. */
    appendSlide(slides: HTMLElement | HTMLElement[]): void;
    removeAllSlides(): void;
    destroy(deleteInstance?: boolean, cleanStyles?: boolean): void;
    on(event: string, handler: (swiper: Swiper, ...args: unknown[]) => void): void;
    off(event: string, handler?: (swiper: Swiper, ...args: unknown[]) => void): void;
}

export default Swiper;
