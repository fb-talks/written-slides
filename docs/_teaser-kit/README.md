# Teaser kit: video promo animati in HTML → MP4

Il kit con cui è stato fatto il teaser di **Decision Models · Jev & Gemini Decision**
(`docs/decision-models/teaser/`). Ogni corso ha il suo teaser in `docs/<corso>/teaser/`;
script e asset comuni stanno qui.

L'idea di base: tutto il video è **una pagina HTML con una timeline deterministica**.
`window.seek(t)` disegna il frame al tempo `t`. Playwright fotografa ogni frame e
ffmpeg lo codifica. Niente After Effects: tipografia, 3D CSS, SVG e numeri sono
tutti codice, quindi ogni modifica si fa in pochi minuti.

```
docs/
├── _teaser-kit/                ← questo kit (condiviso)
│   ├── PROMPT.md               ← prompt da dare a Claude per rifarne uno
│   ├── requirements.txt
│   ├── assets/                 ← grain, logo divisi, screenshot del sito
│   └── scripts/
│       ├── extract_stills.sh   ← contact sheet delle lezioni (per scegliere i momenti)
│       ├── split_logo.py       ← divide il logo in layer animabili (mascotte, Learn, by, do.ing)
│       ├── music_sync.py       ← BPM, battute e "drop" della musica
│       ├── shoot.py            ← frame di prova + contact sheet, prima del render
│       ├── render.py           ← render di UNA scena → scenes/<id>.mp4
│       └── render_all.py       ← tutte le scene in parallelo + concat + musica
└── <corso>/teaser/
    ├── teaser.html             ← il teaser (Decision Models è la base di stile)
    ├── stills/                 ← frame delle lezioni usati nel montaggio
    └── out/ scenes/ check/ work/   ← render e prove, ignorati da git
```

Gli asset si caricano dal teaser con `../../_teaser-kit/assets/…`. I font (Inter, Inter Display, Fira Sans) sono in `fonts/` e ogni teaser li carica con `<link rel="stylesheet" href="../../_teaser-kit/fonts/fonts.css">`: senza, Chromium usa font di ripiego.

## Requisiti

```bash
python3 -m venv docs/_teaser-kit/.venv && source docs/_teaser-kit/.venv/bin/activate
pip install -r docs/_teaser-kit/requirements.txt
python3 -m playwright install chromium
# + ffmpeg nel PATH
```

## Flusso di lavoro

I comandi si lanciano dalla cartella del teaser (`cd docs/<corso>/teaser`), con `K=../../_teaser-kit`.

1. **Guarda le lezioni**
   `$K/scripts/extract_stills.sh /percorso/video work`: un contact sheet 4×3 per video.
   Poi estrai a piena risoluzione i frame che ti piacciono:
   `ffmpeg -ss 340 -i lezione.mp4 -frames:v 1 -q:v 2 stills/nome.jpg`
2. **Logo** (se cambia)
   `python3 $K/scripts/split_logo.py logo.png $K/assets --mascot-x 1880 --list`
   poi `--by-ids 1,3` con gli id dei pezzi di "by".
3. **Testi e scene**: parti da una copia di `docs/decision-models/teaser/teaser.html` (vedi sotto).
4. **Controllo veloce**
   `python3 $K/scripts/shoot.py teaser.html check 1.2 3.6 7.5 15 31 45`: guarda `check/_sheet.jpg`.
5. **Musica**
   `python3 $K/scripts/music_sync.py track.mp3 --zoom 10 20` → trova il drop.
   Offset = (secondo del drop nella traccia) − (secondo del video in cui deve cadere).
6. **Render**
   ```bash
   python3 $K/scripts/render_all.py teaser.html out/teaser.mp4 \
     --music track.mp3 --music-offset 0.9 --fade-out 2.5
   ```
   Se modifichi una sola scena, rifai solo quella (gli altri file in `scenes/` restano):
   `... --only s2`

Render: ~0,15 s per frame per processo. Un teaser di 50 s richiede ~4 minuti su 2 core.

## Com'è fatto `teaser.html`

- **`SC`**: elenco delle scene `[id, inizio, fine]` in secondi. Ogni scena è un `<div class="scene" id="...">`
  e una funzione JS con lo stesso nome che riceve il **tempo locale** `lt`.
- **`WIPES`**: istanti dei wipe magenta (una banda diagonale che copre il cambio scena).
- **`DUR`**: durata totale.
- **Helper**: `P(t,a,b)` progresso 0→1 tra a e b · `eoX` / `eo3` / `eoB` (back) / `eoEl` (elastic) / `eio` easing ·
  `mix(a,b,x)` · `wIn(parole, lt, start, stagger)` parole che salgono da una maschera ·
  `zoomIn` / `zoomOut` transizioni con blur.
- **Sfondo**: glow radiali che si muovono (palette per scena in `bg()`), griglia che scorre, grana.

Scene del template: `s1` hook ("Un LLM ti scrive un saggio / A te serve una decisione" + barra 0.83 · 432 ms) ·
`s2` card "UGLY!!!" con barre e 86% · `s3` titolo · `s4` montaggio lezioni (una card 3D ogni 3 battute) +
muro in prospettiva · `s5` numeri e API · `s5b` diagramma smart router + 4 casi d'uso · `s6` slogan ·
`s7` browser con learnbydo.ing + logo animato + CTA.

## Regole imparate (da non dimenticare)

- **Niente movimenti lenti sotto il testo** (micro-zoom, rotazioni che continuano): il testo
  "trema" per il sub-pixel. Le animazioni entrano e poi **si fermano** (`transform:none`).
- Niente vibrazioni/jitter sulle scritte.
- Etichette sulle slide in **alto a destra** e grandi (~44px): in alto a sinistra c'è il titolo della slide.
- Cambi del montaggio **sulle battute** (123 BPM → 1,464 s = 3 battute).
- `mask-image` con file locale non funziona da `file://`: usa un data URI.
- Una scena per file, rinominato solo se ffmpeg esce con 0. Concat con `-c copy`, audio con `-c:v copy`.

## Verticale 9:16

Imposta `body{width:1080px;height:1920px}` e passa `--w 1080 --h 1920` a `render_all.py`
(o a `render.py`), poi riposiziona i blocchi: titoli
impilati, card del montaggio più strette (≈ 1000×560) e centrate, diagramma in verticale.
