# Teaser "Casi d'uso" · Built-in AI in Chrome · Storyboard

> Secondo teaser del corso: non spiega le API, **mostra cosa ci costruisci**.
> Spunto: le registrazioni `editor-for-crm.mp4` (editor con Writer, Rewriter, Proofreader, Translator) e `PromptAPI - RealEstate Chatbot.mp4` (scheda immobile + chatbot) in `_content/ai/built-in-ai/videos/demo-video/`.
> Le scene sono **animazioni ricostruite** in HTML/CSS (come il teaser esistente in `../teaser/`), non le registrazioni: interfacce pulite, testi leggibili anche sul telefono, tempi controllati.
> Stile: lo stesso del primo teaser (fondo #07070b, i colori di Chrome: azzurro, verde, giallo, arancio; Inter Display, chip in mono), così i due video sembrano una serie.
> Il video: `teaser.html` (16:9) e `teaser_9x16.html` (generato da `make_9x16.py`); i render in `out/`.

---

## 1. Gli scenari possibili

Ogni scenario è una mini-demo di 6-9 secondi: un'interfaccia realistica, un'azione, il risultato.

| # | Scenario | Cosa si vede | API | Spunto |
|---|---|---|---|---|
| A | **CRM: rispondere a un cliente** | Un ticket arrabbiato; ✨ Writer scrive la risposta, Rewriter la rende più formale, Proofreader corregge gli errori sottolineati | Writer · Rewriter · Proofreader | video editor |
| B | **Chatbot su un annuncio immobiliare** | Scheda della casa + chat: "Quanto sono le spese condominiali?" → "About €210 a month, heating included" (un dato che la pagina non mostra) | Prompt API + system prompt | video chatbot |
| C | **Supporto multilingua** | Messaggi in giapponese, tedesco, arabo: il badge della lingua compare, ogni messaggio si gira tradotto in italiano | Language Detector · Translator | demo 9 |
| D | **Recensioni di un e-commerce** | 200 recensioni scorrono e si comprimono in 3 punti chiave + un riquadro JSON (voto, pro, contro) | Summarizer · Prompt API (JSON) | demo 4, 14 |
| E | **Foto → annuncio** | Si trascina la foto di una sedia: una linea di scansione la attraversa, si compilano titolo, categoria, descrizione | Prompt API (immagini) | demo 15 |
| F | **Smistamento ticket** | Una coda di messaggi; ognuno riceve etichette (fatturazione / urgente / sentiment) con le barre di probabilità | Decisions API | demo 16 |
| G | **Moderazione commenti** | Commenti sotto un post: quelli tossici si sfocano con un'etichetta, prima di essere pubblicati | Prompt API / Decisions | nuovo |
| H | **Funziona offline** | Si attiva la modalità aereo (icona Wi-Fi barrata) e la traduzione continua a scorrere | tutte | messaggio chiave |
| I | **TL;DR di un articolo** | Un articolo lungo scorre veloce; in cima appare un riquadro "In breve" che si scrive da solo | Summarizer | demo 5 |

**Consiglio per il teaser (circa 50 s):** A, B, C, D, E più H come chiusura. Sono i più visivi e coprono tutte le famiglie di API. F e G vanno bene per una versione lunga o per i social.

> Lingua: le **scritte sovrapposte sono in italiano**, come nel primo teaser. I **testi dentro le interfacce restano in inglese**, come nelle demo vere: Writer, Rewriter, Proofreader e Prompt API non supportano l'italiano, e un teaser che lo mostra prometterebbe una cosa che non funziona. L'unica eccezione è C, dove l'italiano è il risultato del Translator (che lo supporta).

---

## 2. Storyboard (16:9, ~54 s, poi versione 9:16)

> I tempi qui sotto sono quelli dello storyboard originale: nel video finale tutte le scene sono spostate di 3,9 s, dopo la slide del titolo.

### Scena T · Titolo del corso · 0:00-0:03,9
- **Schermo:** il logo di Chrome disegnato a mano della copertina (`_content/ai/built-in-ai/book cover.png`), ricostruito in SVG; a destra (sotto, in verticale) "Video corso su" e il titolo **Built-In AI** in Indie Flower, il font del titolo sul sito, con la sottolineatura gialla.
- **Movimento:** i contorni a matita si disegnano, il logo ruota e si assesta, gli spicchi rosso, giallo e verde si riempiono, il centro blu rimbalza, "AI" e "Built-In" entrano come timbri; il titolo si scrive da sinistra a destra, poi la sottolineatura, poi "Gemini Nano e le API AI del browser".

### Scena 0 · Hook · 0:00-0:04
- **Schermo:** nero; si digita in mono `await fetch('/api/ai')`, si cancella, si riscrive `await Writer.create()`. Bagliore rosa.
- **Testo:** "Cosa ci costruisci, con l'AI **dentro il browser**?"
- **Movimento:** cursore che lampeggia, poi zoom-in veloce verso la prima scena.

### Scena 1 · CRM: rispondere a un cliente · 0:04-0:14 (scenario A)
- **Schermo:** un CRM scuro e minimale; a sinistra il ticket di "Mark R." *"I was charged twice and nobody answers!!"*; a destra l'editor della risposta, vuoto.
- **Azioni:**
  1. Clic su **✨ Writer** (bagliore viola) → la risposta si scrive a scatti, come in streaming.
  2. L'operatore aggiunge a mano una frase con due errori ("Thank you for you patience and sory again").
  3. **Proofread** → le due parole si sottolineano in rosso ondulato → diventano verdi, corrette.
  4. **Rewrite…** → popup, "Formal" premuto → tutto il testo si riscrive in tono formale.
  5. Clic su **Send** → il ticket passa da "Open" a "✓ Resolved".
- **Chip (si accendono quando l'API lavora):** `Writer` `Proofreader` `Rewriter`
- **Testo:** "Una risposta al cliente. **In 3 clic.**"

### Scena 2 · Chatbot immobiliare · 0:14-0:23 (scenario B)
- **Schermo:** scheda della casa sui Navigli (l'illustrazione della demo 18), chat "Nina" verde a destra.
- **Azioni:**
  1. Si scrive *"How much are the condo fees?"* → puntini "typing…" → risposta in streaming *"About €210 a month, heating included."*
  2. Una freccia tratteggiata dalla risposta a un riquadro semi-trasparente che esce di lato: `system prompt · facts not on the page`.
  3. Seconda domanda veloce: *"Is there a pool?"* → *"I don't know, call the agency: +39 …"* (badge "non inventa").
- **Chip:** `Prompt API` `initialPrompts`
- **Testo:** "Un assistente che conosce **anche quello che la pagina non dice.**"

### Scena 3 · Supporto multilingua · 0:23-0:30 (scenario C)
- **Schermo:** una inbox con tre messaggi: 🇯🇵 giapponese, 🇩🇪 tedesco, 🇸🇦 arabo (da destra a sinistra).
- **Azioni:** su ogni riga compare il badge `ja · 99%`, `de · 98%`, `ar · 97%`, poi la riga ruota in 3D e mostra il testo in italiano. Ritmo: uno ogni ~1,5 s, l'ultimo più veloce.
- **Chip:** `LanguageDetector` → `Translator`
- **Testo:** "Ogni lingua, **tradotta sul dispositivo.**"

### Scena 4 · Recensioni e-commerce · 0:30-0:37 (scenario D)
- **Schermo:** la pagina di un prodotto (cuffie); sotto, una colonna di recensioni che scorre veloce con il contatore "214 reviews".
- **Azioni:** le recensioni si comprimono verso l'alto in un unico riquadro "Key points" con 3 punti che si scrivono; a fianco entra un blocco JSON `{ "rating": 4.3, "pros": [...], "cons": [...] }` con evidenziazione della sintassi.
- **Chip:** `Summarizer` `Prompt API · JSON schema`
- **Testo:** "214 recensioni. **Un colpo d'occhio.**"

### Scena 5 · Foto → annuncio · 0:37-0:43 (scenario E)
- **Schermo:** un modulo "Sell your item" vuoto; una foto (una sedia, illustrazione) cade nell'area di upload.
- **Azioni:** una linea luminosa scansiona la foto dall'alto in basso; i campi si compilano uno dopo l'altro: *Title: Mid-century oak armchair* · *Category: Furniture* · *Description…*
- **Chip:** `Prompt API` `image input`
- **Testo:** "Una foto **diventa un annuncio.**"

### Scena 6 · Offline, gratis, privato · 0:43-0:47 (scenario H)
- **Schermo:** riprende in piccolo le 5 interfacce in griglia (mosaico); in alto a destra l'icona Wi-Fi si barra ("Airplane mode").
- **Azioni:** le interfacce continuano ad animarsi lo stesso; tre contatori: `0 KB` inviati · `0 €` di server · `100%` sul dispositivo.
- **Testo:** "Senza server. Senza chiavi API. **Anche offline.**"

### Scena 7 · Chiusura · 0:47-0:51
- **Schermo:** il logo learnbydo.ing con la mascotte (come il primo teaser).
- **Testo:** "Built-in AI in Chrome · Gemini Nano e le API AI del browser" + bottone "Disponibile ora →" · learnbydo.ing

---

## 3. Audio e ritmo
- Musica: `magnific-visionary-connection.mp3` (Freepik, in `~/Documents/resources/music-freepik/`), 123 BPM come il primo teaser. Parte da 30,42 s del brano: titolo e hook sono sulla pausa, il ritmo torna a 38,43 s esattamente sull'inizio della scena CRM (8,01 s nel video), e il video (54,03 s) finisce a 84,45 s, dove il brano si ferma. +2,5 dB, dissolvenza solo nell'ultimo 1,5 s.
- Mux (senza rifare il video): `ffmpeg -i out/…_silent.mp4 -ss 30.42 -i magnific-visionary-connection.mp3 -map 0:v -map 1:a -c:v copy -af "volume=2.5dB,afade=t=in:st=0:d=0.3,afade=t=out:st=52.53:d=1.5" -c:a aac -b:a 192k -shortest out/….mp4`
- Micro-suoni opzionali: clic sul pulsante ✨, "tick" quando compare un badge della lingua.
- Ogni scena: ~1 s di ingresso, l'azione, ~1 s fermo sul risultato per leggere il testo.

## 4. Versione verticale 9:16
- Stesse scene, impilate: l'interfaccia sopra, la scritta sotto, i chip in fondo.
- Scena 2: la chat a tutto schermo, la scheda della casa ridotta a una striscia in alto.
- Scena 3: i tre messaggi uno sotto l'altro (funziona già bene in verticale).

## 5. Produzione
- Un file `teaser.html` con le scene in CSS (come `../teaser/teaser.html`), registrato in mp4 1920×1080 e 1080×1920.
- Le interfacce riprendono i componenti delle demo 17 e 18 (stessi colori e forme), semplificate per lo schermo grande: caratteri più grandi, meno elementi.
- Uscita in `teaser-casi-uso/out/`: 16:9 e 9:16, con e senza audio.
