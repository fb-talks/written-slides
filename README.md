# Written slides

Talks, animated slides, demos and video-course material: Jev and Gemini decision models, built-in AI in Chrome, AI agents.

- **Slides:** https://fb-talks.github.io/written-slides/ (every deck, the same card list as `npm run slides`)
- **Demos:** https://written-slides.vercel.app/

## Structure: one folder per talk

```
docs/                          everything that is not code, one folder per talk
  _engine/                     the slide engine shared by every deck (anim.js, anim.css, draw.js)
  _teaser-kit/                 shared kit for the course teaser videos (scripts, assets, fonts; see its README)
  decision-models/             Jev + Gemini Decision API ("From Texts to Decisions")
    01-intro-jev-video-script.md   script and speaker notes
    01-intro-jev.md                notes, facts and sources
    slides/                        animated slides
    articles/  thumbnail/          blog articles, video thumbnail
    video-course/                  texts of the video course landing page and newsletter
    teaser/                        promo teaser of the course (teaser.html, stills/)
  decision-models-v2/          "Decision Models - v.2": Zelda's shorter version of the same talk, a deck of its own
  built-in-ai-chrome/          Built-in AI in Chrome: script, slides, teaser/ (16:9 + make_9x16.py), video-course/ (landing + SVGs)
  digital-assembly-line/       speaker-notes.md + slides/
app/                           the Next.js demo app (one app, deployed on Vercel)
  page.tsx, talks.ts           start page: pick a talk
  dm/                          /dm: demos of the decision-models talk (/dm/1-jev/demo1…)
  built-in-ai/                 /built-in-ai: demos of the built-in-ai-chrome talk (demo1…demo18)
  _components/, layout.tsx     shared by every demo
lib/                           server helpers shared by the demos (keys, Gemini)
.github/                       GitHub Pages: pages/build.mjs + workflows/pages.yml
.claude/skills/                how slides are made and edited (anim-slide-new, anim-slide-edit, anim-slides-shared)
```

A new talk gets its folder in `docs/<talk>/` (a deck is a folder with `slides/`, and shows up in the list by itself);
if it has demos, they go in `app/<short-name>/` (its URL) and the talk is added to `app/talks.ts`. The old addresses of
the decision-models demos (`/1-jev/demo1`…) redirect to `/dm/…` (next.config.ts).

Each deck keeps its own settings in `docs/<talk>/slides/_shared/anim.js`: slide order (`slides`), status
(`slideStatus`), speakers (`speakers`) and who presents each slide (`slideAuthor`), and the script with the notes
(`SCRIPT`). Decks share only `docs/_engine/`; images and other assets are copied into each deck.

## Slides

- **Deck list** (`npm run slides`, and the online index): one card per deck with a preview, the title (from the
  first slide's `<title>`), the slides in the talk and by status, the last edit and the scripts. Built by
  `.claude/skills/anim-slides-shared/scripts/deck-list.mjs` for both.
- **Slide list** (the list icon bottom left; the slide number is in its tooltip): list or cards (the two icons), a pin that keeps it open beside the slide (the slide moves right; remembered), Hidden / Draft / To remove checkboxes
  (saved per deck in the browser), the status of each slide, and, in decks with two or more speakers, a dot in the
  colour of who presents each slide (a black **?** when nobody is set; click it to change the author) and a footer
  with the slides per speaker (by colour) and the slides in the talk / all the slides.
- **Notes** (N): the speaker notes from the script. In the head: the author, the status badge (Approved, Draft,
  To remove, Hidden) and **⋮** with Title, Export (O), notes at the bottom / on the right, notes in a new window (P).
  With the notes closed, ↗ next to the notes icon (bottom right) opens them in a new window.
- Status, author, title and notes are saved into the files only with `npm run slides` running.

## Commands

```bash
npm run dev             # demos, in development: http://localhost:3100 (talk menu; /dm, /built-in-ai)
npm run build && npm run start   # demos, production build: http://localhost:3100
npm run slides          # every deck: http://localhost:3210 (deck list with a preview of each talk)
npm run slides:export -- docs/<talk>/slides   # MP4 and PNG of a deck, in docs/<talk>/slides/_export/
npm run chrome:zero     # a separate Chrome with no built-in AI models, on /built-in-ai (macOS)
npm run chrome:reset    # delete that Chrome's data, models included (close it first)
node .github/pages/build.mjs   # the GitHub Pages site in _site/ (what the workflow publishes)
```

Teasers: see `docs/_teaser-kit/README.md` (Playwright + ffmpeg; rendered videos stay out of git).

## Publishing

- **Slides:** every push to `main` that touches `docs/`, the Pages build or `deck-list.mjs` runs
  `.github/workflows/pages.yml`, which publishes every deck, its scripts and the deck list to
  https://fb-talks.github.io/written-slides/. The site shows the decks as they are, statuses included.
- **Demos:** the Next.js app is deployed on Vercel.
