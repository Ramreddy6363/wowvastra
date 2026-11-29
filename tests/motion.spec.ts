import { expect, test } from "@playwright/test";

type SwiperEl = HTMLElement & { swiper?: { params: { speed: number; spaceBetween: number; loop: boolean; autoplay?: { delay: number } }; autoplay?: { running: boolean } } };

async function scrollThrough(page: import("@playwright/test").Page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(200); }
}

test.describe("motion: default", () => {
  test("hero headline plays fadeInUp for 700ms", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".hero-swiper .swiper-slide-active h1")).toHaveCSS("animation-name", "fadeInUp");
    await expect(page.locator(".hero-swiper .swiper-slide-active h1")).toHaveCSS("animation-duration", "0.7s");
  });

  test("carousel presets match MOTION.md", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    const read = (label: string) => page.evaluate((l) => { const s = (document.querySelector(`[aria-label="${l}"] .swiper`) as SwiperEl | null)?.swiper; return s && [s.params.speed, s.params.autoplay?.delay, s.params.loop, s.params.spaceBetween]; }, label);
    expect(await read("Curated this season")).toEqual([400, 4000, false, 4]);
    expect(await read("In WV muses")).toEqual([450, 3000, true, 60]);
    expect(await read("Luminous films")).toEqual([600, 4500, true, 30]);
  });

  test("card hover scales the image to 1.03 over 300ms", async ({ page }) => {
    await page.goto("/collections/lehengas");
    await page.locator("article").first().hover();
    await expect(page.locator("article img").first()).toHaveCSS("scale", "1.03");
    await expect(page.locator("article img").first()).toHaveCSS("transition-duration", /0\.3s/);
  });

  test("mega menu opens with menu-open and closes on Escape", async ({ page }) => {
    await page.goto("/collections/lehengas");
    await page.getByRole("button", { name: "Women" }).hover();
    const menu = page.getByRole("region", { name: "Women menu" });
    await expect(menu).toHaveCSS("animation-name", "menu-open");
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  });

  test("videos play only when at least half visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("video").first()).toHaveCount(0);
    await page.locator('[aria-label="High Jewellery film"]').scrollIntoViewIfNeeded();
    await expect.poll(() => page.evaluate(() => !(document.querySelector('[aria-label="High Jewellery film"] video') as HTMLVideoElement | null)?.paused)).toBe(true);
  });
});

test.describe("motion: prefers-reduced-motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no autoplay, videos paused with Play button", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    expect(await page.evaluate(() => [...document.querySelectorAll(".swiper")].filter((e) => (e as SwiperEl).swiper?.autoplay?.running).length)).toBe(0);
    expect(await page.evaluate(() => [...document.querySelectorAll("video")].filter((v) => !v.paused).length)).toBe(0);
    await expect(page.getByText("Autoplay paused").first()).toBeVisible();
    await expect(page.getByRole("button", { name: "Play video" }).first()).toBeVisible();
  });

  test("durations collapse to ~0", async ({ page }) => {
    await page.goto("/");
    const d = await page.evaluate(() => { const e = document.createElement("div"); e.style.cssText = "animation:fadeInUp 2s;transition:opacity 1s"; document.body.append(e); const c = getComputedStyle(e); const r = [c.animationDuration, c.transitionDuration]; e.remove(); return r; });
    expect(d).toEqual(["1e-05s", "1e-05s"]);
  });
});
