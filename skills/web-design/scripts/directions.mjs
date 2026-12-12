#!/usr/bin/env node
// Builds one viewer file from the design directions in a folder, and screenshots them on request.
// Each direction is a complete page: its <title> is its name, its meta description is its idea.
// Usage: node directions.mjs <folder> [--shots]
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const dir = resolve(args.find((arg) => !arg.startsWith("--")) ?? ".");
const files = readdirSync(dir).filter((file) => file.endsWith(".html") && file !== "index.html").sort();
if (files.length === 0) {
  console.error(`No direction files (*.html) in ${dir}`);
  process.exit(1);
}

// A framed page takes the viewer's address, so a link to "#id" would load the viewer inside itself.
const scrollToAnchors = `<script>addEventListener("click", (event) => {
  const link = event.target.closest?.('a[href^="#"]');
  if (!link) return;
  event.preventDefault();
  document.getElementById(link.getAttribute("href").slice(1))?.scrollIntoView();
});</script>`;
const first = (html, pattern) => (html.match(pattern)?.[1] ?? "").trim();
const directions = files.map((file) => {
  const html = readFileSync(join(dir, file), "utf8");
  return {
    html: html + scrollToAnchors,
    name: first(html, /<title>([^<]*)<\/title>/i) || file,
    idea: first(html, /<meta\s+name="description"\s+content="([^"]*)"/i),
  };
});

const viewer = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Design directions</title>
<style>
  html, body { margin: 0; height: 100%; font: 14px/1.4 system-ui, sans-serif; background: #18181b; color: #fafafa; }
  body { display: flex; flex-direction: column; }
  header { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 8px 12px; border-bottom: 1px solid #3f3f46; }
  nav { display: flex; flex-wrap: wrap; gap: 4px; }
  button { font: inherit; color: inherit; background: none; border: 1px solid #52525b; border-radius: 6px; padding: 6px 10px; cursor: pointer; }
  button[aria-pressed="true"] { background: #fafafa; color: #18181b; border-color: #fafafa; }
  #idea { flex: 1; min-width: 12ch; color: #a1a1aa; }
  main { flex: 1; min-height: 0; display: flex; justify-content: center; }
  iframe { border: 0; background: #fff; width: 100%; height: 100%; }
</style>
<header><nav id="tabs" aria-label="Direction"></nav><span id="idea"></span><nav id="sizes" aria-label="Width"></nav></header>
<main><iframe id="frame" title="Direction"></iframe></main>
<script>
  const directions = ${JSON.stringify(directions).replace(/</g, "\\u003c")};
  const widths = [["Desktop", "100%"], ["Tablet", "768px"], ["Phone", "390px"]];
  const frame = document.getElementById("frame");
  const buttons = (nav, labels, select) => labels.map((label, index) => {
    const button = nav.appendChild(document.createElement("button"));
    button.textContent = label;
    button.onclick = () => select(index);
    return button;
  });
  const press = (group, index) => group.forEach((button, i) => button.setAttribute("aria-pressed", i === index));
  const show = (index) => {
    press(tabs, index);
    frame.srcdoc = directions[index].html;
    document.getElementById("idea").textContent = directions[index].idea;
    history.replaceState(null, "", "#" + (index + 1));
  };
  const resize = (index) => { press(sizes, index); frame.style.width = widths[index][1]; };
  const tabs = buttons(document.getElementById("tabs"), directions.map((d, i) => (i + 1) + ". " + d.name), show);
  const sizes = buttons(document.getElementById("sizes"), widths.map(([label]) => label), resize);
  addEventListener("keydown", (event) => { if (directions[event.key - 1]) show(event.key - 1); });
  show(Math.min(Math.max(Number(location.hash.slice(1)) || 1, 1), directions.length) - 1);
  resize(0);
</script>
</html>
`;
writeFileSync(join(dir, "index.html"), viewer);
console.log(`${join(dir, "index.html")}: ${directions.length} directions`);

if (args.includes("--shots")) {
  let chromium;
  for (const from of [join(process.cwd(), "package.json"), import.meta.url]) {
    try {
      ({ chromium } = createRequire(from)("playwright"));
      break;
    } catch {}
  }
  if (!chromium) {
    console.error("Playwright isn't installed, so no screenshots were taken.");
    process.exit(2);
  }
  const shots = join(dir, "shots");
  mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch();
  const name = (file, label) => join(shots, `${file.replace(/\.html$/, "")}-${label}.png`);
  for (const [label, width, height] of [["desktop", 1440, 900], ["phone", 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    for (const file of files) {
      await page.goto(pathToFileURL(join(dir, file)).href, { waitUntil: "load" });
      await page.waitForTimeout(300);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      await page.screenshot({ path: name(file, label) });
      await page.screenshot({ path: name(file, `${label}-full`), fullPage: true });
      console.log(name(file, label) + (overflow > 0 ? `  WARNING: ${overflow}px wider than the ${width}px screen` : ""));
    }
    await page.close();
  }
  // One image of every first screen side by side, to see whether two directions look alike.
  const overview = await browser.newPage({ viewport: { width: files.length * 486 + 6, height: 306 } });
  const images = files.map((file) => `<img src="${pathToFileURL(name(file, "desktop")).href}" width="480">`).join("");
  writeFileSync(join(shots, "overview.html"), `<body style="margin:6px;display:flex;gap:6px;background:#18181b">${images}</body>`);
  await overview.goto(pathToFileURL(join(shots, "overview.html")).href, { waitUntil: "load" });
  await overview.screenshot({ path: join(shots, "overview.png") });
  console.log(join(shots, "overview.png"));
  await browser.close();
}
