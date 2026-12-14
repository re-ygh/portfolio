import { expect, test } from "@playwright/test";

const domain = "https://rezayaghoubi.site";
const locales = [
  { lang: "en", path: "/", dir: "ltr", locale: "en_US", name: "Reza Yaghoubi" },
  { lang: "fa", path: "/fa", dir: "rtl", locale: "fa_IR", name: "رضا یعقوبی" },
];

test.describe("public pages without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  for (const { lang, path, dir, locale, name } of locales) {
    test(lang + " serves localized, canonical HTML to crawlers", async ({ page }) => {
      const response = await page.goto(path + "?utm_source=portfolio");
      expect(response?.status()).toBe(200);
      expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
      expect(response?.headers()["x-robots-tag"]).toBeUndefined();
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("html")).toHaveAttribute("dir", dir);
      await expect(page).toHaveTitle(new RegExp(name));
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator(".rope-handle")).toBeDisabled();
      await expect(page.locator(".filters button").first()).toBeDisabled();
      await expect(page.locator(".lang-btn")).toHaveAttribute("href", lang === "fa" ? "/" : "/fa");
      await expect(page.locator(".lead")).toContainText(name);
      await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
      const canonical = domain + (lang === "fa" ? "/fa" : "");
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
      for (const code of ["en", "fa", "x-default"]) {
        await expect(page.locator('link[hreflang="' + code + '"]')).toHaveAttribute(
          "href", code === "fa" ? domain + "/fa" : domain,
        );
      }
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", locale);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical);
      await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", domain + "/opengraph-image");
      const data = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
      expect(data["@graph"]).toMatchObject([
        { "@type": "Person", name: "Reza Yaghoubi" },
        { "@type": "WebSite", inLanguage: ["en", "fa"] },
        { "@type": "ProfilePage", inLanguage: lang, mainEntity: { "@id": domain + "/#person" } },
      ]);
      await expect(page.locator('a[target="_blank"]:not([rel~="noreferrer"])')).toHaveCount(0);
      await expect(page.locator('a[href^="http:"]')).toHaveCount(0);
      await expect(page.locator('[data-project="lifehq"] a')).toHaveCount(0);
    });
  }
});

test("sitemap, resume and missing routes", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<loc>[^<]+/g)).toEqual(["<loc>" + domain + "/", "<loc>" + domain + "/fa"]);
  expect(sitemap.match(/hreflang="x-default"/g)).toHaveLength(2);
  const resume = await request.get("/reza-yaghoubi-resume.pdf");
  expect(resume.headers()["content-type"]).toContain("application/pdf");
  expect((await resume.body()).subarray(0, 5).toString()).toBe("%PDF-");
  expect((await request.get("/missing")).status()).toBe(404);
});

test("a returning card can be grabbed while another returns independently", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.goto("/");
  await expect(page.locator(".chip-one")).toHaveClass(/magnetic-control/);
  // Sample and grab the same frame, even on a heavily loaded runner.
  await page.clock.pauseAt(new Date("2026-01-01T00:01:00Z"));
  const ghosts = page.locator(".hero-drag-ghost");
  async function drag(selector: string, x: number, y: number) {
    const box = (await page.locator(selector).boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(x, y);
    await page.mouse.up();
  }
  await drag(".chip-one", 250, 450);
  await page.clock.runFor(160);
  await drag(".chip-two", 500, 650);
  await page.clock.runFor(180);
  await expect(ghosts).toHaveCount(2);
  const first = (await ghosts.first().boundingBox())!;
  await page.mouse.move(first.x + first.width / 2, first.y + first.height / 2);
  await page.mouse.down();
  await page.mouse.move(400, 300);
  const moved = (await ghosts.first().boundingBox())!;
  expect(Math.abs(moved.x + moved.width / 2 - 400)).toBeLessThan(20);
  await page.clock.runFor(1850);
  await expect(ghosts).toHaveCount(1);
  await expect(page.locator(".chip-one")).toHaveClass(/chip-in-flight/);
  await page.mouse.up();
  await page.clock.runFor(1850);
  await expect(ghosts).toHaveCount(0);
});

test("theme changes only on rope pull, with keyboard navigation and narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const handle = page.locator(".rope-handle");
  await handle.click();
  await expect(page.locator(".site")).toHaveClass(/dark/);
  await handle.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".site")).toHaveClass(/dark/);
  const box = (await handle.boundingBox())!;
  await page.mouse.move(box.x + 10, box.y + 10);
  await page.mouse.down();
  await page.mouse.move(box.x + 10, box.y + 125, { steps: 5 });
  await page.mouse.up();
  await expect(page.locator(".site")).toHaveClass(/light/);
  for (const path of ["/", "/fa"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const clipped = await page.locator(".hero-copy, .availability-badge, h1, h3, .lead, .floating-chip")
      .evaluateAll((elements) => elements.filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.left < -1 || rect.right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 2;
      }).map((el) => el.className || el.tagName));
    expect(clipped).toEqual([]);
    await page.locator(".mobile-menu").press("Enter");
    await expect(page.locator(".nav-links a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.locator(".mobile-menu")).toBeFocused();
  }
});
