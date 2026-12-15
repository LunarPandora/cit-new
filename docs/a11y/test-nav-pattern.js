/* Re-run with:
     PLAYWRIGHT_CORE=/path/to/playwright-core node docs/a11y/test-nav-pattern.js
   Serve the project root on 127.0.0.1:3112 first. */
const path = require("path");
const { chromium } = require(process.env.PLAYWRIGHT_CORE || "playwright-core");
const fs = require("fs");

const CHROME =
  process.env.CHROME_PATH ||
  process.env.HOME +
    "/Library/Caches/ms-playwright/chromium-1148/chrome-mac/Chromium.app/Contents/MacOS/Chromium";
const AXE = path.join(__dirname, "../../node_modules/axe-core/axe.min.js");
const URL = process.env.FIXTURE_URL || "http://127.0.0.1:3112/docs/a11y/nav-pattern.html";
const OUT = path.join(__dirname, "results.json");

const results = [];
function check(name, pass, detail) {
  results.push({ name, pass, detail });
}

async function active(page) {
  return page.evaluate(() => {
    const el = document.activeElement;
    const label =
      el.getAttribute("aria-label") ||
      (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);
    return { tag: el.tagName, label };
  });
}

async function axe(page) {
  await page.addScriptTag({ path: AXE });
  return page.evaluate(async () => {
    const r = await axe.run(document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
      },
    });
    return r.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.length,
      help: v.help,
    }));
  });
}

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.addScriptTag({ path: AXE });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);

  const closedViolations = await axe(page);
  check("axe: closed page has no WCAG A/AA violations", closedViolations.length === 0, closedViolations);

  const order = [];
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    order.push(await active(page));
  }
  check(
    "Tab order: skip link, then brand, then About",
    order[0].label.includes("Skip") &&
      order[1].label.includes("home") &&
      order[2].label === "About",
    order,
  );

  await page.reload({ waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  check("Keyboard reaches the About trigger", (await active(page)).label === "About", await active(page));

  await page.keyboard.press("Enter");
  const expanded = await page.getAttribute('button[aria-controls="panel-about"]', "aria-expanded");
  const visible = await page.isVisible("#panel-about");
  check("Enter opens the About panel", expanded === "true" && visible, { expanded, visible });
  check(
    "Focus stays on the trigger after open",
    (await active(page)).label === "About",
    await active(page),
  );

  await page.keyboard.press("Tab");
  const firstLink = await active(page);
  check("Next Tab enters the panel at its first link", firstLink.label === "Calvin in Brief", firstLink);

  const focusStyle = await page.evaluate(() => {
    const s = getComputedStyle(document.activeElement);
    return { width: s.outlineWidth, style: s.outlineStyle, color: s.outlineColor, offset: s.outlineOffset };
  });
  check(
    "Keyboard focus has a visible 2 px ring",
    parseFloat(focusStyle.width) >= 2 && focusStyle.style !== "none",
    focusStyle,
  );

  await page.keyboard.press("Escape");
  const closedState = await page.evaluate(() => ({
    expanded: document.querySelector('button[aria-controls="panel-about"]').getAttribute("aria-expanded"),
    hidden: document.getElementById("panel-about").hidden,
    active: document.activeElement.textContent.trim().replace(/\s+/g, " ").slice(0, 40),
  }));
  check(
    "Escape closes the panel and returns focus to the trigger",
    closedState.expanded === "false" && closedState.hidden && closedState.active === "About",
    closedState,
  );

  await page.keyboard.press("Enter");
  const unobscured = await page.evaluate(() => {
    const btn = document.querySelector('button[aria-controls="panel-about"]');
    const r = btn.getBoundingClientRect();
    const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { ok: btn === el || btn.contains(el), hit: el ? el.tagName + "." + el.className : null };
  });
  check("Open panel does not cover its trigger", unobscured.ok, unobscured);

  const small = await page.evaluate(() => {
    const els = Array.from(
      document.querySelectorAll("header a[href], header button, .panel a[href], .sheet a[href], .sheet button"),
    );
    return els
      .filter((el) => el.offsetParent !== null)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          label: (el.getAttribute("aria-label") || el.textContent.trim()).slice(0, 40),
          w: Math.round(r.width),
          h: Math.round(r.height),
        };
      })
      .filter((x) => x.w < 44 || x.h < 44);
  });
  check("All visible controls are at least 44 x 44", small.length === 0, small);

  for (let i = 0; i < 8; i++) await page.keyboard.press("Tab");
  const lastLink = await active(page);
  await page.keyboard.press("Tab");
  await page.waitForTimeout(80);
  const focusOut = await page.evaluate(() => {
    const el = document.activeElement;
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return {
      hidden: document.getElementById("panel-about").hidden,
      expanded: document.querySelector('button[aria-controls="panel-about"]').getAttribute("aria-expanded"),
      focused: el.textContent.trim().replace(/\s+/g, " ").slice(0, 40),
      unobscured: el === hit || el.contains(hit),
    };
  });
  check(
    "Panel closes when focus leaves it, so focus is never behind the surface",
    lastLink.label === "Future of Calvin" && focusOut.hidden && focusOut.expanded === "false" && focusOut.unobscured,
    { lastLink, focusOut },
  );

  await page.mouse.click(1100, 760);
  check(
    "Outside click closes the panel",
    await page.evaluate(() => document.getElementById("panel-about").hidden),
    {},
  );

  await page.setViewportSize({ width: 390, height: 800 });
  await page.click("[data-menu]");
  const dialogState = await page.evaluate(() => {
    const d = document.getElementById("sheet");
    return {
      hidden: d.hidden,
      modal: d.getAttribute("aria-modal"),
      focusInside: d.contains(document.activeElement),
      inert: document.querySelector("header").inert,
    };
  });
  check(
    "Menu opens a modal dialog, focus inside, background inert",
    !dialogState.hidden && dialogState.modal === "true" && dialogState.focusInside && dialogState.inert,
    dialogState,
  );

  let trapped = true;
  for (let i = 0; i < 24; i++) {
    await page.keyboard.press("Tab");
    const inside = await page.evaluate(() =>
      document.getElementById("sheet").contains(document.activeElement),
    );
    if (!inside) trapped = false;
  }
  check("Tab is trapped inside the open sheet", trapped, {});

  const openViolations = await axe(page);
  check("axe: open sheet has no WCAG A/AA violations", openViolations.length === 0, openViolations);

  await page.keyboard.press("Escape");
  const restored = await page.evaluate(() => ({
    hidden: document.getElementById("sheet").hidden,
    focused: document.activeElement.getAttribute("aria-label"),
    inert: document.querySelector("header").inert,
  }));
  check(
    "Escape closes the sheet, restores focus, clears inert",
    restored.hidden &&
      restored.focused === "Open menu" &&
      restored.inert === false,
    restored,
  );

  await page.setViewportSize({ width: 320, height: 700 });
  const reflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  check(
    "320 px viewport has no horizontal scroll",
    reflow.scrollWidth <= reflow.innerWidth + 1,
    reflow,
  );

  const rmContext = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    reducedMotion: "reduce",
  });
  const rmPage = await rmContext.newPage();
  await rmPage.goto(URL, { waitUntil: "networkidle" });
  const rm = await rmPage.evaluate(() => {
    const s = getComputedStyle(document.querySelector(".panel"));
    return { duration: s.transitionDuration, animation: s.animationDuration };
  });
  check(
    "Reduced motion removes the panel transition",
    parseFloat(rm.duration) < 0.01 && parseFloat(rm.animation) < 0.01,
    rm,
  );

  let tree = null;
  await page.setViewportSize({ width: 1280, height: 900 });
  try {
    const client = await page.context().newCDPSession(page);
    const { nodes } = await client.send("Accessibility.getFullAXTree");
    const role = (n) => (n.role && n.role.value) || "";
    const name = (n) => (n.name && n.name.value) || "";
    tree = {
      navs: nodes.filter((n) => role(n) === "navigation").map((n) => name(n)),
      main: nodes.filter((n) => role(n) === "main").length,
      headings: nodes.filter((n) => role(n) === "heading").map((n) => name(n)),
    };
  } catch (error) {
    tree = { error: String(error).slice(0, 160) };
  }
  check(
    "Accessibility tree exposes two named navigations and one main",
    tree.navs &&
      tree.navs.length === 2 &&
      tree.navs.includes("Primary") &&
      tree.navs.includes("Information for") &&
      tree.main === 1 &&
    tree,
  );

  const failures = results.filter((r) => !r.pass);
  fs.writeFileSync(
    OUT,
    JSON.stringify({ url: URL, date: new Date().toISOString(), results, failures: failures.length }, null, 2),
  );

  for (const r of results) {
    console.log((r.pass ? "PASS" : "FAIL") + "  " + r.name);
    if (!r.pass) console.log("      " + JSON.stringify(r.detail));
  }
  console.log("\n" + (results.length - failures.length) + "/" + results.length + " passed");
  await browser.close();
  process.exit(failures.length ? 1 : 0);
})();
