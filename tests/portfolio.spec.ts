import { expect, test } from "@playwright/test";

test("metadata and public assets refer to the portfolio domain", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /^https:\/\/rezayaghoubi\.site\/?$/,
  );
  const url = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(url).toMatch(/^https:\/\/rezayaghoubi\.site\/opengraph-image/);
  const preview = await request.get(new URL(url!).pathname);
  expect(preview.headers()["content-type"]).toContain("image/png");
  expect(await (await request.get("/sitemap.xml")).text()).toContain("<loc>https://rezayaghoubi.site/</loc>");
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Sitemap: https://rezayaghoubi.site/sitemap.xml",
  );
});

test("the saved language and theme survive a reload and mobile navigation returns focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".lang-btn").click();
  await expect(page.locator(".rope-handle")).toBeEnabled();
  const handle = page.locator(".rope-handle");
  await handle.click();
  await expect(page.locator(".site")).toHaveClass(/dark rtl/);
  await handle.press("Enter");
  await expect(page.locator(".site")).toHaveClass(/dark rtl/);
  const rope = (await handle.boundingBox())!;
  await page.mouse.move(rope.x + rope.width / 2, rope.y + rope.height / 2);
  await page.mouse.down();
  await page.mouse.move(rope.x + rope.width / 2, rope.y + rope.height / 2 + 125, { steps: 5 });
  await page.mouse.up();
  await expect(page.locator(".site")).toHaveClass(/light rtl/);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "fa");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator(".site")).toHaveClass(/light rtl/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  const menu = page.locator(".mobile-menu");
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await page.locator(".lang-btn").click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
});

for (const fa of [false, true]) {
  test(`project and case study navigation in ${fa ? "Persian" : "English"}`, async ({ page }) => {
    if (fa) await page.setViewportSize({ width: 360, height: 760 });
    await page.goto("/");
    if (fa) {
      await page.locator(".lang-btn").click();
      await expect(page.locator("html")).toHaveAttribute("lang", "fa");
    }
    const card = page.locator('[data-project="lifehq"]');
    await expect(page.locator(".project-card")).toHaveCount(6);
    await expect(page.locator(".study-trigger")).toHaveCount(19);
    await page.locator(".filters button").nth(2).click();
    await expect(card).toHaveCount(0);
    await page.locator(".filters button").nth(1).click();
    await expect(card).toBeVisible();
    await card.locator(".private-source").click();
    await expect(card.locator(".private-source")).toHaveAttribute("data-feedback", "true");
    await expect(page).toHaveURL(fa ? "/fa" : "/");
    await expect(card.locator("a")).toHaveCount(0);
    const expand = card.locator(".gallery-expand");
    await expand.press(fa ? "ArrowLeft" : "ArrowRight");
    await expand.press("Enter");
    const viewer = page.locator(".image-viewer[open]");
    const img = viewer.locator("img");
    await expect(img).toHaveAttribute("src", "/projects/lifehq/study.webp");
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    await viewer.locator("button").nth(1).click();
    await expect(viewer.locator(".viewer-image")).toHaveAttribute("data-zoomed", "true");
    await page.keyboard.press(fa ? "ArrowLeft" : "ArrowRight");
    await expect(img).toHaveAttribute("src", "/projects/lifehq/career.webp");
    await page.keyboard.press("Escape");
    await expect(expand).toBeFocused();

    const open = card.locator(".study-trigger");
    await open.click();
    const study = page.locator(".study-dialog");
    await expect(study.locator(".study-story section")).toHaveCount(4);
    await expect(study.locator(".study-story h3").first()).toHaveText(
      fa ? "مسئله از کجا شروع شد؟" : "The problem",
    );
    await study.locator(".gallery-expand").click();
    await expect(viewer).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(viewer).toHaveCount(0);
    await expect(study).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
  });
}

test("entrances run once, and off-screen motion pauses", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const bird = page.locator(".availability-bird-flight");
  await expect(bird).toHaveCSS("animation-duration", "6s");
  await expect(page.locator(".availability-badge")).toHaveClass(/magnetic-control/);
  const badge = page.locator(".availability-wrap");
  await badge.hover();
  await expect(badge).toHaveClass(/bird-hunt/);
  await expect(bird).toHaveCSS("transition-property", "translate");
  await expect(page.locator(".pointer-glow")).toHaveAttribute("style", /translate3d/);
  await page.mouse.move(10, 650);
  await expect(badge).not.toHaveClass(/bird-hunt/);
  const target = page.locator(".education-card").first();
  const scroll = () => target.evaluate((e) => e.scrollIntoView({ behavior: "instant", block: "center" }));
  const playing = () =>
    target.evaluate((e) => e.getAnimations().some((a) => a.constructor.name === "Animation"));
  await scroll();
  await expect.poll(playing).toBe(true);
  await expect(bird).toHaveCSS("animation-play-state", "paused");
  await expect.poll(playing).toBe(false);
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(bird).toHaveCSS("animation-play-state", "running");
  await scroll();
  await expect(bird).toHaveCSS("animation-play-state", "paused");
  expect(await playing()).toBe(false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(bird).toHaveCSS("animation-name", "none");
  await expect(page.locator(".magnetic-control")).toHaveCount(0);
});
