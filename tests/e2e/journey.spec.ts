import { expect, test, type Page } from "@playwright/test";

test.use({ locale: "en-GB" });

/** Clicks through the message box until it has nothing left to say. */
async function readAll(page: Page, until: () => Promise<boolean>) {
  const box = page.locator(".msg").first();
  for (let i = 0; i < 60 && !(await until()); i++) {
    if (await box.isVisible()) await box.click({ timeout: 1000 }).catch(() => {});
    await page.waitForTimeout(120);
  }
}

/** Every character on screen is loaded and fully visible: no cut heads, no broken images. */
async function expectSpritesInside(page: Page, selector: string, container?: string) {
  const sprites = page.locator(selector);
  for (const sprite of await sprites.all()) {
    await expect(sprite).toBeVisible();
    expect(await sprite.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    const box = (await sprite.boundingBox())!;
    const bounds = container
      ? (await page.locator(container).boundingBox())!
      : { x: 0, y: 0, ...page.viewportSize()! };
    expect(box.y, `${selector} top`).toBeGreaterThanOrEqual(bounds.y - 1);
    expect(box.x, `${selector} left`).toBeGreaterThanOrEqual(bounds.x - 1);
    expect(box.x + box.width, `${selector} right`).toBeLessThanOrEqual(bounds.x + bounds.width + 1);
    expect(box.y + box.height, `${selector} bottom`).toBeLessThanOrEqual(bounds.y + bounds.height + 1);
  }
}

const menuItem = (page: Page, id: string) => page.locator(`.menu-item[data-id=${id}]`);

async function unlock(page: Page) {
  await page.goto("/");
  await page.getByLabel("Password").fill("patata");
  await page.getByRole("button", { name: "Enter" }).click();
}

async function reachRoom(page: Page) {
  await unlock(page);
  await page.getByRole("button", { name: "Press to start" }).click();
  await expect(page.locator(".talk-sprite")).toBeVisible();
  await expect(page.getByText("Hi gorgeous")).toBeVisible();
  await page.waitForTimeout(600);
  await expectSpritesInside(page, ".talk-sprite");
  await readAll(page, () => menuItem(page, "battle").isVisible());
  await expect(menuItem(page, "battle")).toBeVisible();
}

async function startBattle(page: Page) {
  await reachRoom(page);
  await menuItem(page, "battle").click();
  await readAll(page, () => menuItem(page, "bag").isVisible());
}

test("intro, room and every menu window", async ({ page }) => {
  await reachRoom(page);
  await expectSpritesInside(page, ".room .char", ".room");
  for (const [id, title] of [
    ["together", "Together for"],
    ["song", "Song of the day"],
    ["plan", "Celebration plan"],
    ["cheer", "A little boost"],
  ]) {
    await menuItem(page, id).click();
    await expect(page.getByRole("dialog", { name: title })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
});

test("objects in the room open the same windows", async ({ page }) => {
  await reachRoom(page);
  await page.locator(".hotspot[data-id=together]").click();
  await expect(page.getByRole("dialog", { name: "Together for" })).toBeVisible();
});

test("the intro is shown once and the plan survives a reload", async ({ page }) => {
  await reachRoom(page);
  await menuItem(page, "plan").click();
  await page.getByRole("textbox").fill("Sushi on Saturday");
  await expect(page.getByText("Saved")).toBeVisible();
  await unlock(page);
  await page.getByRole("button", { name: "Press to start" }).click();
  await expect(menuItem(page, "plan")).toBeVisible();
  await menuItem(page, "plan").click();
  await expect(page.getByRole("textbox")).toHaveValue("Sushi on Saturday");
});

test("winning the battle makes her evolve", async ({ page }) => {
  await startBattle(page);
  await expectSpritesInside(page, ".rival", ".field");
  const evolving = () => page.locator("#stage[data-scene=evolve]").isVisible();
  while (!(await evolving())) {
    if (await menuItem(page, "bag").isVisible()) {
      await menuItem(page, "bag").click();
      await menuItem(page, "sushi").click();
    }
    await readAll(page, async () => (await menuItem(page, "bag").isVisible()) || (await evolving()));
  }
  await expect(page.getByText("evolved into Dr. Victoria")).toBeVisible({ timeout: 20_000 });
  await expectSpritesInside(page, ".evolve-sprite");
  await readAll(page, () => menuItem(page, "again").isVisible());
  await expect(menuItem(page, "again")).toBeFocused();
});

test("the battle menu works with the keyboard", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard only");
  await startBattle(page);
  await page.keyboard.press("Enter"); // Bag
  await expect(menuItem(page, "coffee")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menuItem(page, "bag")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(menuItem(page, "cheer")).toBeFocused();
});

test("running away goes back to the room", async ({ page }) => {
  await startBattle(page);
  await menuItem(page, "run").click();
  await readAll(page, () => menuItem(page, "battle").isVisible());
  await expect(menuItem(page, "battle")).toBeVisible();
});

test("the game only opens with the password", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Password").fill("tomate");
  await page.getByRole("button", { name: "Enter" }).click();
  await expect(page.getByText("Not quite... try again.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Press to start" })).toHaveCount(0);
  await page.getByLabel("Password").fill("Patata");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Press to start" })).toBeVisible();
});

test("switching language updates the interface", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "ES", exact: true }).click();
  await expect(page.getByRole("button", { name: "Entrar" })).toBeVisible();
});
