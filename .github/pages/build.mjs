// Builds the GitHub Pages site in _site/: every deck in docs/, at any depth (a folder with _shared/anim.js),
// is copied as is at the same path, with the shared engine docs/_engine/ that the decks load, plus an index.html: the deck
// list of npm run slides (deck-list.mjs), one card per deck.
// The video script named by `const SCRIPT` in anim.js (speaker notes) is copied too, at the same relative path.
//   node .github/pages/build.mjs
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { execFileSync } from "node:child_process";
import { deckList } from "../../.claude/skills/anim-slides-shared/scripts/deck-list.mjs";

const DOCS = "docs";
const OUT = "_site";

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
// The shared engine (anim.js, anim.css, draw.js) that every deck's _shared/anim.js loads, at the same path
cpSync(join(DOCS, "_engine"), join(OUT, "_engine"), { recursive: true });

// e.g. docs/decision-models/slides/_shared/anim.js → the deck "decision-models/slides"
const decks = readdirSync(DOCS, { recursive: true })
  .filter((p) => p.endsWith(join("_shared", "anim.js")) && !p.includes("_export"))
  .map((p) => ({ name: dirname(dirname(p)) }))
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((d) => {
    const dir = join(DOCS, d.name);
    // _export/ holds the local video exports (gitignored), not needed online
    cpSync(dir, join(OUT, d.name), { recursive: true, filter: (src) => !src.includes("/_export") });
    // Slide order comes from the `slides` array in anim.js
    const js = readFileSync(join(dir, "_shared/anim.js"), "utf8");
    const script = js.match(/const SCRIPT = "([^"]+)"/)?.[1];
    if (script) cpSync(join(dir, script), join(OUT, d.name, script));
    // The scripts next to the slides (docs/<deck>/*.md), linked from the deck's card in the index
    const top = dirname(dir);
    for (const md of readdirSync(top).filter((f) => f.endsWith(".md"))) cpSync(join(top, md), join(OUT, dirname(d.name), md));
    // Hidden slides (slideStatus in anim.js) are left out of the index, as the slides skip them
    const hidden = new Set([...(js.match(/const slideStatus = \{([\s\S]*?)\}/)?.[1] ?? "").matchAll(/"([^"]+\.html)":\s*"hidden"/g)].map((m) => m[1]));
    const files = [...js.match(/const slides = \[([\s\S]*?)\]/)[1].matchAll(/"([^"]+\.html)"/g)].map((m) => m[1]).filter((f) => !hidden.has(f));
    const slides = files.map((file) => {
      const html = readFileSync(join(dir, file), "utf8");
      return { file, title: html.match(/<title>([\s\S]*?)<\/title>/)?.[1].trim() ?? file };
    });
    return { name: d.name, slides };
  });

// The index: the same deck list as the root page of npm run slides (cards with a preview of the first slide), with
// relative links so it works under the Pages path; a card opens the deck's first slide. The last edit is the date of
// the last commit that touched the deck's slides (the checkout's file times are all the same)
const edited = (dir) => {
  try { return Number(execFileSync("git", ["log", "-1", "--format=%ct", "--", join(dir, "slides")], { encoding: "utf8" }).trim()) * 1000 || Date.now(); }
  catch { return Date.now(); }
};
writeFileSync(join(OUT, "index.html"), deckList(DOCS, {
  base: "",
  deckHref: (k) => relative(DOCS, k.first).split(sep).map(encodeURIComponent).join("/"),
  edited,
}));

console.log(`Built ${OUT}/ with ${decks.map((d) => `${d.name} (${d.slides.length} slides)`).join(", ")}`);
