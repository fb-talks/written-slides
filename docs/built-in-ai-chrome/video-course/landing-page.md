# Landing page del video corso: testi

> Tutto ciò che è tra `[parentesi quadre]` è da completare o confermare. `[DA VERIFICARE]` segna numeri e fatti che non ho potuto controllare.
> Le righe in corsivo che iniziano con _Nota_ sono per te, non vanno in pagina.
> Fonti: il copione [`../01-built-in-ai-chrome-script.md`](../01-built-in-ai-chrome-script.md), le slide in [`../slides/`](../slides/), il teaser in [`../teaser/`](../teaser/) e le cartelle dei video in `_content/ai/built-in-ai/`. Struttura e tono ricalcano la landing di Decision Models.

---

## 0. SEO e anteprima social

**Title (meta)**
Built-in AI in Chrome: Gemini Nano e le API AI del browser | Video corso

**Meta description**
Un video corso per usare l'AI che gira dentro Chrome: Summarizer, Translator, Language Detector, Writer, Rewriter, Proofreader, Prompt API e Decisions API. Senza server, con demo in JavaScript.

**Titolo social (og:title)**
La tua AI gira su un server. Può girare nel browser.

**Descrizione social (og:description)**
Gemini Nano e le API AI di Chrome: riassumere, tradurre, correggere e fare prompt sul dispositivo dell'utente. Video, codice e demo.

**Slug**
`/built-in-ai-chrome` `[confermare: la landing di Decision Models è su /courses/ai/decision-models]`

---

## 1. Hero

**Occhiello**
Video corso · `[durata: DA VERIFICARE]` · JavaScript

**Titolo**
La tua AI gira su un server.
Può girare nel browser.

**Sottotitolo**
Impara a usare Gemini Nano e le API AI di Chrome: la tua pagina riassume, traduce, corregge e risponde ai prompt sul dispositivo dell'utente, senza mandare i dati a un server.

**Bottone principale**
Inizia il corso

**Bottone secondario**
Guarda il programma

**Riga sotto i bottoni**
`[durata: DA VERIFICARE]` · Codice delle demo incluso `[DA VERIFICARE]` · Nessun server, nessuna chiave API

**Testo per la grafica** _(a sinistra la richiesta che va al server, a destra la stessa richiesta che resta nel browser)_

La pagina chiama:
> `Summarizer.create()`

Con un server:
> pagina → rete → server → modello → rete → pagina

Con la built-in AI:
> pagina → API di Chrome → Gemini Nano → pagina

Sotto:
> on-device · no server · works offline

_Nota: è la stessa idea della copertina (slide 00) e della slide 02, "AI-powered tasks that run inside the browser"._

**Titoli alternativi**
1. Niente server. Solo il browser.
2. L'AI che il browser ha già
3. Riassumere, tradurre, correggere: sul dispositivo

---

## 2. Il problema

**Titolo**
Per un riassunto non serve un server

**Testo**
Vuoi riassumere un articolo, tradurre un messaggio di supporto, correggere un commento prima che l'utente lo pubblichi.

Oggi lo mandi a un modello sul cloud. Il testo esce dal computer dell'utente, aspetti l'andata e il ritorno dalla rete, e paghi ogni chiamata. Senza connessione, la funzione si ferma.

Per un modello grande e un compito complesso va bene. Per un riassunto di tre righe o una traduzione è tanto lavoro, e spesso lo stai pagando tu.

---

## 3. La soluzione

**Titolo**
L'AI è già nel browser

**Testo**
Chrome include delle API pensate per lavorare con modelli di AI che stanno dentro il browser. La pagina chiama un'API, Chrome passa la richiesta a un modello locale, che gira sulla GPU, sulla NPU o sulla CPU del dispositivo, e la risposta torna alla pagina. Il download e gli aggiornamenti dei modelli li gestisce il browser.

**Tre colonne**

**Modelli esperti**
Piccoli e fanno una cosa sola. Il Translator traduce, con pacchetti di lingua scaricati quando servono. Il Language Detector riconosce la lingua di un testo.

**API per compito su Gemini Nano**
Summarizer, Writer, Rewriter e Proofreader. Scegli tra opzioni fisse e passi il testo, senza scrivere un prompt.

**Prompt API**
Gemini Nano, direttamente: il prompt lo scrivi tu, con testo, immagini e audio, e la risposta può essere un JSON che rispetta uno schema.

**Frase di chiusura**
Non sostituisce il server: lo affianca. Nel corso vediamo anche l'approccio ibrido.

---

## 4. Numeri

**7**
API nel browser

**0 €**
di server per far girare il modello

**39**
lingue nel Translator, italiano compreso

**22 GB**
liberi sul disco per scaricare Gemini Nano

_Nota: 7, 0 € e 39 sono gli stessi numeri del teaser. Sul 7 vedi le cose da verificare in fondo: la slide 04 parla di "sette API più la Decisions API", mentre la slide 11 numera la Decisions API "7 / 7". Il 39 è la lista della documentazione, specifica di Chrome e "può cambiare". Il 22 GB è il requisito delle API sul modello di base, non la dimensione del modello: se preferisci un numero più positivo, usa "16 demo" `[DA VERIFICARE: le demo sono 16 nel copione, controlla quante ne mostri nei video]`._

---

## 5. Cosa imparerai

**Titolo**
Alla fine del corso saprai

- **Capire cos'è la built-in AI**: modelli esperti, Gemini Nano e quando conviene il dispositivo invece del server.
- **Controllare se il modello c'è** con `availability()` e i suoi quattro stati, e gestire il download con `monitor` e `downloadprogress`.
- **Rispettare l'attivazione dell'utente** con `navigator.userActivation.isActive`, e capire cosa fare quando Chrome rifiuta un download.
- **Riassumere testi** con il Summarizer: tipi, lunghezze, `summarize()` e `summarizeStreaming()`, e il "riassunto dei riassunti" per i testi lunghi.
- **Tradurre e riconoscere la lingua** con Translator e Language Detector, anche insieme.
- **Scrivere, riscrivere e correggere** con Writer, Rewriter e Proofreader.
- **Usare la Prompt API**: sessioni, system prompt, output JSON con uno schema, immagini e finestra di contesto.
- **Sapere cosa è pronto e cosa no**: quali API sono stabili, quali chiedono un flag o un origin trial, e come fare il debug con `chrome://on-device-internals`.

---

## 6. Un assaggio di codice

**Titolo**
Un controllo, un click, un riassunto

```js
if ('Summarizer' in self) {
  const availability = await Summarizer.availability();

  if (availability !== 'unavailable') {
    // dopo un click dell'utente
    const summarizer = await Summarizer.create({
      type: 'key-points',
      length: 'short',
      monitor(m) {
        m.addEventListener('downloadprogress', (e) => {
          console.log(`Download: ${Math.round(e.loaded * 100)}%`);
        });
      },
    });

    const summary = await summarizer.summarize(article.innerText);
  }
}
```

**Testo sotto il codice**
Il primo esempio del corso è tutto qui. L'API c'è? Il modello è pronto? Se va scaricato, il download parte al click dell'utente. Poi il testo dell'articolo diventa una lista di punti chiave, e non è mai uscito dal computer.

_Nota: il codice ricalca la slide 05a (feature detection, availability, user activation, monitor) e il consiglio della 05d su `innerText`._

---

## 7. Programma

**Titolo**
Il programma

_Nota: segue l'ordine del copione. Le durate dei singoli moduli vanno aggiunte a montaggio finito._

**1. Cos'è la built-in AI**
API della piattaforma web e modelli che girano nel browser. Modelli esperti e Gemini Nano, API per compito e Prompt API. Perché lato client: privacy, latenza, costi, offline. E quando conviene l'approccio ibrido, con Firebase AI Logic.

**2. Per iniziare**
I requisiti: sistema operativo, spazio su disco, GPU o CPU, rete. `availability()` e i suoi quattro stati, il download del modello, l'attivazione dell'utente. Cosa fare quando non funziona: `chrome://on-device-internals` e Web AI Studio.

**3. Lo stato delle API**
Cosa è stabile, cosa è in developer trial o in origin trial, cosa si prova solo con un flag. E i tipi TypeScript in `@types/dom-chromium-ai`.

**4. Summarizer**
`create()` e le sue opzioni, i quattro tipi di riassunto (`key-points`, `tldr`, `teaser`, `headline`), `summarize()` e `summarizeStreaming()`, le lingue supportate, gli iframe. E il "riassunto dei riassunti" per i testi troppo lunghi, con i suoi limiti.

**5. Translator e Language Detector**
Tradurre per coppia di lingue, i pacchetti lingua e perché ogni coppia risponde "downloadable". `translateStreaming()` e la coda delle traduzioni. Riconoscere la lingua con `detect()`, la soglia per i testi corti, e le due API insieme in una casella di supporto.

**6. Writer, Rewriter e Proofreader**
Scrivere un testo nuovo da un compito, riscriverne uno esistente con un altro tono, correggere grammatica e ortografia con le posizioni degli errori. E cosa serve oggi per attivarli.

**7. Prompt API**
Sessioni e system prompt, `samplingMode`, `prompt()` e `promptStreaming()`. Output JSON con `responseConstraint`. Immagini e audio. La finestra di contesto, `clone()` e `destroy()`.

**8. Decisions API**
La proposta più nuova: domande con le risposte possibili, e per ognuna un valore e una confidenza. I tre tipi di domanda (`boolean`, `choice`, `score`), `decide()` e la soglia.

### Le lezioni

_Nota: titoli presi dai nomi dei progetti ScreenFlow registrati finora (`_content/ai/built-in-ai/`). Non so se sono le lezioni definitive, quante saranno in tutto e quanto durano: completa dopo il montaggio. Nella cartella `videos/` ci sono anche "01. Intro to Built-in AI" e "02. Summerizer + Translator": `[DA VERIFICARE: sono lezioni a parte o il montaggio delle lezioni sotto?]`._

1. Availability `[durata DA VERIFICARE]`
2. User activation `[durata DA VERIFICARE]`
3. Controllo, download e creazione del Summarizer `[durata DA VERIFICARE]`
4. Le opzioni di `create()` `[durata DA VERIFICARE]`
5. `summarize()` e `summarizeStreaming()`, con il contesto `[durata DA VERIFICARE]`
6. Le lingue `[durata DA VERIFICARE]`
7. Translate `[durata DA VERIFICARE]`
8. Language Detector `[durata DA VERIFICARE]`
9. Riconosci, poi traduci `[durata DA VERIFICARE]`
10. `[Writer e Rewriter: DA VERIFICARE]`
11. `[Proofreader: DA VERIFICARE]`
12. `[Prompt API: DA VERIFICARE]`
13. `[Decisions API: DA VERIFICARE]`

---

## 8. Le demo

**Titolo**
Cosa vedrai funzionare

**Il download, dal vivo**
`availability()` passa da "downloadable" ad "available", con la barra del download. E se ricarichi la pagina, il download continua: lo gestisce Chrome, non la tua app.

**Lo stesso testo, quattro riassunti**
Cambi tipo e lunghezza e vedi come cambia il risultato. `summarize()` e `summarizeStreaming()` affiancati, con i tempi.

**Una casella di supporto in sette lingue**
Il Language Detector riconosce la lingua di ogni messaggio, il Translator lo traduce in italiano. "Thanks" resta sotto la soglia: troppo corto per essere sicuri.

**Un messaggio scortese, riscritto**
"Hey, l'app continua a crashare… sistemate asap!!" diventa un messaggio educato che dice la stessa cosa.

**Errori evidenziati, come in un correttore**
Il Proofreader restituisce il testo corretto e la posizione di ogni errore, per sottolinearlo nella pagina.

**Recensioni in JSON**
Cinque recensioni classificate con uno schema: prodotto, sentimento, stelle, problema. `JSON.parse` funziona sempre.

**Che razza di cane è?**
Una foto e una domanda a Gemini Nano. La risposta arriva, e l'immagine non lascia il computer.

**Bottone**
Prova le demo `[DA VERIFICARE: le demo sono online? Nel copione girano in locale con npm run dev]`

_Nota: le demo corrispondono a demo2, demo4/demo5, demo9, demo11, demo12, demo14 e demo15 del copione. Writer, Rewriter e Proofreader chiedono i flag: vicino al bottone serve una riga tipo "Alcune demo richiedono di attivare un flag in Chrome"._

---

## 9. Per chi è

**Titolo**
È per te se

- sviluppi applicazioni web e vuoi aggiungere funzioni di AI senza un backend;
- lavori con dati che preferisci non mandare a un server: messaggi, documenti, testi degli utenti;
- paghi un modello sul cloud per compiti semplici come riassumere o tradurre;
- vuoi sapere cosa può fare oggi il browser, e cosa non è ancora pronto.

**Titolo**
Non è per te se

- cerchi un corso su come addestrare o pubblicare un modello tuo;
- ti servono funzioni di AI su Android o iOS: queste API, per ora, sono solo desktop;
- non hai mai scritto codice.

**Cosa ti serve**
Le basi di JavaScript. Chrome su Windows 10 o 11, macOS 13 o successivi, Linux o un Chromebook Plus. Per le API su Gemini Nano: almeno 22 GB liberi sul disco e una GPU con più di 4 GB di VRAM, oppure una CPU con almeno 16 GB di RAM e 4 core. Una connessione serve solo per il primo download.

---

## 10. Cosa è incluso

- `[Durata: DA VERIFICARE]` di video `[in italiano: confermare]`
- Slide animate, da rivedere quando vuoi
- Il codice sorgente delle demo `[DA VERIFICARE]`
- `[Le demo online: solo se previste]`
- `[Accesso a vita / aggiornamenti / certificato: solo se previsti]`

---

## 11. Chi ti insegna

**Titolo**
Chi sono

**Testo**
Fabio Biondi, Google Developer Expert e sviluppatore freelance. Lavoro su web e AI come sviluppatore, formatore e speaker. `[Una frase sul perché di questo corso.]`

_Nota: nome e ruolo vengono dalla slide 01 (Google Developer Expert · Freelance; Web & AI, Speaker, Developer, Instructor). La landing di Decision Models online ha già una bio di Fabio: riusa quella se vuoi la stessa voce. `[confermare]`_

---

## 12. Prezzo

**Titolo**
L'AI nel browser, nel tuo prossimo progetto

**Prezzo**
`[00 €]`

**Sotto il prezzo**
`[Pagamento unico / gratuito / incluso nell'abbonamento]`

**Elenco**
`[Durata DA VERIFICARE]` di video · Codice delle demo · Slide animate · Sette API, una per una

**Bottone**
Inizia il corso

**Riga sotto il bottone**
`[Politica di rimborso, se prevista]`

_Nota: la landing di Decision Models online vende il corso con la membership (piani trimestrale e annuale, garanzia di rimborso a 15 giorni). Se vale anche qui, sostituisci prezzo e riga sotto il bottone._

---

## 13. Domande frequenti

**Funziona in tutti i browser?**
No. Le API sono di Chrome. Summarizer e Translator ci sono anche in Edge; Firefox e Safari, per ora, no. Per questo nel corso controlliamo sempre se l'API esiste prima di usarla.

**Funziona su smartphone?**
Per ora no. Le API su Gemini Nano non sono supportate su Android e iOS, e Translator e Language Detector non funzionano sui dispositivi mobili.

**I dati dell'utente vanno a Google?**
No. Serve una connessione per scaricare il modello la prima volta; quando lo usi, nessun dato viene mandato a Google.

**Posso usarle in produzione?**
Dipende dall'API. Summarizer, Translator e Language Detector sono stabili da Chrome 138. La Prompt API è stabile sul web da Chrome 148 e nelle estensioni da Chrome 138. Writer, Rewriter e Proofreader sono in developer trial: servono un flag o un origin trial. La Decisions API è una proposta in Dev Trial, che si prova con un flag o con l'estensione Web AI Studio. Nel corso vediamo come controllare, e come prevedere un'alternativa.

**Funziona in italiano?**
Il Translator sì: l'italiano è tra le 39 lingue. Le API su Gemini Nano, come il Summarizer, oggi supportano inglese, spagnolo, giapponese, tedesco e francese. L'italiano non c'è ancora.

**E se il dispositivo dell'utente non ce la fa?**
Succede: non tutti i dispositivi hanno i requisiti, e il modello può non essere disponibile. Per questo il corso parla di approccio ibrido: il dispositivo quando può, il server quando serve. Firebase AI Logic lo fa già.

**Quanto è grande il contesto della Prompt API?**
Su Chrome 158 la sessione dice 9.216 token. È un modello piccolo, pensato per compiti mirati. Nel corso vediamo come tenerlo sotto controllo e cosa succede quando si riempie.

**Devo usare Next.js?**
No. Le demo sono in Next.js `[confermare]`, ma le API sono JavaScript del browser e funzionano in qualsiasi stack.

**Le API cambiano in fretta: il corso invecchierà?**
Stati e versioni di Chrome cambieranno, e qualche API passerà da trial a stabile. Il modo di lavorare resta: controllare se l'API c'è, chiedere se il modello è pronto, aspettare il gesto dell'utente, creare, usare. `[Se prevedi aggiornamenti, dillo qui.]`

---

## 14. Chiusura

**Titolo**
Niente server. Solo il browser.

**Testo**
Riassumere, tradurre, correggere, rispondere a un prompt: lo fa già il browser, sul dispositivo dell'utente. In questo corso impari a usarlo, e a capire quando ti serve ancora il server.

**Bottone**
Disponibile ora →

---

## 15. Microcopy

**Menu**
Cosa impari · Programma · Demo · Domande frequenti

**Bottone nel menu**
Inizia il corso

**Barra fissa su mobile**
Built-in AI in Chrome, il video corso · `[00 €]` · Inizia

**Didascalia del trailer**
Guarda l'anteprima (`[0:00]`)

_Nota: il teaser è in `../teaser/out/` (16:9)._

**Se raccogli email prima del lancio**
- Titolo: Il corso sta arrivando
- Testo: Lascia la tua email e ti scriviamo il giorno del lancio.
- Bottone: Avvisami
- Conferma: Fatto. Ti scriviamo appena il corso è online.

**Footer**
© `[anno]` `[nome]` · Privacy · Cookie · Contatti
Chrome, Gemini e Firebase sono marchi di Google. Corso indipendente, non affiliato a Google. `[confermare]`

---

## Da verificare prima di pubblicare

- **Il numero 7.** Il teaser dice "7 API". Il copione ne elenca otto se conti Writer e Rewriter separati (Summarizer, Translator, Language Detector, Writer, Rewriter, Proofreader, Prompt, Decisions); la slide 04 parla di "sette API più la Decisions API", mentre la slide 11 numera la Decisions API "7 / 7" e le altre intro dicono "N / 6". Decidi quale conteggio usare e allinea pagina, teaser e slide.
- **Durata, numero di lezioni, durate delle lezioni**: ancora da montare.
- **Writer, Rewriter e Proofreader**: il copione dice che su Chrome 158, in un profilo pulito, servono i flag; nel Chrome principale funzionavano senza, forse per un flag attivato in passato o un field trial. Per il Proofreader la pagina di Chrome dice "origin trial" nel testo e "Developer trial" nella tabella.
- **Decisions API**: non è nella documentazione di Chrome ("not approved to ship"); il copione segnala che non è stata verificata su Chrome 158 prima della registrazione.
- **Requisiti**: valgono per le API su Gemini Nano. Le lingue (en, es, ja, de, fr) sono quelle "da Chrome 149".
- **Demo online e codice sorgente**: nel copione le demo girano in locale.
