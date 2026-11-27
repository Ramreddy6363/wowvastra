export type Breakpoint = { slidesPerView?: number | "auto"; spaceBetween?: number; centeredSlides?: boolean };
export type Preset = {
  speed: number;
  delay?: number;
  loop: boolean;
  centeredSlides?: boolean;
  slidesPerView: number;
  spaceBetween: number;
  breakpoints?: Record<number, Breakpoint>;
};

/** Typed carousel presets: numbers come from the motion brief (section 5). */
export const heroPreset: Preset = { speed: 2000, delay: 8000, loop: true, slidesPerView: 1, spaceBetween: 0 };

export const tilesPreset: Preset = {
  speed: 500, delay: 3000, loop: false, slidesPerView: 1.5, spaceBetween: 4,
  breakpoints: { 320: { slidesPerView: 1.5 }, 480: { slidesPerView: 2 }, 576: { slidesPerView: 2 }, 768: { slidesPerView: 3 }, 992: { slidesPerView: 4 }, 1200: { slidesPerView: 4 } },
};

export const jewelleryPreset: Preset = {
  speed: 500, delay: 3000, loop: true, slidesPerView: 2, spaceBetween: 5,
  breakpoints: { 320: { slidesPerView: 2, spaceBetween: 5 }, 480: { slidesPerView: 3, spaceBetween: 5 }, 576: { slidesPerView: 3, spaceBetween: 5 }, 768: { slidesPerView: 5, spaceBetween: 5 }, 992: { slidesPerView: 6, spaceBetween: 10 }, 1200: { slidesPerView: 6, spaceBetween: 10 } },
};

export const luminousPreset: Preset = {
  speed: 1500, delay: 3000, loop: true, slidesPerView: 1, spaceBetween: 15,
  breakpoints: { 320: { spaceBetween: 15 }, 768: { spaceBetween: 15 }, 992: { spaceBetween: 30 } },
};

/** Desktop keeps the 640px cards from the design frame (slidesPerView "auto" + fixed slide width). */
export const vowsPreset: Preset = {
  speed: 300, delay: 3000, loop: true, centeredSlides: true, slidesPerView: 1.2, spaceBetween: 0,
  breakpoints: { 320: { slidesPerView: 1.2 }, 480: { slidesPerView: 1.2 }, 768: { slidesPerView: 1.3 }, 992: { slidesPerView: 1.3 }, 1200: { slidesPerView: "auto", spaceBetween: 60, centeredSlides: false } },
};

export const inWvPreset: Preset = {
  speed: 500, delay: 1000, loop: true, centeredSlides: true, slidesPerView: 1.5, spaceBetween: 30,
  breakpoints: { 320: { slidesPerView: 1.5, spaceBetween: 30 }, 576: { slidesPerView: 2.5, spaceBetween: 30 }, 768: { slidesPerView: 3.5, spaceBetween: 30 }, 992: { slidesPerView: 3.5, spaceBetween: 60 } },
};

export const processPreset: Preset = {
  speed: 500, delay: 3000, loop: true, slidesPerView: 1, spaceBetween: 15,
  breakpoints: { 320: { spaceBetween: 15 }, 768: { spaceBetween: 15 }, 992: { spaceBetween: 30 } },
};

export const founderPreset: Preset = { speed: 500, delay: 3000, loop: true, slidesPerView: 1, spaceBetween: 0 };
