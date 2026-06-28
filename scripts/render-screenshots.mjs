import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outputDir = path.join(rootDir, "assets", "screenshots");
const pagePath = path.join(rootDir, "index.html");

const playwrightModule = await import(
  "/Users/yamauchisatoshifutoshi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs"
);

const { chromium } = playwrightModule;

await fs.mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true
});

const page = await browser.newPage({
  viewport: { width: 1440, height: 1600 },
  deviceScaleFactor: 1
});

await page.goto(`file://${pagePath}`);
await page.waitForLoadState("networkidle");

await page.screenshot({
  path: path.join(outputDir, "app-full.png"),
  fullPage: true
});

const hero = page.locator(".hero");
await hero.screenshot({
  path: path.join(outputDir, "app-hero.png")
});

const results = page.locator(".results");
await results.screenshot({
  path: path.join(outputDir, "app-results.png")
});

await browser.close();

console.log(`Wrote screenshots to ${outputDir}`);
