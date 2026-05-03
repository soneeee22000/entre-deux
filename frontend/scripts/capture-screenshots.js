import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = resolve(__dirname, "../../docs/screenshots");

const FRONTEND = process.env.FRONTEND_URL || "http://localhost:5173";
const EMAIL = process.env.DEMO_EMAIL || "sophie@entredeux.demo";
const PASSWORD = process.env.DEMO_PASSWORD || "sophie2024!";

const PAGES = [
  { slug: "01-dashboard", path: "/", waitFor: "Activite recente" },
  { slug: "02-lab-results", path: "/analyses", waitFor: "Mes analyses" },
  { slug: "03-journal", path: "/journal", waitFor: "Mon journal" },
  { slug: "04-visit-brief", path: "/bilan", waitFor: "Bilan de visite" },
  {
    slug: "05-settings",
    path: "/parametres",
    waitFor: "Informations du patient",
  },
];

const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 900 },
  {
    name: "mobile",
    width: 390,
    height: 844,
    isMobile: true,
    deviceScaleFactor: 2,
  },
];

async function login(page) {
  await page.goto(`${FRONTEND}/connexion`, { waitUntil: "networkidle" });
  await page.getByLabel("Email").fill(EMAIL);
  await page.getByLabel("Mot de passe").fill(PASSWORD);
  await page.getByRole("button", { name: "Se connecter" }).click();
  await page.waitForURL(`${FRONTEND}/`, { timeout: 15_000 });
}

async function captureLoginPage(browser) {
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.deviceScaleFactor || 1,
      isMobile: !!vp.isMobile,
    });
    const page = await ctx.newPage();
    await page.goto(`${FRONTEND}/connexion`, { waitUntil: "networkidle" });
    await page.getByLabel("Email").fill(EMAIL);
    await page.getByLabel("Mot de passe").fill(PASSWORD);
    await page.waitForTimeout(400);
    const file = resolve(OUT_DIR, `00-login-${vp.name}.png`);
    await page.screenshot({ path: file, fullPage: false });
    console.log(`  saved ${file}`);
    await ctx.close();
  }
}

async function capturePage(browser, def, vp) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.deviceScaleFactor || 1,
    isMobile: !!vp.isMobile,
  });
  const page = await ctx.newPage();
  await login(page);
  await page.goto(`${FRONTEND}${def.path}`, { waitUntil: "networkidle" });
  if (def.waitFor) {
    await page.getByText(def.waitFor).first().waitFor({ timeout: 10_000 });
  }
  await page.waitForTimeout(800);
  const file = resolve(OUT_DIR, `${def.slug}-${vp.name}.png`);
  await page.screenshot({ path: file, fullPage: vp.name === "desktop" });
  console.log(`  saved ${file}`);
  await ctx.close();
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch();
  try {
    console.log("Login page screenshots...");
    await captureLoginPage(browser);
    for (const def of PAGES) {
      console.log(`Capturing ${def.slug} (${def.path})...`);
      for (const vp of VIEWPORTS) {
        try {
          await capturePage(browser, def, vp);
        } catch (err) {
          console.error(`  FAILED ${def.slug}-${vp.name}: ${err.message}`);
        }
      }
    }
  } finally {
    await browser.close();
  }
  console.log(`\nDone. Output: ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
