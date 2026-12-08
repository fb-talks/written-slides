// The deck list page: one card per deck of a folder (a deck is a folder with a slides/ subfolder) with the preview of
// its first slide, its title, the slide count by status, the last edit and its scripts. Used by serve.mjs (the root
// page of npm run slides) and by .github/pages/build.mjs (the index of the GitHub Pages site), so both look the same.
import fs from "node:fs";
import path from "node:path";

// Decks are the folders of root with a slides/ folder; a deck's first slide is its first .html by name
export const decks = (root) => fs.readdirSync(root).filter((d) => fs.existsSync(path.join(root, d, "slides"))).sort();
export const firstSlide = (dir) => {
  const slides = path.join(dir, "slides");
  const html = fs.existsSync(slides) ? fs.readdirSync(slides).filter((f) => f.endsWith(".html")).sort() : [];
  return html.length ? path.join(slides, html[0]) : null;
};
// The root page: one card per deck with the preview of its first slide (its last frame, ?still), its title, the
// slide count (slideStatus of the deck's _shared/anim.js: "hidden" slides are out of the talk), the last edit and
// the scripts (.md) next to the slides
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
// edited(dir, slides): when the deck last changed (ms); by default the newest mtime of its slides
export const deckInfo = (root, d, edited = (dir, slides) => Math.max(...slides.map((f) => fs.statSync(path.join(dir, "slides", f)).mtimeMs))) => {
  const dir = path.join(root, d);
  const slides = fs.readdirSync(path.join(dir, "slides")).filter((f) => f.endsWith(".html")).sort();
  const first = firstSlide(dir);
  const title = first ? (fs.readFileSync(first, "utf8").match(/<title>([^<]*)<\/title>/)?.[1] ?? "") : "";
  let status = {};
  try {
    const js = fs.readFileSync(path.join(dir, "slides", "_shared", "anim.js"), "utf8");
    const block = js.match(/slideStatus\s*=\s*\{([\s\S]*?)\}/)?.[1] ?? "";
    for (const [, f, s] of block.matchAll(/["']([^"']+\.html)["']\s*:\s*["'](\w+)["']/g)) if (slides.includes(f)) status[f] = s;
  } catch {}
  const count = (s) => Object.values(status).filter((v) => v === s).length;
  const scripts = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
  return {
    d, first, slides: slides.length, inTalk: slides.length - count("hidden"),
    draft: count("draft"), remove: count("remove"), hidden: count("hidden"),
    title: title.replace(/^\s*[\w.]+\s*·\s*/, "").trim() || d, edited: edited(dir, slides), scripts,
  };
};
// The page. base: the prefix of every link, "/" on the local server, "" on the static site (relative links, so it
// works under any path, e.g. GitHub Pages). deckHref(k): where a card goes (the server redirects a deck folder to
// its first slide; a static site links the first slide itself)
export const deckList = (root, { base = "/", deckHref = (k) => `${base}${encodeURIComponent(k.d)}/`, edited } = {}) => {
  const url = (f) => base + path.relative(root, f).split(path.sep).map(encodeURIComponent).join("/");
  const all = decks(root);
  const when = (ms) => new Date(ms).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const cards = all.map((d) => deckInfo(root, d, edited)).sort((a, b) => b.edited - a.edited).map((k) => `
  <article class="deck">
    <a class="shot" href="${deckHref(k)}" aria-label="Open ${esc(k.title)}">
      ${k.first ? `<iframe src="${url(k.first)}?still" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>` : ""}
    </a>
    <div class="body">
      <p class="kicker">${esc(k.d)}</p>
      <h2><a href="${deckHref(k)}">${esc(k.title)}</a></h2>
      <p class="count"><strong>${k.inTalk}</strong> slide${k.inTalk === 1 ? "" : "s"} in the talk${k.hidden ? ` <span class="muted">· ${k.slides} in total</span>` : ""}</p>
      <p class="tags">${[
        k.draft && `<span class="tag draft">${k.draft} draft</span>`,
        k.remove && `<span class="tag remove">${k.remove} to remove</span>`,
        k.hidden && `<span class="tag hidden">${k.hidden} hidden</span>`,
      ].filter(Boolean).join("")}</p>
      <p class="meta">Last edit <time>${when(k.edited)}</time></p>
      ${k.scripts.length ? `<p class="scripts">${k.scripts.map((s) => `<a href="${base}${encodeURIComponent(k.d)}/${encodeURIComponent(s)}">${esc(s)}</a>`).join("")}</p>` : ""}
    </div>
  </article>`).join("");
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Slides</title>
<style>
  :root { color-scheme: light dark; --bg: #f4f4f6; --card: #fff; --fg: #17171c; --muted: #6b6b78; --line: #e2e2e8; --accent: #e6007e; }
  @media (prefers-color-scheme: dark) { :root { --bg: #111115; --card: #1b1b21; --fg: #f0f0f4; --muted: #9a9aa8; --line: #2c2c35; } }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--fg); font: 15px/1.5 system-ui, -apple-system, sans-serif; }
  main { max-width: 1280px; margin: 0 auto; padding: 40px 16px 64px; }
  header { display: flex; align-items: baseline; gap: 12px; margin-bottom: 28px; }
  h1 { margin: 0; font-size: 28px; letter-spacing: -.02em; }
  header span { color: var(--muted); }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); gap: 24px; }
  .deck { background: var(--card); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; transition: transform .15s, box-shadow .15s; }
  .deck:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgb(0 0 0 / .12); }
  .shot { display: block; position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: #000; border-bottom: 1px solid var(--line); }
  .shot iframe { position: absolute; inset: 0; width: 1920px; height: 1080px; border: 0; transform: scale(var(--s, .2)); transform-origin: 0 0; pointer-events: none; }
  .body { padding: 16px 18px 18px; display: grid; gap: 6px; }
  .body p { margin: 0; }
  .kicker { color: var(--accent); font: 600 12px/1.4 ui-monospace, Menlo, monospace; letter-spacing: .04em; text-transform: uppercase; }
  h2 { margin: 0; font-size: 20px; line-height: 1.25; letter-spacing: -.01em; }
  h2 a { color: inherit; text-decoration: none; }
  h2 a:hover { text-decoration: underline; }
  .count strong { font-size: 18px; }
  .muted, .meta { color: var(--muted); }
  .meta { font-size: 13px; }
  .tags { display: flex; flex-wrap: wrap; gap: 6px; }
  .tags:empty { display: none; }
  .tag { font-size: 12px; font-weight: 600; padding: 2px 8px; border-radius: 99px; }
  .tag.draft { background: #fff3cd; color: #7a5600; }
  .tag.remove { background: #fde2e2; color: #9b1c1c; }
  .tag.hidden { background: var(--line); color: var(--muted); }
  .scripts { display: flex; flex-wrap: wrap; gap: 6px 12px; padding-top: 6px; border-top: 1px solid var(--line); margin-top: 4px; font-size: 13px; }
  .scripts a { color: var(--muted); }
  .scripts a::before { content: "📄 "; }
</style>
<main>
  <header><h1>Slides</h1><span>${all.length} decks</span></header>
  <div class="grid">${cards}</div>
</main>
<script>
  // The previews are 1920×1080 pages scaled to the card width
  const fit = () => document.querySelectorAll(".shot").forEach((s) => s.style.setProperty("--s", s.clientWidth / 1920));
  new ResizeObserver(fit).observe(document.body);
</script>
</html>`;
};

