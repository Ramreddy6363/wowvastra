# Motion

All timing comes from tokens in `app/tokens.css`; keyframes live in `app/globals.css`. Items marked **(addition)** are not on the reference site and are all controlled by `lib/motion-config.ts` (`MOTION_ADDITIONS = false` removes them).

Global reduced-motion rule (`tokens.css`): every animation and transition is clamped to 0.01ms, animation iteration count 1, smooth scroll off. `usePrefersReducedMotion()` (`lib/usePrefersReducedMotion.ts`) feeds Swiper and video.

## Tokens
`--motion-duration-{instant 100, fast 300, normal 500, slow 1500, cinematic 2000}ms`, `--motion-autoplay-{default 3000, hero 8000}ms`, `--motion-ease-{standard, inout, soft}`, `--motion-distance-reveal 20px`.

## Keyframes
| Name | Use | Reduced-motion fallback |
|---|---|---|
| `fadeInUp` | Hero headline + button, 700ms soft ease, button +120ms | opacity-only fade, 300ms |
| `menu-open` | Mega menu, dropdowns, 300ms | instant |
| `slide-up` | Accordion content, 400ms | instant |
| `marquee` | Cart currency ticker, 10s linear, pauses on hover/focus | static text |
| `spinner-rotate` / `spinner-dash` | Loading icons | instant |
| `skeleton-pulse` **(addition)** | Skeletons, video loading | instant |
| `reveal` **(addition)** | Scroll reveal, 500ms soft ease, 80ms stagger (max 6) | shown immediately |
| `heart-pulse` **(addition)** | Wishlist toggle 1 → 1.2 → 1, 300ms | instant |
| `drawer-in/out`, `fade-in/out` | Mobile drawer and filter panel, 500ms over fading backdrop | instant |
| `panel-drop` **(addition)** | Search panel, 300ms, 12px drop | instant |

## Carousels (`lib/sliderPresets.ts`, `components/ui/Slider*.tsx`, `components/home/HeroSwiper.tsx`)
All use `effect: "slide"`, Swiper modules Navigation, Pagination, Autoplay, A11y, Keyboard, FreeMode. Autoplay pauses on hover, focus-within and tab hidden, is disabled under reduced motion, and has a visible Play/Pause button. Slides announce "Slide n of N"; dots are buttons labelled "Go to slide n". Swiper loads lazily (400px before the viewport) behind a static server-rendered row.

| Section | speed | delay | loop | slidesPerView by breakpoint | gap | controls |
|---|---|---|---|---|---|---|
| Hero (9) | 700 | 5000 | yes | 1 | 0 | arrows + dots + pause |
| Curated | 400 | 4000 | no | 320:1.5 480:2 576:2 768:3 992:4 1200:4 | 4 | arrows |
| Jewellery | 400 | 4000 | yes | 320:2 480:3 576:3 768:5 992:6 1200:6 | 5 / 10 at 992 | arrows |
| Luminous | 600 | 4500 | yes | 1 | 15 / 30 at 992 | arrows |
| WV Vows | 300 | 4500 | yes, centered | 320:1.2 480:1.2 768:1.3 992:1.3 (1200+: auto, 640px cards, gap 60) | 0 | none |
| In WV | 450 | 3000 | yes, centered | 320:1.5 576:2.5 768:3.5 992:3.5 | 30 / 60 at 992 | arrows |
| Couture Process | 450 | 4500 | yes | 1 (also driven by the open accordion step) | 15 / 30 at 992 | dots |
| Founder (5) | 450 | 4500 | yes | 1 | 0 | dots |

Speeds were shortened from the original brief (2000/500/1500) after feedback that the slides felt slow and laggy. The first hero slide is "Exclusive Designer Wear". The play/pause button of every carousel except the hero is visually hidden and appears on keyboard focus.

Deviation: from 1200px the Vows slider keeps the design frame's 640px cards instead of 1.3 per view.

## Interaction
- Cards and tiles: image `scale(1.03)` 300ms ease-in-out on hover and focus-within; second image cross-fades when present; name underline thickness 100ms. Reduced motion: no scale.
- Buttons, chips, links, inputs: colour transitions 300ms ease-in-out, press 100ms. Focus ring is never animated.
- Mega menu: 120ms hover intent, `menu-open`, Esc closes and returns focus.
- Mobile drawer and filter panel: slide from left 500ms, backdrop fades, focus trapped, body scroll locked.
- Accordions (product, couture process, mobile footer, drawer): `grid-template-rows` 0fr → 1fr 300ms, content `slide-up`, chevron 180° in 300ms.
- Add to bag **(addition)**: spinner with `aria-busy`, check for 1200ms, then resets.
- Sticky header **(addition)**: collapses the top row on scroll-down past 80px with a transform, reveals on scroll-up.
- Image fade **(addition)**: product images fade 0 → 1 over 300ms once loaded.
- Route transitions **(addition, currently off)**: React `<ViewTransition>` cross-fade 300ms. Disabled via `motion.routeTransitions` because it also animates Suspense reveals and blanked the hero on first load.

## Video (`components/ui/VideoBlock.tsx`)
Source loads 200px before the viewport; playback only while ≥ 50% visible, slide active and tab visible. Poster cross-fades to video in 300ms. Controls fade in on hover or focus. States: playing, hover, focus-visible, active, paused (reduced motion: large Play button + "Autoplay paused"), loading (skeleton + spinner), error ("Video unavailable" + Try again).

## Tests
`npm run test:motion` runs `tests/motion.spec.ts` (default and `reducedMotion: "reduce"`).
