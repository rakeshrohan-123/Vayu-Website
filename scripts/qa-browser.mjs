/**
 * Browser QA for the Vayu website.
 *
 * Prerequisites:
 *   - production server running at BASE_URL
 *   - Google Chrome installed (or set CHROME_PATH)
 *
 * Run: node --env-file-if-exists=.env.local scripts/qa-browser.mjs
 */
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const CHROME_PATH =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT_DIR = "qa/screenshots";
const QA_EMAIL = "qa-browser@example.com";
const QA_MESSAGE =
  "Automated browser QA submission to verify the enquiry form end to end.";

await mkdir(OUT_DIR, { recursive: true });

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
});

const pages = [
  { name: "home", path: "/" },
  { name: "about", path: "/about" },
  { name: "services", path: "/services" },
  { name: "service-detail", path: "/services/technology-training" },
  { name: "products", path: "/products" },
  { name: "product-detail", path: "/products/vayu-voice-ai" },
  { name: "contact", path: "/contact" },
  { name: "privacy", path: "/privacy" },
];

const viewports = [
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

const results = [];
const consoleErrors = [];
const checks = [];

async function openPage(viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    // The deliberate 404 test naturally logs a missing-resource error.
    if (
      page.url().includes("this-page-does-not-exist") &&
      message.text().includes("404")
    ) {
      return;
    }
    consoleErrors.push(`${page.url()} :: ${message.text()}`);
  });
  page.on("pageerror", (error) => {
    consoleErrors.push(`${page.url()} :: ${error.message}`);
  });
  return { context, page };
}

// ---------------------------------------------------------------------------
// 1. Layout and metadata across viewports
// ---------------------------------------------------------------------------
for (const viewport of viewports) {
  const { context, page } = await openPage(viewport);

  for (const target of pages) {
    await page.goto(`${BASE_URL}${target.path}`, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      h1Count: document.querySelectorAll("h1").length,
      title: document.title,
      description:
        document
          .querySelector('meta[name="description"]')
          ?.getAttribute("content") ?? "",
      imagesMissingAlt: Array.from(document.querySelectorAll("img")).filter(
        (image) => !image.hasAttribute("alt"),
      ).length,
    }));

    const hasOverflow = metrics.scrollWidth > metrics.clientWidth + 1;
    const record = {
      page: target.name,
      viewport: viewport.name,
      overflow: hasOverflow,
      h1Count: metrics.h1Count,
      titleLength: metrics.title.length,
      descriptionLength: metrics.description.length,
      imagesMissingAlt: metrics.imagesMissingAlt,
    };
    results.push(record);

    if (hasOverflow) {
      checks.push(
        `FAIL horizontal overflow on ${target.name} @ ${viewport.name}`,
      );
    }
    if (metrics.h1Count !== 1) {
      checks.push(
        `FAIL expected one h1 on ${target.name} (${metrics.h1Count})`,
      );
    }
    if (!metrics.title || !metrics.description) {
      checks.push(`FAIL missing title or description on ${target.name}`);
    }

    await page.screenshot({
      path: `${OUT_DIR}/${target.name}-${viewport.name}.png`,
      fullPage: true,
    });
  }

  await context.close();
}

// ---------------------------------------------------------------------------
// 2. Desktop dropdown navigation
// ---------------------------------------------------------------------------
{
  const { context, page } = await openPage({ width: 1440, height: 900 });
  await page.goto(`${BASE_URL}/`, { waitUntil: "load" });

  await page.getByRole("button", { name: "Services" }).click();
  const trainingLink = page.locator(
    '#nav-panel-services a[href="/services/technology-training"]',
  );
  await trainingLink.waitFor({ state: "visible" });
  await trainingLink.click();
  await page.waitForURL("**/services/technology-training");
  checks.push(
    page.url().endsWith("/services/technology-training")
      ? "PASS desktop dropdown navigation"
      : "FAIL desktop dropdown navigation",
  );
  await context.close();
}

// ---------------------------------------------------------------------------
// 3. Mobile menu navigation
// ---------------------------------------------------------------------------
{
  const { context, page } = await openPage({ width: 375, height: 812 });
  await page.goto(`${BASE_URL}/`, { waitUntil: "load" });

  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .locator("#mobile-navigation summary")
    .filter({ hasText: "Services" })
    .click();
  await page
    .locator('#mobile-navigation a[href="/services/technology-training"]')
    .click();
  await page.waitForURL("**/services/technology-training");
  checks.push(
    page.url().endsWith("/services/technology-training")
      ? "PASS mobile menu navigation"
      : "FAIL mobile menu navigation",
  );
  await context.close();
}

// ---------------------------------------------------------------------------
// 4. Enquiry form: client validation, submission, success state
// ---------------------------------------------------------------------------
{
  const { context, page } = await openPage({ width: 1440, height: 900 });
  await page.goto(`${BASE_URL}/contact`, { waitUntil: "load" });

  await page.getByRole("button", { name: /Send enquiry/i }).click();
  const alert = page.locator('#enquiry-feedback[role="alert"]');
  await alert.waitFor({ state: "visible" });
  checks.push(
    (await alert.innerText()).includes("Please check the highlighted fields")
      ? "PASS client-side validation"
      : "FAIL client-side validation",
  );

  await page.fill("#enquiry-name", "QA Browser");
  await page.fill("#enquiry-email", QA_EMAIL);
  await page.fill("#enquiry-company", "Vayu QA");
  await page.selectOption("#enquiry-interest", "Technology training");
  await page.fill("#enquiry-message", QA_MESSAGE);
  await page.check("#enquiry-consent");

  // The API's time trap expects at least 2.5s between first input and submit.
  await page.waitForTimeout(3000);
  await page.getByRole("button", { name: /Send enquiry/i }).click();

  const success = page.locator('#enquiry-feedback[role="status"]');
  await success.waitFor({ state: "visible", timeout: 15000 });
  const successText = await success.innerText();
  checks.push(
    successText.includes("Your enquiry is with us")
      ? "PASS server submission and success state"
      : "FAIL server submission and success state",
  );
  await page.screenshot({
    path: `${OUT_DIR}/contact-success-desktop.png`,
    fullPage: false,
  });
  await context.close();
}

// ---------------------------------------------------------------------------
// 5. 404 handling
// ---------------------------------------------------------------------------
{
  const { context, page } = await openPage({ width: 1440, height: 900 });
  const response = await page.goto(`${BASE_URL}/this-page-does-not-exist`, {
    waitUntil: "load",
  });
  const heading = await page.locator("h1").innerText();
  checks.push(
    response?.status() === 404
      ? "PASS 404 status"
      : `FAIL 404 status (${response?.status()})`,
  );
  checks.push(
    heading.includes("drifted") ? "PASS 404 content" : "FAIL 404 content",
  );
  await context.close();
}

await browser.close();

const failures = checks.filter((check) => check.startsWith("FAIL"));
const uniqueConsoleErrors = [...new Set(consoleErrors)];

console.log("\nBrowser QA summary");
console.log("==================");
console.log(
  `Pages captured: ${results.length} (${pages.length} routes × ${viewports.length} viewports)`,
);
for (const check of checks) console.log(check);
console.log(
  `Console errors: ${uniqueConsoleErrors.length}`,
);
for (const error of uniqueConsoleErrors) console.log(`  - ${error}`);

const overflow = results.filter((result) => result.overflow);
if (overflow.length) {
  console.log("\nOverflowing layouts:");
  for (const item of overflow) {
    console.log(`  - ${item.page} @ ${item.viewport}`);
  }
}

if (failures.length || uniqueConsoleErrors.length || overflow.length) {
  process.exitCode = 1;
}
