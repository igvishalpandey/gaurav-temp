const { chromium } = require("playwright");
const assert = require("node:assert/strict");

async function run() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ reducedMotion: "no-preference" });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    page.setDefaultTimeout(4500);
    const go = route => page.goto("http://127.0.0.1:3419" + route);
    await go("/");
    const control = page.locator(".spin-control");
    await control.click();
    await page.locator(".spin-burst").waitFor();
    await page.waitForFunction(() => document.querySelector(".spin-axis").style.transform.includes("rotate("));
    await control.press("Enter");
    const box = await control.boundingBox();
    await page.mouse.move(box.x + 100, box.y + 140);
    await page.mouse.down();
    await page.mouse.move(box.x + 240, box.y + 140, { steps: 8 });
    await page.mouse.up();
    await page.evaluate(() => window.scrollTo({top: 900, behavior:"instant"}));
    await page.waitForFunction(() => document.querySelector(".reading-progress").getBoundingClientRect().width > 10);
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.waitForFunction(() => document.querySelector(".spin-control").disabled);
    assert.equal(await page.locator(".spin-hint").isVisible(), false);
    await page.emulateMedia({reducedMotion:"no-preference"});
    await go("/ai-agents/");
    const list = await page.locator(".agent-demo ul").elementHandle();
    await page.getByRole("button", {name:"Replay example"}).click();
    await page.waitForFunction(node => !node.isConnected, list);
    await go("/products/");
    await page.getByRole("button", {name:"Security", exact:true}).click();
    assert.equal(await page.locator(".catalog-card").count(), 6);
    await page.setViewportSize({width:360, height:800});
    await go("/");
    assert.match(await control.evaluate(el => getComputedStyle(el).touchAction), /pan-y/);
    assert.deepEqual(errors, []);
    console.log("Motion controls, progress, live preferences, replay, filters and mobile gesture policy passed");
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
