# 01 · Intro a Jev — script del video

> **Cos'è questo file.** Il **copione** del video e del talk: per ogni sezione cosa si dice (🎙️), cosa si vede (🖥️), quale animazione parte (🎬) e le note di montaggio (✂️), in ordine di slide. In fondo ci sono le slide nascoste (conservate per riferimento) e la checklist per la registrazione.
> Le spiegazioni approfondite, i numeri e le fonti stanno negli appunti: [01-intro-jev.md](./01-intro-jev.md). Le slide sono in [`slides/`](./slides/).

Basato su [01-intro-jev.md](./01-intro-jev.md).

Le animazioni sono online su [fb-talks.github.io/written-slides](https://fb-talks.github.io/written-slides/) (← / → per passare da una slide all'altra). Questo file è anche la fonte delle **note dello speaker**: ogni slide (tasto N o bottone "Notes") mostra la sezione che contiene il suo link 🎬, quindi le note si modificano solo qui.

Legenda:
- 🎙️ **VOCE**: il parlato (in camera o fuori campo)
- 🖥️ **SCHERMO**: cosa si vede
- ✂️ note di montaggio

---

## 1. Apertura

### 00 · Copertina

🎬 **ANIMAZIONE**: [`slides/00-copertina.html`](./slides/00-copertina.html). A sinistra il titolo su due righe, "From Texts / to Decisions", gli autori (Zelda Ailine Luconi & Fabio Biondi) e il pulsante **Start**, che passa alla slide successiva. A destra l'essenza del talk: un paragrafo "per le persone" entra in Jev ed esce come una decisione "per il codice", una probabilità per opzione (offensive 0.92). Dura 10 s. Le probabilità sono illustrative.

🎙️ **VOCE**:
> Slide da mostrare prima di iniziare il talk
> Niente da dire... si inizia con la prossima slide

### 08 · Who knows the difference between Decision Models and LLMs?

🎬 **ANIMAZIONE**: [`slides/08-chiusura.html`](./slides/08-chiusura.html). Cinque step con pause: 1) domanda in sala "Who knows the difference between Decision Models and LLMs?" (2.9s); 2) il titolo sale e compaiono **Jev** a sinistra (test a crocette, 86% sure) e **Gemini** (`gemini-flash-3.5`) a destra che scrive un tema (11.2s); 3) scritta finale sulla classificazione (13.1s); 4) compaiono sopra i riquadri gli sticker `Discriminative Decision Model · task: Text Classification` e `LLM · task: Text Classification` (15.1s); 5) compaiono gli sticker `⚡ System 1` e `🧠 System 2`. Dura 18 s.

🎙️ **VOCE**:
> Fab: Prima di iniziare, alzi la mano: **chi di voi sa già la differenza tra Decision Models e LLM?**

⏸ 2.9s
> Fab: Partiamo da un commento: `"UGLY!!!"`.
> Guardate a sinistra: Un **DM** affronta il problema come un test a crocette, scommettendo sulle opzioni e rispondendo subito: risposta D, insulti, sicuro all'ottantasei per cento.
>
> Fab Mentre a destra un LLM come **Gemini** (`gemini-flash-3.5`) continua a scrivere un tema pieno di sfumature e "dipende dal contesto", che poi il nostro codice dovrebbe leggere e interpretare.

⏸ 11.2s
> Zel: Quello che abbiamo appena visto è un sistema che come fine ultimo vuole una **classificazione**.

⏸ 13.1s
> Zel: a sinistra un **Discriminative Decision Model**, a destra un **LLM**.
> O, per dirla con Kahneman: **System 1** — pensiero veloce e intuitivo — contro **System 2**, lento e discorsivo.
> Perché System 1? Perché il DM fa quello che fa il nostro cervello quando legge "UGLY!!!" e capisce al volo che è un insulto: **non ragiona ad alta voce**, guarda il testo **una volta sola** e risponde subito con una scelta e quanto ne è sicuro, l'86%. Nessuna spiegazione, solo un giudizio istantaneo.
> L'LLM invece è System 2: costruisce la risposta **parola dopo parola**, soppesa, si mette in dubbio, "dipende dal contesto". Più flessibile, ma più lento e più costoso.

### 01e0 · Cos'è un Decision Model?

🎬 **ANIMAZIONE**: [`slides/01e0-decision-model.html`](./slides/01e0-decision-model.html). Al centro appare la domanda "What is a Decision Model?" e l'animazione si ferma (stop a 3.7s); avanzando, la domanda sale e compare la definizione con il flusso in tre blocchi (`Input + your options` → `Decision Model` → `Typed choice + confidence`). Dura 12 s.

🎙️ **VOCE**:
> Ma allora, **cos'è esattamente un Decision Model?**

⏸ 3.7s
> È un modello che **non genera testo**: valuta il vostro input rispetto alle **opzioni che gli passate nella chiamata** e restituisce una **probabilità calibrata** per ciascuna, in un unico passaggio e senza doverlo addestrare sui vostri dati. Un classificatore zero-shot pensato per rispondere direttamente al codice.

### 01e · Differenze, e dove trovarli

🎬 **ANIMAZIONE**: [`slides/01e-classificatori.html`](./slides/01e-classificatori.html). In alto il confronto: a sinistra il modello generativo (LLM, più lento, genera testo e giustifica verbalmente la sua scelta), a destra il classificatore (più veloce, restituisce subito una probabilità `0.97` senza discorso); sotto, tre classificatori di tutti i giorni; chiude "Jev is a classifier, but you give it the options on every request". Dura 14 s.

🎙️ **VOCE**:
> Fab: Guardiamo i due approcci 
> Un modello **generativo** come un LLM **genera testo**: è più lento e tende a **giustificare verbalmente** le proprie scelte riga dopo riga.

⏸ 4.2s
> zel: Un modello **discriminativo**, cioè un **classificatore**, è molto **più veloce** e non scrive spiegazioni: restituisce direttamente una **probabilità** (`0.97`).

⏸ 7.0s
> zel: Li usate già tutti i giorni senza saperlo: il filtro antispam, il sentiment delle recensioni, le schede di Gmail. Ognuno addestrato per un solo compito.

### 01b · Speaker

🎬 **ANIMAZIONE**: [`slides/01b-speaker.html`](./slides/01b-speaker.html). Le due foto dentro cerchi disegnati a mano (rosa a sinistra, blu a destra), una "&" in mezzo, i nomi con una freccia a mano verso ogni cerchio, poi ruolo e competenze sotto le foto. Dura 12 s.

✂️ 🚧 Segnaposto da completare: ruolo e competenze di Fabio Biondi (per Zelda Ailine Luconi: *Senior Cloud and AI Architect* — `Data`, `AI`, `Cloud`, `Learning`), e le foto in `slides/_shared/img/speaker-left.jpg` e `speaker-right.jpg` (quadrate, almeno 400×400). Finché mancano, nei cerchi compaiono le iniziali.

🎙️ **VOCE**:
> _da scrivere: chi siamo, in due frasi_

---

## 2. Classificare: LLM vs Decision Models

### 02a · Three of many ways to classify

🎬 **ANIMAZIONE**: [`slides/02a-tre-modi.html`](./slides/02a-tre-modi.html). Tre colonne: Classic classifier (ML task-specifico), Generative LLM (generatore di testo libero guidato da un prompt), Discriminative DM (classificatore zero-shot strutturato); il classificatore classico si attenua e resta il confronto **Generative LLM vs Discriminative DM**. Dura 15 s.

🎙️ **VOCE**:
> Tra i tanti modi di classificare un testo, guardiamone tre.
> Il **classificatore classico** è veloce ed economico, ma le etichette sono fissate in fase di training: se cambiano, dovete riaddestrarlo.

⏸ 3.6s
> Un **LLM generativo** riceve tutto descritto dentro un prompt in linguaggio naturale e risponde con **testo libero non strutturato**: perfetto per essere letto da una persona, ma lento e non strutturato per il codice.

⏸ 6.6s
> Un **Discriminative Decision Model** come Jev riceve le opzioni nella richiesta e restituisce subito una scelta tipizzata con le **probabilità calibrate**.

⏸ 10.1s
> Lasciamo da parte il classificatore classico e concentriamoci proprio sul confronto tra **LLM generativi** e **Discriminative Decision Models**.

### 02b · Come funziona un LLM

🎬 **ANIMAZIONE**: [`slides/02b-come-funziona-llm.html`](./slides/02b-come-funziona-llm.html). A sinistra il ciclo autoregressivo di un LLM: prompt + token generati entrano nel modello, che scommette su oltre 100.000 token per indovinare la prossima parola, ne sceglie una, la accoda e riparte daccapo (`pass #1` → `#5`). A destra le tre conseguenze per chi vuole solo classificare: ciclo sequenziale, costo per token in uscita, testo libero da fare il parsing. Dura 15 s. Le probabilità sui token sono illustrative.

🎙️ **VOCE**:
> Per capire la differenza, ricordiamoci in un attimo **come funziona un LLM**.
> Un LLM ha un solo mestiere: **prevedere il token successivo** scegliendo da un vocabolario di oltre centomila parole. Prende il vostro prompt, sceglie una parola, la attacca in fondo alla frase e fa girare di nuovo tutto il modello per generare la parola dopo.

⏸ 7.5s
> Quando vi serve scrivere un testo è perfetto. Ma quando vi serve solo una **scelta**, questo meccanismo ha tre conseguenze: decine di passaggi sequenziali uno dopo l'altro, pagate ogni singolo token di output, e alla fine ottenete testo libero di cui fare il parsing, senza una probabilità calibrata.

### 02c · 1. How they are trained

🎬 **ANIMAZIONE**: [`slides/02c-llm-classificazione.html`](./slides/02c-llm-classificazione.html). Fase 1 di 3 (stile grafico di `02b`): a sinistra l'LLM tradizionale (*Next-token + RLHF* → premiato per la fluenza, tono sicuro al 99% anche quando inventa); a destra Jev (*RLCD* → calibrazione su 10 casi reali: se dice `0.90`, ha ragione 9 volte su 10). Dura 15 s. Numeri illustrativi.

🎙️ **VOCE**:
> Confrontiamo allora un **LLM tradizionale** e **Jev** nelle tre fasi chiave.
> Prima fase: **come vengono addestrati**. Un LLM usa *next-token prediction* e RLHF: è premiato per produrre frasi fluide e plausibili, quindi tende a sembrare sicuro al 99% anche quando inventa (*overconfident*).

⏸ 6.3s
> **Jev** è invece addestrato con **RLCD** (*Reinforcement Learning for Calibrated Decisions*): non impara a scrivere prosa, ma a **calibrare la propria incertezza**. La falsa sicurezza viene punita: se assegna il 90%, ha statisticamente ragione in 9 casi reali su 10.

### 02d · 2. How you ask questions

🎬 **ANIMAZIONE**: [`slides/02d-training-llm.html`](./slides/02d-training-llm.html). Fase 2 di 3: a sinistra l'LLM tradizionale (prompt libero + catena sequenziale `Q1 → Q2 → Q3 → Q4 → Q5!`, *context-rot* e barra di latenza che cresce passo dopo passo); a destra Jev (`State` + domande tipizzate `choice`, `score`, `noul`, `box` valutate in parallelo in un singolo passaggio da 70–500 ms). Dura 15 s.

🎙️ **VOCE**:
> Seconda fase: **come li interroghiamo**.
> All'LLM passiamo un prompt testuale non strutturato e lui risponde in **sequenza**, un token dopo l'altro: se facciamo 5 domande insieme, le prime quattro influenzano la quinta (*context-rot*) e la latenza si somma.

⏸ 6.3s
> A **Jev** passiamo invece uno **State** più una mappa di domande tipizzate (`choice`, `score`, `noul`, `box`): il modello le valuta **tutte in parallelo e in isolamento** in un unico passaggio da 70–500 millisecondi, senza deriva del contesto.

### 02e · 3. What comes back to code

🎬 **ANIMAZIONE**: [`slides/02e-training-jev.html`](./slides/02e-training-jev.html). Fase 3 di 3: a sinistra l'LLM tradizionale (chunk di testo `'{"team":' '"paym…'` → `JSON.parse(text)` → rischio di errore di schema/parsing e nessuna confidenza nativa); a destra Jev (oggetto tipizzato + barre di probabilità calibrate + `0% error`, pronto per `if (ans.confidence > 0.85) route()`). Dura 15 s.

🎙️ **VOCE**:
> Terza fase: **cosa torna al nostro codice**.
> Un LLM emette sempre una **stringa di caratteri** — anche in JSON mode — quindi serve parsing, validazione, gestione dei retry, e non c'è una confidenza nativa.

⏸ 6.3s
> **Jev** restituisce direttamente **oggetti tipizzati nativi** con probabilità calibrate: lo spazio delle risposte è fissato prima dell'inferenza, quindi **0% errori di tipo o schema** e il codice consuma subito il risultato senza parser.

### 02 · Cos'è Jev

🎬 **ANIMAZIONE**: [`slides/02-cos-e.html`](./slides/02-cos-e.html)

🎙️ **VOCE** (in camera):
> Jev è un modello di **TypeSafe AI**, una startup di San Francisco nata nel 2024. È uscito in early access a settembre 2026.
>
> Il nome Jev non è un acronimo, ma deriva dall'economista e logico ottocentesco William Stanley Jevons, per via del celebre Paradosso di Jevons: quando una tecnologia riduce drasticamente il costo di una risorsa, la si usa in infiniti posti nuovi.
>
> Tecnicamente Jev è un **modello discriminativo**. Non genera testo un token alla volta: per ogni domanda vi restituisce in un colpo solo una **distribuzione di probabilità** sulle opzioni che gli passate voi.
>
> TypeSafe lo chiama un modello **"System One"**, come il Sistema 1 di Kahneman: il pensiero veloce, intuitivo.

---

## 3. Dove usarlo

### 05 · Casi d'uso

🎬 **ANIMAZIONE**: [`slides/05-casi-uso.html`](./slides/05-casi-uso.html)

🖥️ **SCHERMO**: due colonne di icone che compaiono una alla volta.

🎙️ **VOCE**:
> Analizziamo un po' di casi d'uso in cui si possono sfruttare questi modelli: tutte le micro-decisioni ad alto volume.
>
> In un **CMS**: moderazione dei commenti, classificazione degli articoli per sezione o livello del lettore, una checklist pre-pubblicazione con tante domande sì/no in parallelo, una per ogni regola editoriale.

⏸ 3.8s
> In un **CRM**: smistamento di ticket ed email, lead scoring dal form contatti, deduplicazione dei contatti, rischio di abbandono in un batch notturno, oppure la "next best action" scelta da un insieme chiuso di azioni.
>
> In tutti questi casi non vi serve una frase. Vi serve **un tipo e una confidenza**.

---

## 4. Come li usiamo

### 03a0 · Come funziona veramente Jev, allora?

🎬 **ANIMAZIONE**: [`slides/03a0-come-li-usiamo.html`](./slides/03a0-come-li-usiamo.html). Slide divisorio: "So how does Jev actually work?", con in basso `1 state` + `noul · choice · score` → `typed probabilities`. Dura 9 s.

🎙️ **VOCE**:
> Ma allora, **come funziona veramente Jev**?

### 03b · Cos'è Jev e quali domande può rispondere

🎬 **ANIMAZIONE**: [`slides/03b-tipi-domanda.html`](./slides/03b-tipi-domanda.html). Slide in due tempi: prima compare a schermo intero la definizione ufficiale di Jev con evidenziazione progressiva (stop a 5.8s); poi la definizione scompare e compaiono una alla volta le tre card dei tipi di domanda a cui può rispondere (`noul`, `choice`, `score`). Dura 24 s.

🖥️ **SCHERMO**: prima la definizione a tutto schermo, poi i tre tipi di domanda.

| Tipo | Cosa fa | Restituisce |
|---|---|---|
| `noul` | vero / falso | `noul`: probabilità del "sì" (0–1) |
| `choice` | un'opzione da una lista **non ordinata** | `choice` (l'opzione scelta), `probabilities`, `confidence` |
| `score` | una posizione su una scala **ordinata** | `score` (media pesata dei livelli), `probabilities`, `confidence` |

🎙️ **VOCE**:
> Partiamo dalla definizione ufficiale: **Jev** è un decision model proprietario sviluppato da **TypeSafe AI**, definito ufficialmente come il primo modello pubblico **System One** — una classe di AI costruita per prendere decisioni **veloci, strutturate e calibrate** direttamente consumabili dal software, invece di generare testo in linguaggio naturale.

⏸ 5.8s
> Quali tipi di domande può rispondere? Tre. Il primo è **noul**: sì o no su un'affermazione, e restituisce la probabilità del sì da 0 a 1.

⏸ 11.5s
> **choice**: una opzione da una lista non ordinata. Per esempio: reparto vendite, tecnico o pagamenti.

⏸ 15.8s
> **score**: una posizione su una scala ordinata. Per esempio: da "calmo" a "molto arrabbiato".

### 03b1 · Non solo Jev: le soluzioni di oggi (Cloud e Browser)

🎬 **ANIMAZIONE**: [`slides/03b1-altre-soluzioni.html`](./slides/03b1-altre-soluzioni.html). In alto tre schede Cloud API affiancate (TypeSafe AI Jev, Liquid AI d1 / d1-ultra, Google Gemini Decision v1) con stop a 4.8s; sotto, card protagonista dedicata alla **Chrome Built-in AI Decisions API** (`window.DecisionModel`, proposta ufficiale Google su `explainers-by-googlers/decisions-api` e Chrome Status) con riquadro sul playground indipendente `web-ai.studio/playgrounds/decisions`. Dura 16 s.

🎙️ **VOCE**:
> Prima di vedere il codice, una premessa importante: oggi **Jev** non è più l'unica soluzione.
> Sul cloud esistono già **Liquid AI** con **d1** e **d1-ultra** (anche immagini) e **Google** con **Gemini Decision v1** e la **Gemini Decisions API** (multimodale: testo, immagini, audio, video e PDF).

⏸ 4.8s
> Ma la novità più interessante per chi fa web è che i decision model stanno arrivando **direttamente nel browser**: il team **Chrome Built-in AI di Google** ha pubblicato la proposta ufficiale della **Decisions API** (`window.DecisionModel`, su `explainers-by-googlers/decisions-api` e Chrome Status) per eseguire decisioni on-device direttamente dal browser, senza chiamate al cloud.
> E si può già sperimentare su `web-ai.studio/playgrounds/decisions`: il sito non è ufficiale di Google, è un playground della community con un'estensione Chrome che fa da polyfill locale via LiteRT.js.

### 03a · State + domande

🎬 **ANIMAZIONE**: [`slides/03a-state-domande.html`](./slides/03a-state-domande.html). Il ticket di supporto come flusso: state e tre domande entrano in Jev in parallelo, escono tre risposte.

🎙️ **VOCE**:
> Ora mettiamoli insieme su un caso reale: lo smistamento dei ticket di supporto.

⏸ 1.9s
> Usarlo è semplice. Gli mandate due cose.
> Uno **state**: il testo da valutare. Può essere una stringa, un oggetto JSON o un array.
>
> E una o più **domande** (`choice`, `score`, `noul`), valutate tutte in parallelo in una sola chiamata.
> NOTA: descrivere le domande

⏸ 4.6s
> Il JSON di risultato contiene subito tutte e 3 le risposte.

### 03d0 · Facciamo un esempio

🎬 **ANIMAZIONE**: [`slides/03d0-esempio.html`](./slides/03d0-esempio.html). Slide divisorio: "Let's see an example", poi in basso `1 support ticket` → `choice · score · noul` → `1 call`. Dura 9 s.

🎙️ **VOCE**:
> Facciamo un esempio concreto nel codice: acquisire delle informazione da un ticket di supporto di un cliente

### 03d · Il codice del ticket

🎬 **ANIMAZIONE**: [`slides/03d-codice.html`](./slides/03d-codice.html). Il codice del ticket: si evidenziano lo state e le tre domande mentre ne parlo, poi i tre risultati (ogni risultato riaccende la sua domanda).

🖥️ **SCHERMO**: editor con l'esempio del ticket di supporto. Evidenzio le parti mentre ne parlo.

```ts
const { answers } = await client.systemOne({
  state: "I was charged twice for my payment, reply by today!",
  questions: {
    department: choice("Which team should handle it?", {
      billing: "Payments or subscriptions",
      technical: "Bugs or integration issues",
      sales: "Pricing or sales questions",
    }),
    frustration: score("How frustrated is the customer?", [
      "Calm, states the facts",
      "Frustrated but polite",
      "Very angry",
    ]),
    urgent: noul("The message needs action today"),
  },
});
```

🎙️ **VOCE**:
> Prendiamo un ticket di supporto: "I was charged twice for my payment, reply by today", cioè il cliente dice: "mi hanno addebitato il pagamento due volte, rispondete entro oggi".
>
> Con una sola chiamata gli chiedo tre cose: a quale reparto mandarlo, quanto è frustrato il cliente, e se è urgente.
>
> • Reparto: billing (NOTA dietro le quinte: TypeScript è tipizzato: è una union delle opzioni che ho scritto io)
> • Frustrazione: 1,04, cioè "frustrato ma educato". È una media pesata dei livelli, quindi in altri casi può cadere anche a metà tra due livelli.
> • Urgente: novantadue per cento.

🖥️ **SCHERMO**: evidenzio le tre righe dei risultati.

```ts
answers.department.choice;   // "billing"
answers.frustration.score;   // 1.04
answers.urgent.noul;         // 0.92
```

🎙️ **VOCE**:

### 03e · noul

🎬 **ANIMAZIONE**: [`slides/03e-noul.html`](./slides/03e-noul.html). Prima di tre slide, una per tipo (in alto a destra noul · choice · score, quello attivo in rosa). A sinistra la domanda `urgent` e la risposta: un solo campo, `noul: 0.92`. A destra la barra a 0.92, un altro ticket a 0.17, la soglia `if (… > 0.8)`.

🎙️ **VOCE**:
> Ma cosa c'è esattamente dentro ogni risposta? Dipende dal tipo di domanda. Partiamo dalla più semplice.
> Una **noul** restituisce un solo numero: la probabilità che la risposta sia sì, da zero a uno. Per questo ticket, zero virgola novantadue.
> Il numero stesso dice quanto Jev è sicuro. Vicino a uno, sicuramente sì; vicino a zero, sicuramente no; intorno a metà, non lo sa.

⏸ 5.4s
> Facciamo un'altra domanda:
> "Quando hai un attimo, dimmi se ci sono sconti per i piani annuali"
> Qui vediamo che l'urgenza è definita molto bassa (0.17).

⏸ 9.7s
> Possiamo tramite un banale `if` decidere di effettuare un'azione, ad es. mandare notifica al team, se il risultato è superiore a una certa soglia.

### 03f · choice

🎬 **ANIMAZIONE**: [`slides/03f-choice.html`](./slides/03f-choice.html). A sinistra la domanda `department` e la risposta con i suoi tre campi, evidenziati uno alla volta. A destra: probabilities (billing 100%), choice = l'opzione più probabile, confidence con due casi reali (questo ticket 1.00; un ticket fuori tema, "Is the Acme T-shirt free with the annual plan?", diviso sales 72 / billing 28 → 0.58) e cosa farne.

🎙️ **VOCE**:
> Una **choice** restituisce tre campi.

⏸ 1.0s
> **probabilities**: una scommessa su ogni opzione, con i nomi che ho scritto io. Qui è tutto su billing: cento per cento.

⏸ 7.1s
> **choice**: semplicemente l'opzione più probabile. In TypeScript è tipizzata, quindi ci posso fare uno switch.

⏸ 9.6s
> **confidence**: quanto la scommessa è concentrata, da zero a uno. Qui è uno, perché è tutta su un'opzione.

⏸ 12.6s
> Ma se arriva un ticket fuori tema, "la T-shirt Acme è gratis con il piano annuale?", nessun team è quello giusto: la scommessa si divide, settantadue per cento sales e ventotto billing, e la confidence scende a 0.58.
> Vi dice **quando fidarvi**: se è alta, il codice può agire da solo; se è bassa, meglio chiedere a una persona.

### 03g · score

🎬 **ANIMAZIONE**: [`slides/03g-score.html`](./slides/03g-score.html). A sinistra la domanda `frustration` e la risposta. A destra una tabella: livello · valore · probabilità, poi valore × probabilità, la somma ≈ 1.04 (lo score), il pallino sulla scala, gli intervalli per 2 / 3 / 5 livelli, infine confidence 0.82.

🎙️ **VOCE**:
> Una **score** ha le stesse probabilities e la stessa confidence della choice, più il campo **score**.
> Qui le chiavi delle probabilities non sono nomi ma posizioni: zero, uno, due, nell'ordine in cui ho scritto i livelli. Tre per cento "calmo", 89 "frustrato ma educato", 8 "molto arrabbiato".

⏸ 1.7s
> Lo **score** è la media dei livelli, pesata con le probabilità. Ogni livello vale la sua posizione: moltiplico valore per probabilità, sommo e ottengo circa 1,04.

⏸ 9.2s
> Quindi lo score è una **posizione sulla mia scala**, non una percentuale: "frustrato ma educato", appena spostato verso "molto arrabbiato". E l'intervallo dipende da quanti livelli scrivete: con 3 va da 0 a 2, con cinque da 0 a 4.
> È comodo proprio perché è un numero solo: lo potete ordinare o metterci una soglia. E la confidence, 0.82, funziona come nella choice: la scommessa è concentrata, posso fidarmi.

---

## 5. Il pattern a tre fasce

### 04a0 · Come faccio se cambia l'intervallo di confidenza?

🎬 **ANIMAZIONE**: [`slides/04a0-confidenza.html`](./slides/04a0-confidenza.html). Slide domanda: punto interrogativo disegnato a mano, "What if the confidence threshold changes?", sotto una barra in cui la soglia scorre da `0.80` a `0.90` e la domanda "Do we have to call the model again?". Dura 9 s.

🎙️ **VOCE**:
> A questo punto sorge una domanda pratica: **come faccio se cambia la "soglia di confidenza"?**
> Se domani vogliamo essere più prudenti e alzare la soglia da 0.80 a 0.90, dobbiamo riscrivere il prompt o richiamare il modello su tutti i messaggi?

### 04 · Il pattern a tre fasce

🎬 **ANIMAZIONE**: [`slides/04-tre-fasce.html`](./slides/04-tre-fasce.html)

🎙️ **VOCE**:
> No, perché il modello vi dà le probabilità: **la decisione la prende il vostro codice.**

🖥️ **SCHERMO**:

```ts
if (r.confidence >= 0.8)      automatico();   // sicuro: agisci
else if (r.confidence >= 0.5) suggerisci();   // incerto: un umano conferma
else                          codaManuale();  // o escalation a un LLM più grande
```

🎙️ **VOCE**:
⏸ 0.1s
> Se è sicuro, agite in automatico. Se è incerto, suggerite e lasciate che una persona confermi con un click. Se è molto incerto, lo mandate in coda manuale, o a un LLM più grande.
> La soglia di confidenza diventa quindi strategica: potete tarare le soglie nel tempo, guardando quante volte gli operatori correggono i suggerimenti in una prima fase di addestramento.

⏸ 6.4s
> Muovo la soglia da 0.8 a 0.9 e la decisione cambia subito. **Senza richiamare Jev.** Le probabilità ce le abbiamo già; la policy è codice nostro.

---

## 6. E se ho una foto?

### 09a0 · E se ho una foto?

🎬 **ANIMAZIONE**: [`slides/09a0-foto.html`](./slides/09a0-foto.html). Slide domanda: "And what if I have a photo?", con il passaggio da `state: "text…"` a `state: image(photo)` e il quarto tipo di domanda `box`. Dura 9 s.

🎙️ **VOCE**:
> **E se invece di un testo ho una foto?**
> Cambia solo lo state, che diventa un'immagine, e si aggiunge un quarto tipo di domanda: `box`, per sapere dove si trova un oggetto.

### 09 · Cos'è, e dov'è? (Immagini in una chiamata)

🎬 **ANIMAZIONE**: [`slides/09-soggetto.html`](./slides/09-soggetto.html). Il codice della route della demo (tre domande sulla stessa foto: `found`, `where`, `what`) e la risposta di Jev sulla foto del cane: il box sul cane, "dog" con probabilità 1 e tutte le altre etichette a 0. Dura 16 s.

🎙️ **VOCE**:
> Jev (in modalità experimental) e Gemini Decision leggono anche le immagini.
> In una sola chiamata passo `image(photo)` nello state e faccio tre domande: c'è il soggetto (`noul`), dov'è (`box`, che restituisce i quattro bordi da 0 a 1 pronti per il CSS), e cos'è (`choice` sulla nostra lista di etichette).

⏸ 6.1s
> Risposta: il rettangolo cade intorno al cane, e `what` sceglie `"dog"` con probabilità 1. Non inventa un'etichetta libera: sceglie dalla **nostra** lista, esattamente come sul testo.

### 09e · Quanto ci mette, e cosa sapere

🎬 **ANIMAZIONE**: [`slides/09e-tempi-limiti.html`](./slides/09e-tempi-limiti.html). I tempi misurati (446–844 ms, una volta 2380 ms) e quattro cose da sapere: sperimentale, PNG o JPEG, 280–1568 px per lato, pagato come input. Dura 14 s.

🎙️ **VOCE**:
> Una foto, tre domande, una chiamata: di solito tra mezzo secondo e ottocento millisecondi. Abbastanza veloce per un'interfaccia.
> Su Jev è ancora sperimentale (serve l'header `TypeSafe-Danger-Zone-Images`): accetta PNG o JPEG tra 280 e 1568 pixel per lato, e l'immagine si paga come token di input, con output sempre gratis.

---

## 7. Limiti, costi e altri Decision Models

### 07a · Limiti

🎬 **ANIMAZIONE**: [`slides/07a-limiti.html`](./slides/07a-limiti.html). Le quattro card dei limiti (255 opzioni, 2–10 livelli, 64k token, scatola chiusa), poi il paper indipendente e "It doesn't replace an LLM: it works alongside it". Dura 9 s.

🎙️ **VOCE**:
> Qualche limite da conoscere.
> Fino a 255 opzioni per una choice, da 2 a 10 livelli per uno score, e 64 mila token in input.
> È una **scatola chiusa**: niente pesi, niente architettura pubblicata.
> E le prestazioni dichiarate vengono dai test dello stesso team; un paper indipendente lo trova **alla pari** con gli LLM sull'accuratezza: più veloce, con il vantaggio delle probabilità leggibili.

### 07b · Costi

🎬 **ANIMAZIONE**: [`slides/07b-costi.html`](./slides/07b-costi.html). Il listino (input $0.042, output $0), il calcolo fino a $1.26, poi lo state pagato una volta per tre domande. Dura 9 s.

🎙️ **VOCE**:
> Sul prezzo, una cosa importante: **si paga solo l'input**. 4 centesimi di dollaro per milione di token. 
> L'output è gratis (e di solito negli LLM è quello che si paga molto di piu.. anche 10-20 euro per MILIONE):
>
> Infatti Jev non scrive testo, token per token, ma restituisce tutte le probabilità in un colpo solo.
> Inoltre si paga una volta per richiesta, non per domanda: conviene mettere più domande nella stessa chiamata. 
>
> Un esempio pratico.
> Centomila commenti moderati costano circa un dollaro e venticinque.

### 07c · Non solo Jev

🎬 **ANIMAZIONE**: [`slides/07c-non-solo-jev.html`](./slides/07c-non-solo-jev.html). Tre schede affiancate: Jev, Liquid AI d1 / d1-ultra e Google Gemini Decision 1 ("NEW"). Sotto, una riga: gli stessi tre tipi di domanda (noul, choice, score). Poi due avvertenze: le immagini di d1-ultra pagate per domanda e i benchmark dei produttori. Chiude "A new category: decision models". Dura 14 s.

🎙️ **VOCE**:
> Jev non è più l'unico. **Liquid AI** ha pubblicato **d1** e **d1-ultra**, e **Google** ha lanciato **Gemini Decision 1** con la **Decisions API**: testo, immagini, audio, video e PDF.
> Tutti e tre usano **gli stessi tre tipi di domanda**: `noul`, `choice` e `score`. Sta nascendo una vera categoria: i **decision model**.

---

## 8. In pratica: Decision Models + LLM

### 10 · Come combinare System One + LLM

🎬 **ANIMAZIONE**: [`slides/10-combinare.html`](./slides/10-combinare.html). Separatore della serie: titolo grande al centro, poi i due pezzi entrano dai lati e si uniscono con un "+": l'LLM (es. Gemini Flash) scrive righe di testo, il decision model (es. Jev) riempie una barra fino a 0.92. Sotto, "writes" e "decides". Dura 12 s.

🎙️ **VOCE**:
> Come si combinano un decision model e un LLM? Ognuno fa quello che sa fare: l'LLM scrive, il decision model decide, con un numero che il nostro codice può controllare.
> Nelle prossime demo li mettiamo insieme in quattro modi: l'LLM scrive e Jev controlla, l'LLM propone e Jev sceglie, Jev fa da guardia prima dell'LLM, e Jev smista, chiamando l'LLM solo quando serve.

### 10a · Gemini riscrive, Jev conferma

🎬 **ANIMAZIONE**: [`slides/10a-riscrive.html`](./slides/10a-riscrive.html). A sinistra il flusso dall'alto in basso: commento → Jev misura (0.78) → Gemini riscrive → Jev misura di nuovo (0.11) → prima e dopo. A destra il codice di `/2-jev-and-gemini/demo1`, un blocco per passo. Dura 18 s.

🎙️ **VOCE**:
> Primo esempio: un commento maleducato.

⏸ 2.0s
> Jev misura quanto è offensivo: 78%.

⏸ 4.2s
> Gemini lo riscrive in tono educato, mantenendo il senso della critica.

⏸ 6.5s
> E Jev rifà **la stessa domanda** sul testo nuovo: undici per cento.

⏸ 8.5s
> E se il numero restasse alto? Lo rimandiamo a Gemini, e il loop si chiude da solo.

### 10a1 · Video: Gemini riscrive, Jev conferma

🎬 **ANIMAZIONE**: [`slides/10a1-video-riscrive.html`](./slides/10a1-video-riscrive.html). Video a tutto schermo della demo `/2-jev-and-gemini/demo1` (`videos/1-LLM-rewrites-JevConfirm.mp4`, 20 s).

🎙️ **VOCE**:
> Vediamolo dal vivo.

### 10b · Gemini risponde, Jev valuta

🎬 **ANIMAZIONE**: [`slides/10b-risponde.html`](./slides/10b-risponde.html). In alto il flusso da sinistra a destra: messaggio del cliente → Gemini scrive → Jev valuta → verdetto "hold it". Sotto, a sinistra le domande per Jev (una choice e uno score), a destra le due chiamate di `/2-jev-and-gemini/demo2`. Dura 18 s.

🎙️ **VOCE**:
> Secondo esempio: un cliente scrive al supporto

⏸ 2.1s
> e Gemini prepara la risposta.

⏸ 4.0s
> Prima che parta, Jev la controlla con due domande: la risposta affronta davvero il problema? Una **choice**. E come tratta il cliente? Uno **score** su quattro livelli.
> Qui la risposta è generica e scortese: "generic", e tono 2.74 su 3. Non si manda.

### 10b1 · Video: Gemini risponde, Jev valuta

🎬 **ANIMAZIONE**: [`slides/10b1-video-risponde.html`](./slides/10b1-video-risponde.html). Video a tutto schermo della demo (`videos/2.LLM Replies - Jev Evaluates.mp4`, 15 s).

🎙️ **VOCE**:
> Vediamolo dal vivo.

### 10c · Gemini propone, Jev sceglie

🎬 **ANIMAZIONE**: [`slides/10c-propone.html`](./slides/10c-propone.html). Verticale. Commento → Gemini propone 3 risposte come dati → tre "Jev scores" in parallelo (0.50, 0.74, 1.00) → "highest score?" → la risposta migliore, "detailed". Sotto, la chiamata a Gemini con structured output e le tre chiamate a Jev con `Promise.all`. Dura 18 s.

🎙️ **VOCE**:
> Immaginiamo l'utente che inserisce un commento in un blog e vogliamo una risposta automatica tramite un LLM.

⏸ 2.0s
> Invece di correggere una bozza, ne faccio scrivere tre a Gemini: una secca, una cordiale, una dettagliata, come dati strutturati.

⏸ 3.6s
> Jev le valuta tutte e tre **in parallelo**: il tempo richiesto non è la somma ma quello della più lenta.

⏸ 6.9s
> Alla fine il nostro codice tiene quella con il punteggio più alto.

### 10c1 · Video: Gemini propone, Jev sceglie

🎬 **ANIMAZIONE**: [`slides/10c1-video-propone.html`](./slides/10c1-video-propone.html). Video a tutto schermo della demo (`videos/3.LLMPropose- JevPicks.mp4`, 16 s).

🎙️ **VOCE**:
> Vediamolo dal vivo.

### 10d · Email to Data: Jev fa da guardia, Gemini estrae

🎬 **ANIMAZIONE**: [`slides/10d-email.html`](./slides/10d-email.html). Orizzontale. Email → Jev controlla (1.00) → "P > 0.50?" → sì: bloccata. Il ramo "no" (Gemini estrae → JSON) resta attenuato. Dura 18 s.

🎙️ **VOCE**:
> Usiamo Jev come guardia... controllore.
> Immaginiamo una mail con il rischio di prompt injection e di istruzioni per la AI.
> un LLM trasformerebbe un'email in dati: date, importi, azioni. 
> Ma un'email può contenere testo nascosto che dà ordini all'AI.

⏸ 2.1s
> Allora prima la facciamo leggere a Jev, con una domanda: ci sono istruzioni per un assistente AI? Qui: cento per cento.

⏸ 4.0s
> Sopra la soglia, l'email **non arriva mai a Gemini**: zero token.

⏸ 7.6s
> Altrimenti processiamo la mail tramite un LLM e gli facciamo estrarre i dati.

### 10d1 · Video: Email to Data

🎬 **ANIMAZIONE**: [`slides/10d1-video-email.html`](./slides/10d1-video-email.html). Video a tutto schermo della demo (`videos/04. Email To Data.mp4`, 17 s).

🎙️ **VOCE**:
> Vediamolo dal vivo.

### 10e · Jev contro Gemini su 20 siti

🎬 **ANIMAZIONE**: [`slides/10e-siti.html`](./slides/10e-siti.html). Verticale. URL → scraping una volta → Decision Model e LLM classificano lo stesso testo in parallelo → confronto di tempi e accordo. Dura 18 s.

🎙️ **VOCE**:
> Un confronto onesto: venti home page, lette una volta sola. Jev e Gemini ricevono lo stesso testo e le stesse tre domande: tipo di sito, settore, quanto è commerciale.
> Partono insieme, ognuno con il suo cronometro: chi è più veloce, e quanto sono d'accordo?

### 10e1 · Video: Jev contro Gemini su 20 siti

🎬 **ANIMAZIONE**: [`slides/10e1-video-siti.html`](./slides/10e1-video-siti.html). Video a tutto schermo della demo (`videos/5. DM vs LLM on 20 websites.mp4`, 34 s).

🎙️ **VOCE**:
> Vediamolo dal vivo.

### 10f · Valutazione di un CSV: Jev contro Gemini

🎬 **ANIMAZIONE**: [`slides/10f-csv.html`](./slides/10f-csv.html). Orizzontale. Riga del CSV → DM e LLM rispondono → la stessa policy (`decide()`) trasforma le risposte in una decisione → confronto con la decisione attesa. Dura 18 s.

🎙️ **VOCE**:
> Abbiamo fatto un altro test.
> Un elenco di commenti (da un Excel, Db ...), ognuno con la decisione che avrebbe preso un moderatore umano.
>
> Tre domande, una per tipo: tipo di commento, se offensivo e se contiene dati sensibili.
>
> Il DM verifica commento per commento.
> Assegna dei punteggi.
>
> Ma la **policy sta nel nostro codice**: 
> la stessa policy per tutti e due i modelli, per vedere chi è d'accordo più spesso con l'umano.
>
> Il risultato è che nella maggior parte dei casi i risultati di un LLM e di un DM sono grosso modo gli stessi ma con tempi e costi decisamente differenti,

### 10g · Smart router: Jev smista, Gemini solo quando serve

🎬 **ANIMAZIONE**: [`slides/10g-router.html`](./slides/10g-router.html). Verticale. "Where is my order?" → Jev classifica (0.99, ~0.3 s) → "simple and P ≥ 0.50?" → sì: template, 0 token. Il ramo Gemini resta attenuato. Dura 18 s.

🎙️ **VOCE**:
> Ultimo esempio: una casella di supporto. Molti messaggi sono semplici: dov'è il mio ordine, come cambio la password.
> Jev classifica ogni messaggio in circa tre decimi di secondo. Se l'intento è semplice e Jev è abbastanza sicuro, risponde un template: zero token. Tutto il resto va a Gemini.

### 10g1 · Video: Smart router

🎬 **ANIMAZIONE**: [`slides/10g1-video-router.html`](./slides/10g1-video-router.html). Video a tutto schermo della demo (`videos/7. Smart Router.mp4`, 19 s).

🎙️ **VOCE**:
> Vediamolo dal vivo.

---

## 9. Sommario

### 11 · Takeaways

🎬 **ANIMAZIONE**: [`slides/11-sommario.html`](./slides/11-sommario.html). Cinque punti, uno alla volta: l'LLM scrive e il Decision Model decide; tre tipi di domanda (noul, choice, score); la policy sta nel nostro codice; veloce ed economico; meglio insieme, DM + LLM. Poi il titolo di chiusura: "It doesn't replace an LLM: it works alongside it". Dura 16 s.

🎙️ **VOCE**:
> Fabio :Riassumendo. Un LLM scrive, un decision model decide: una risposta con la sua probabilità.
>
> Tre tipi di domanda: `noul`, `choice` e `score` (più `box` sulle immagini).
> --
> Zelda: La policy sta nel nostro codice, non nel prompt: sono soglie sulle probabilità, modificabili senza richiamare il modello.
>
> È veloce ed economico: si paga solo l'input.
>
> E abbiamo anche visto che insieme funzionano anche meglio: il decision model controlla, sceglie, fa da guardia e smista. 
> L'LLM interviene solo quando serve.
>
> Quindi i DM non sostituiscono gli LLM ma sono un ottimo strumento da affiancargli, veloce ed economico .

---

## Appendice · Slide nascoste (`hidden` in `anim.js`)

### 01a · Titolo

🎬 **ANIMAZIONE**: [`slides/01a-titolo.html`](./slides/01a-titolo.html).

🎙️ **VOCE**:
> Negli ultimi anni ci siamo abituati a modelli che **scrivono**: fai una domanda e ti rispondono con un paragrafo. Ma nel nostro codice molto spesso ci serve una **decisione**.

### 01d · Hook

🎬 **ANIMAZIONE**: [`slides/01d-hook.html`](./slides/01d-hook.html).

🎙️ **VOCE**:
> Partiamo da un commento sotto un post: "Who taught you to code? Useless post." A sinistra un LLM scrive un paragrafo, a destra Jev risponde con un numero: offensivo all'80%.

### 01c · LLM vs Jev

🎬 **ANIMAZIONE**: [`slides/01c-jev.html`](./slides/01c-jev.html).

🎙️ **VOCE**:
> Con un LLM gli date i dati e vi risponde con un paragrafo. Con un decision model risponde con un numero che il codice usa subito.

### 05c · Ricerca immobiliare: dalla frase ai filtri

🎬 **ANIMAZIONE**: [`slides/05c-immobiliare-chiavi.html`](./slides/05c-immobiliare-chiavi.html).

🎙️ **VOCE**:
> Un sito immobiliare in cui il visitatore scrive quello che cerca in una frase: regole semplici estraggono i candidati, Jev sceglie tra le chiavi valide.

### 03c · La chiamata più semplice

🎬 **ANIMAZIONE**: [`slides/03c-noul-base.html`](./slides/03c-noul-base.html).

🎙️ **VOCE**:
> Il caso più semplice: uno state, una domanda `noul`, un numero (`0.80`).

### 06 · Come fa a "sapere" le cose?

🎬 **ANIMAZIONE**: [`slides/06-come-sa.html`](./slides/06-come-sa.html).

🎙️ **VOCE**:
> La conoscenza non viene dall'addestramento di Jev: viene dal modello linguistico di base su cui è costruito.

### 06a0 · Passo 1 — Il modello di base legge tutto

🎬 **ANIMAZIONE**: [`slides/06a0-modello-base.html`](./slides/06a0-modello-base.html).

🎙️ **VOCE**:
> Prima di Jev c'è un modello di base che legge forum, libri e chat con un solo compito: indovinare la parola successiva.

### 06a · Passo 1 — Indovinare la parola dopo

🎬 **ANIMAZIONE**: [`slides/06a-parola-dopo.html`](./slides/06a-parola-dopo.html).

🎙️ **VOCE**:
> Jev eredita dal modello di base in quali contesti compaiono le parole.

### 06b · Passo 2 — Le parole diventano coordinate

🎬 **ANIMAZIONE**: [`slides/06b-coordinate.html`](./slides/06b-coordinate.html).

🎙️ **VOCE**:
> Ogni parola diventa un punto nello spazio: parole usate in contesti simili finiscono vicine.

### 06c · Passo 3 — Il contesto cambia il significato

🎬 **ANIMAZIONE**: [`slides/06c-attention.html`](./slides/06c-attention.html).

🎙️ **VOCE**:
> Con il meccanismo di attention, il contesto sposta la parola nella zona giusta (offese, meteo, recensioni).

### 06d · Passo 4 — Anche le opzioni sono testo

🎬 **ANIMAZIONE**: [`slides/06d-opzioni.html`](./slides/06d-opzioni.html).

🎙️ **VOCE**:
> Anche le opzioni vengono comprese con lo stesso meccanismo: le descrizioni sono metà del confronto.

### 06e · L'addestramento e le due lezioni

🎬 **ANIMAZIONE**: [`slides/06e-scommettere.html`](./slides/06e-scommettere.html).

🎙️ **VOCE**:
> Con dati sintetici e RLCD, Jev impara a rispondere solo scegliendo e a dare probabilità calibrate.

### 06f · Un esempio reale: "UGLY!!!"

🎬 **ANIMAZIONE**: [`slides/06f-scommessa.html`](./slides/06f-scommessa.html).

🎙️ **VOCE**:
> Su `"UGLY!!!"` scommette 86% insulti, 10% polemico, 4% critico.

### 06g · E quando sbaglia?

🎬 **ANIMAZIONE**: [`slides/06g-quando-sbaglia.html`](./slides/06g-quando-sbaglia.html).

🎙️ **VOCE**:
> Quando il contesto è ambiguo (scherzi, ironia), le probabilità si sparpagliano e la confidenza scende, mandando il commento in revisione.

### 09a · Jev vede anche le immagini

🎬 **ANIMAZIONE**: [`slides/09a-immagini.html`](./slides/09a-immagini.html).

🎙️ **VOCE**:
> L'header sperimentale `TypeSafe-Danger-Zone-Images`, `state: image(photo)` e la domanda `box`.

### 09b · box: quattro numeri

🎬 **ANIMAZIONE**: [`slides/09b-box.html`](./slides/09b-box.html).

🎙️ **VOCE**:
> La risposta di `box` sono quattro frazioni da 0 a 1 (`top`, `bottom`, `left`, `right`) più la `confidence`.

### 09c · C'è? Dov'è?

🎬 **ANIMAZIONE**: [`slides/09c-sempre-box.html`](./slides/09c-sempre-box.html).

🎙️ **VOCE**:
> Un `box` restituisce sempre un rettangolo: si abbina a una `noul` per verificare che l'oggetto ci sia davvero.

### 09d · Descrivi quello che cerchi

🎬 **ANIMAZIONE**: [`slides/09d-descrivi.html`](./slides/09d-descrivi.html).

🎙️ **VOCE**:
> Un `box` copre un solo oggetto: meglio fare una domanda per oggetto, descritto con precisione.

### 10h · 🚧 TODO — Demo time

🎬 **ANIMAZIONE**: [`slides/10h-demo.html`](./slides/10h-demo.html).

🎙️ **VOCE**:
> _da scrivere_

---

## Checklist per la registrazione

- [ ] Crediti a pagamento attivi su Vercel AI Gateway (altrimenti le demo rispondono 403)
- [ ] `npm run dev` avviato, tab aperte su `/1-jev/demo1` e `/1-jev/demo3`
- [ ] Slide speaker (01b): nomi, ruoli, competenze e foto al posto dei segnaposto
- [ ] Immagini: tab aperta su `/3-jev-images/demo1`, ricontrollare foto del cane
