"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  getLanguageDetector,
  getProofreader,
  getRewriter,
  getTranslator,
  getWriter,
  languageName,
  readStream,
  type Correction,
  type LanguageDetector,
  type RewriterOptions,
  type WriterOptions,
} from "../_lib/ai";
import { DemoHeader, DownloadCard, errorText, field, page, useDownload } from "../_lib/ui";

// The text the editor starts with: in English, the language Writer, Rewriter and Proofreader know best;
// it has a few mistakes for the Proofreader, and Translate turns it into Italian
const initialHtml = `<h2>Welcome to our course</h2><p>In this course we learn how to use the <b>artificial intelligence APIs</b> built into Chrome. Everything runs <i>directly in the browser</i>, without sending any data to a server.</p><ul><li>Translation and language detection</li><li>Writing and rewriting texts</li><li>Fixing mistakes</li></ul><p>Their is no need for an API key, and the models works even offline.</p>`;

// Writer, Rewriter and Proofreader work in a few languages: the detected one if it is there, English otherwise
const writingLanguages = ["en", "es", "ja"];
const writingLanguage = (lang?: string) => (lang && writingLanguages.includes(lang) ? lang : "en");

// The blocks of the editor that hold text: AI tasks work block by block, so headings and lists keep their shape
const blockSelector = "p, h1, h2, h3, li, blockquote";
function textBlocks(editor: HTMLElement) {
  const blocks = [...editor.querySelectorAll<HTMLElement>(blockSelector)].filter((b) => !b.querySelector(blockSelector) && b.textContent?.trim());
  return blocks.length ? blocks : editor.textContent?.trim() ? [editor] : [];
}

// Plain text → paragraphs (built as nodes, never as HTML: the text comes from a model)
function paragraphs(text: string) {
  const fragment = document.createDocumentFragment();
  for (const line of text.split(/\n+/)) {
    if (!line.trim()) continue;
    const p = document.createElement("p");
    p.textContent = line.replace(/^[*-]\s+/, "");
    fragment.append(p);
  }
  return fragment;
}

// A range over the characters start…end of an element's text, across its text nodes (bold, italic…)
function rangeAt(el: HTMLElement, start: number, end: number) {
  const range = document.createRange();
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let at = 0;
  let startSet = false;
  for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
    const len = node.data.length;
    if (!startSet && start <= at + len) {
      range.setStart(node, start - at);
      startSet = true;
    }
    if (startSet && end <= at + len) {
      range.setEnd(node, end - at);
      return range;
    }
    at += len;
  }
  return null;
}

type Found = { block: HTMLElement; text: string; c: Correction };

export default function Demo({ code }: { code: React.ReactNode }) {
  const editor = useRef<HTMLDivElement>(null);
  const detector = useRef<LanguageDetector | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const savedRange = useRef<Range | null>(null);
  const writerDialog = useRef<HTMLDialogElement>(null);
  const rewriterDialog = useRef<HTMLDialogElement>(null);

  const [apis, setApis] = useState<Record<string, boolean>>({});
  const [lang, setLang] = useState<{ code: string; confidence: number } | null>(null);
  const [detecting, setDetecting] = useState(false);
  const [words, setWords] = useState(0);
  const [formats, setFormats] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(""); // what the AI is doing, "" when idle
  // every create() of the editor goes through download: the progress of a model download, in the card under the editor
  const download = useDownload();
  const progress = download.creating && download.progress !== undefined && download.progress < 1 ? download.progress : undefined;
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [found, setFound] = useState<Found[] | null>(null);

  // which APIs this browser has (after hydration: the server has none)
  useEffect(() => {
    const present = {
      LanguageDetector: Boolean(getLanguageDetector()),
      Translator: Boolean(getTranslator()),
      Writer: Boolean(getWriter()),
      Rewriter: Boolean(getRewriter()),
      Proofreader: Boolean(getProofreader()),
    };
    queueMicrotask(() => setApis(present));
  }, []);

  // ---------- 1 · Language Detector, with a debounce ----------

  // Every change of the text: count the words now, detect the language when typing stops
  function changed(delay = 700) {
    const text = editor.current?.innerText.trim() ?? "";
    setWords(text ? text.split(/\s+/).length : 0);
    clearHighlights();
    setFound(null);
    clearTimeout(timer.current);
    if (!text) return setLang(null);
    timer.current = setTimeout(() => detect(text), delay);
  }

  async function detect(text: string) {
    const D = getLanguageDetector();
    if (!D) return;
    setDetecting(true);
    try {
      // no availability() check here: on a keystroke there is no user gesture, so a model to download fails fast
      detector.current ??= await download.create("LanguageDetector", (monitor) => D.create({ monitor }));
      const [top] = await detector.current.detect(text);
      setLang(top && top.detectedLanguage !== "und" ? { code: top.detectedLanguage, confidence: top.confidence } : null);
    } catch {
      // a model to download wants a user gesture: the next keystroke will try again
    } finally {
      setDetecting(false);
    }
  }

  // the editor starts with the sample text, detected at once
  useEffect(() => {
    if (!editor.current) return;
    editor.current.innerHTML = initialHtml;
    queueMicrotask(() => changed(0));
    // the bold/italic buttons follow the selection
    const onSelection = () => {
      if (!editor.current?.contains(document.getSelection()?.anchorNode ?? null)) return;
      setFormats({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
        insertUnorderedList: document.queryCommandState("insertUnorderedList"),
      });
    };
    document.addEventListener("selectionchange", onSelection);
    return () => document.removeEventListener("selectionchange", onSelection);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- the formatting toolbar ----------

  function format(command: string, value?: string) {
    editor.current?.focus();
    // execCommand is deprecated, but still the only built-in way to format a contenteditable (and it keeps undo)
    document.execCommand(command, false, value);
    changed();
  }

  // ---------- 2 · Translate into Italian, block by block ----------

  async function translate() {
    const T = getTranslator();
    if (!T || !editor.current || !lang) return;
    await run("Translating", async () => {
      const pair = { sourceLanguage: lang.code, targetLanguage: "it" };
      const translator = await download.create("Translator", (monitor) => T.create({ ...pair, monitor }), () => T.availability(pair));
      for (const block of textBlocks(editor.current!)) {
        const source = block.textContent ?? "";
        block.textContent = "";
        await readStream(translator.translateStreaming(source), (t) => (block.textContent = t));
      }
      translator.destroy?.();
      setStatus(`Translated from ${languageName(lang.code)} into Italian`);
    });
    changed(0);
  }

  // ---------- 3 · Rewriter: the selection, or the whole text ----------

  const [rewrite, setRewrite] = useState<{ scope: "selection" | "all"; source: string }>({ scope: "all", source: "" });
  const [rewriteOptions, setRewriteOptions] = useState<Required<Pick<RewriterOptions, "tone" | "length">>>({ tone: "more-formal", length: "as-is" });
  const [instructions, setInstructions] = useState("");
  const [preview, setPreview] = useState("");

  function openRewriter() {
    const selection = document.getSelection();
    const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
    const inEditor = range && !range.collapsed && editor.current?.contains(range.commonAncestorContainer);
    savedRange.current = inEditor ? range.cloneRange() : null;
    setRewrite(inEditor ? { scope: "selection", source: range.toString() } : { scope: "all", source: editor.current?.innerText.trim() ?? "" });
    setPreview("");
    setError("");
    rewriterDialog.current?.showModal();
  }

  async function generateRewrite() {
    const R = getRewriter();
    if (!R) return setError("The Rewriter API is not in this browser: chrome://flags/#rewriter-api.");
    const language = writingLanguage(lang?.code);
    await run("Rewriting", async () => {
      const options: RewriterOptions = {
        ...rewriteOptions,
        format: "plain-text",
        expectedInputLanguages: [language],
        expectedContextLanguages: ["en"],
        outputLanguage: language,
        sharedContext: "A text written in a rich text editor.",
      };
      const rewriter = await download.create("Rewriter", (monitor) => R.create({ ...options, monitor }), () => R.availability(options));
      setPreview("");
      await readStream(rewriter.rewriteStreaming(rewrite.source, { context: instructions || undefined }), setPreview);
      rewriter.destroy();
    });
  }

  function applyRewrite() {
    if (!editor.current || !preview) return;
    if (rewrite.scope === "selection" && savedRange.current) {
      const range = savedRange.current;
      range.deleteContents();
      range.insertNode(document.createTextNode(preview));
    } else {
      editor.current.replaceChildren(paragraphs(preview));
    }
    rewriterDialog.current?.close();
    setStatus(rewrite.scope === "selection" ? "Selection rewritten" : "Text rewritten");
    changed(0);
  }

  // ---------- 4 · Proofreader: errors underlined in the editor (CSS Custom Highlight API) ----------

  function clearHighlights() {
    if (typeof CSS !== "undefined" && "highlights" in CSS) CSS.highlights.delete("proofread-error");
  }

  async function proofread() {
    const P = getProofreader();
    if (!P || !editor.current) return;
    await run("Proofreading", async () => {
      const options = { expectedInputLanguages: [writingLanguage(lang?.code)] };
      const proofreader = await download.create("Proofreader", (monitor) => P.create({ ...options, monitor }), () => P.availability(options));
      const all: Found[] = [];
      for (const block of textBlocks(editor.current!)) {
        const text = block.textContent ?? "";
        const { corrections } = await proofreader.proofread(text);
        for (const c of corrections) all.push({ block, text, c });
      }
      proofreader.destroy?.();
      showHighlights(all);
      setFound(all);
      setStatus(all.length ? `${all.length} correction${all.length > 1 ? "s" : ""} found` : "No errors found");
    });
  }

  function showHighlights(list: Found[]) {
    if (!("highlights" in CSS)) return;
    const ranges = list.map((f) => rangeAt(f.block, f.c.startIndex, f.c.endIndex)).filter((r): r is Range => Boolean(r));
    CSS.highlights.set("proofread-error", new Highlight(...ranges));
  }

  // replaces the errors from the last one back, so the offsets of the others stay right
  function applyCorrections(list: Found[]) {
    const ranges = list
      .map((f) => ({ f, range: rangeAt(f.block, f.c.startIndex, f.c.endIndex) }))
      .reverse();
    for (const { f, range } of ranges) {
      if (!range) continue;
      range.deleteContents();
      range.insertNode(document.createTextNode(f.c.correction ?? ""));
    }
    const rest = found?.filter((f) => !list.includes(f)) ?? [];
    // offsets inside a corrected block have moved: proofread again for the others
    const touched = new Set(list.map((f) => f.block));
    const still = rest.filter((f) => !touched.has(f.block));
    editor.current?.normalize();
    setFound(still.length ? still : null);
    clearHighlights();
    if (still.length) showHighlights(still);
    setStatus(`${list.length} correction${list.length > 1 ? "s" : ""} applied`);
    const text = editor.current?.innerText.trim() ?? "";
    setWords(text ? text.split(/\s+/).length : 0);
  }

  // ---------- 5 · Writer: a draft from a few answers ----------

  const [brief, setBrief] = useState({
    task: "A short welcome post for the students of a course on Built-in AI in Chrome.",
    context: "The course starts on Monday, it has 12 lessons, every demo runs in the browser.",
    tone: "neutral" as NonNullable<WriterOptions["tone"]>,
    length: "short" as NonNullable<WriterOptions["length"]>,
    insert: "replace" as "replace" | "end",
  });

  async function write() {
    const W = getWriter();
    if (!W || !editor.current) return setError("The Writer API is not in this browser: chrome://flags/#writer-api.");
    writerDialog.current?.close();
    await run("Writing", async () => {
      const options: WriterOptions = {
        tone: brief.tone,
        length: brief.length,
        format: "plain-text",
        expectedInputLanguages: ["en"],
        expectedContextLanguages: ["en"],
        outputLanguage: "en",
      };
      const writer = await download.create("Writer", (monitor) => W.create({ ...options, monitor }), () => W.availability(options));
      // the draft goes into its own block, filled as it is written
      const target = document.createElement("div");
      if (brief.insert === "replace") editor.current!.replaceChildren(target);
      else editor.current!.append(target);
      await readStream(writer.writeStreaming(brief.task, { context: brief.context }), (t) => target.replaceChildren(paragraphs(t)));
      target.replaceWith(...target.childNodes);
      writer.destroy();
      setStatus("Draft written by the Writer");
    });
    changed(0);
  }

  // runs one AI task: busy label, errors, the progress bar
  async function run(label: string, task: () => Promise<void>) {
    setBusy(label);
    setError("");
    setStatus("");
    try {
      await task();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy("");
    }
  }

  const canTranslate = apis.Translator && lang && lang.code !== "it";

  return (
    <main className={page}>
      <DemoHeader
        title="Demo 17 · An editor with built-in AI"
        text="A small rich-text editor with five APIs inside: the language is detected while you type, then translate, rewrite, proofread or draft a text with the Writer. All on the device."
      />

      {code}

      <ApiPills apis={apis} />

      {/* the errors of the Proofreader, drawn by the browser over the text (no extra elements in the editor) */}
      <style>{`::highlight(proofread-error) { text-decoration: underline wavy #ef4444; text-decoration-thickness: 2px; text-underline-offset: 4px; background: rgb(239 68 68 / 0.12); }`}</style>

      <section className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl shadow-indigo-500/5 ring-1 ring-black/5 dark:border-zinc-800 dark:bg-zinc-900/70 dark:ring-white/5">
        {/* toolbar 1: formatting */}
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 bg-zinc-50/80 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/40">
          <Toolbar label="Text formatting">
            <div role="group" aria-label="Style" className="flex gap-1">
              <ToolButton label="Bold" pressed={formats.bold} onClick={() => format("bold")}><b>B</b></ToolButton>
              <ToolButton label="Italic" pressed={formats.italic} onClick={() => format("italic")}><i className="font-serif">I</i></ToolButton>
              <ToolButton label="Underline" pressed={formats.underline} onClick={() => format("underline")}><u>U</u></ToolButton>
            </div>
            <Separator />
            <div role="group" aria-label="Blocks" className="flex gap-1">
              <ToolButton label="Heading" onClick={() => format("formatBlock", "h2")}><span className="text-xs font-bold">H2</span></ToolButton>
              <ToolButton label="Paragraph" onClick={() => format("formatBlock", "p")}><span className="text-sm">¶</span></ToolButton>
              <ToolButton label="Bulleted list" pressed={formats.insertUnorderedList} onClick={() => format("insertUnorderedList")}><ListIcon /></ToolButton>
              <ToolButton label="Quote" onClick={() => format("formatBlock", "blockquote")}><span className="font-serif text-lg leading-none">“</span></ToolButton>
            </div>
            <Separator />
            <div role="group" aria-label="History" className="flex gap-1">
              <ToolButton label="Undo" onClick={() => format("undo")}>↶</ToolButton>
              <ToolButton label="Redo" onClick={() => format("redo")}>↷</ToolButton>
            </div>
          </Toolbar>

          <span className="flex-1" />

          {/* 5 · the Writer */}
          <button
            type="button"
            onClick={() => writerDialog.current?.showModal()}
            disabled={Boolean(busy)}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-1.5 text-sm font-semibold text-white shadow-md shadow-violet-600/30 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 disabled:opacity-50"
          >
            <Sparkles /> Writer
          </button>
        </div>

        {/* toolbar 2: the AI tools */}
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 bg-gradient-to-r from-indigo-50/70 via-violet-50/50 to-transparent px-3 py-2 dark:border-zinc-800 dark:from-indigo-950/40 dark:via-violet-950/20">
          <Toolbar label="AI tools">
            <AiButton onClick={translate} disabled={!canTranslate || Boolean(busy)} title={lang?.code === "it" ? "The text is already in Italian" : "Translate into Italian"}>
              <GlobeIcon /> Translate to Italian
            </AiButton>
            <AiButton onClick={openRewriter} disabled={!apis.Rewriter || Boolean(busy)} title="Rewrite the selection, or the whole text">
              <WandIcon /> Rewrite…
            </AiButton>
            <AiButton onClick={proofread} disabled={!apis.Proofreader || Boolean(busy)} title="Find grammar and spelling errors">
              <CheckIcon /> Proofread
            </AiButton>
          </Toolbar>
          <span className="flex-1" />
          <LanguageBadge lang={lang} detecting={detecting} supported={apis.LanguageDetector} />
        </div>

        {/* the editor */}
        <div className="relative">
          <div
            ref={editor}
            contentEditable={!busy}
            suppressContentEditableWarning
            role="textbox"
            aria-multiline="true"
            aria-label="Text editor"
            spellCheck={false}
            onInput={() => changed()}
            className="min-h-80 px-8 py-6 text-[17px] leading-relaxed outline-none [&_blockquote]:my-3 [&_blockquote]:border-l-4 [&_blockquote]:border-violet-400 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-zinc-600 dark:[&_blockquote]:text-zinc-400 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_li]:my-1 [&_p]:my-3 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6"
          />
          {busy && (
            <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 overflow-hidden bg-violet-100 dark:bg-violet-950">
              <div className="h-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-indigo-500 transition-[width]" style={{ width: progress !== undefined ? `${progress * 100}%` : "100%" }} />
            </div>
          )}
        </div>

        {/* the Proofreader's corrections */}
        {found && found.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-zinc-200 bg-red-50/40 px-6 py-4 dark:border-zinc-800 dark:bg-red-950/20">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold">Suggestions</span>
              <span className="flex-1" />
              <button type="button" onClick={() => applyCorrections(found)} className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-500">
                Accept all
              </button>
              <button type="button" onClick={() => { setFound(null); clearHighlights(); }} className="rounded-full px-3 py-1 text-xs font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">
                Dismiss
              </button>
            </div>
            <ul className="flex flex-wrap gap-2">
              {found.map((f, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => applyCorrections([f])}
                    title={f.c.explanation ?? "Accept this correction"}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm shadow-xs transition hover:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"
                  >
                    <s className="text-red-600 dark:text-red-400">{f.text.slice(f.c.startIndex, f.c.endIndex) || "∅"}</s>
                    <span className="text-zinc-400">→</span>
                    <span className="font-medium text-emerald-700 dark:text-emerald-400">{f.c.correction || "∅"}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* status bar */}
        <div className="flex flex-wrap items-center gap-4 border-t border-zinc-200 bg-zinc-50/80 px-4 py-2 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/40">
          <span>{words} words</span>
          <span role="status" className="flex-1">
            {busy ? (progress !== undefined ? `Downloading the model ${Math.round(progress * 100)}%…` : `${busy}…`) : status}
          </span>
          {error && <span className="text-red-600">{error}</span>}
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> on-device</span>
        </div>
      </section>

      <DownloadCard download={download} />

      <p className="text-sm text-zinc-500">
        Tip: select a sentence before <b>Rewrite…</b> to rewrite only that part. Try typing a few words in another language and watch the badge.
      </p>

      {/* the Writer's questions */}
      <Dialog ref={writerDialog} title="Write with AI" icon={<Sparkles />}>
        <form
          method="dialog"
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            write();
          }}
        >
          <Field label="What should I write?">
            <textarea autoFocus required rows={2} value={brief.task} onChange={(e) => setBrief({ ...brief, task: e.target.value })} className={field} />
          </Field>
          <Field label="Key facts to include (context)">
            <textarea rows={2} value={brief.context} onChange={(e) => setBrief({ ...brief, context: e.target.value })} className={field} />
          </Field>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Tone">
              <select value={brief.tone} onChange={(e) => setBrief({ ...brief, tone: e.target.value as typeof brief.tone })} className={field}>
                <option value="formal">Formal</option>
                <option value="neutral">Neutral</option>
                <option value="casual">Casual</option>
              </select>
            </Field>
            <Field label="Length">
              <select value={brief.length} onChange={(e) => setBrief({ ...brief, length: e.target.value as typeof brief.length })} className={field}>
                <option value="short">Short</option>
                <option value="medium">Medium</option>
                <option value="long">Long</option>
              </select>
            </Field>
            <Field label="Insert">
              <select value={brief.insert} onChange={(e) => setBrief({ ...brief, insert: e.target.value as typeof brief.insert })} className={field}>
                <option value="replace">Replace text</option>
                <option value="end">At the end</option>
              </select>
            </Field>
          </div>
          <DialogActions onCancel={() => writerDialog.current?.close()}>
            <button className={primary} disabled={!apis.Writer}>
              <Sparkles /> Generate
            </button>
          </DialogActions>
          {!apis.Writer && <p className="text-xs text-amber-600">Writer is not in this browser: enable chrome://flags/#writer-api.</p>}
        </form>
      </Dialog>

      {/* the Rewriter's questions, and a preview before replacing */}
      <Dialog ref={rewriterDialog} title={rewrite.scope === "selection" ? "Rewrite the selection" : "Rewrite the whole text"} icon={<WandIcon />}>
        <form
          method="dialog"
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            generateRewrite();
          }}
        >
          <blockquote className="max-h-28 overflow-y-auto rounded-lg border-l-4 border-violet-400 bg-zinc-50 px-3 py-2 text-sm text-zinc-600 dark:bg-zinc-950 dark:text-zinc-400">
            {rewrite.source}
          </blockquote>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Tone">
              <Segmented
                value={rewriteOptions.tone}
                options={[["more-formal", "Formal"], ["as-is", "As is"], ["more-casual", "Casual"]]}
                onChange={(tone) => setRewriteOptions({ ...rewriteOptions, tone })}
              />
            </Field>
            <Field label="Length">
              <Segmented
                value={rewriteOptions.length}
                options={[["shorter", "Shorter"], ["as-is", "As is"], ["longer", "Longer"]]}
                onChange={(length) => setRewriteOptions({ ...rewriteOptions, length })}
              />
            </Field>
          </div>
          <Field label="Anything else? (context, optional)">
            <input autoFocus value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="e.g. for a newsletter to our customers" className={field} />
          </Field>
          {(preview || busy) && (
            <div className="rounded-lg border border-emerald-300 bg-emerald-50/60 px-3 py-2 text-sm whitespace-pre-wrap dark:border-emerald-800 dark:bg-emerald-950/30">
              {preview || <span className="text-zinc-500">{progress !== undefined ? `Downloading the model ${Math.round(progress * 100)}%…` : `${busy}…`}</span>}
            </div>
          )}
          {error && <p className="text-xs text-red-600">{error}</p>}
          <DialogActions onCancel={() => rewriterDialog.current?.close()}>
            <button className={secondary} disabled={Boolean(busy) || !rewrite.source}>{preview ? "Try again" : "Preview"}</button>
            <button type="button" className={primary} disabled={!preview || Boolean(busy)} onClick={applyRewrite}>
              Replace
            </button>
          </DialogActions>
        </form>
      </Dialog>
    </main>
  );
}

// ---------- small pieces ----------

const primary =
  "inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-violet-600/25 transition hover:brightness-110 disabled:opacity-50";
const secondary =
  "inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold transition hover:border-violet-500 hover:text-violet-700 disabled:opacity-50 dark:border-zinc-700 dark:hover:text-violet-300";

// A toolbar is one tab stop: the arrow keys move between its buttons (roving tabindex)
function Toolbar({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const buttons = () => [...(ref.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
  useEffect(() => {
    buttons().forEach((b, i) => (b.tabIndex = i === 0 ? 0 : -1));
  }, []);
  return (
    <div
      ref={ref}
      role="toolbar"
      aria-label={label}
      className="flex flex-wrap items-center gap-1"
      onKeyDown={(e) => {
        const all = buttons();
        const i = all.indexOf(document.activeElement as HTMLButtonElement);
        const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: all.length - 1 }[e.key];
        if (next === undefined || i < 0) return;
        e.preventDefault();
        const target = all[(next + all.length) % all.length];
        all.forEach((b) => (b.tabIndex = b === target ? 0 : -1));
        target.focus();
      }}
    >
      {children}
    </div>
  );
}

function ToolButton({ label, pressed, onClick, children }: { label: string; pressed?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed === undefined ? undefined : pressed}
      // keep the selection in the editor when the button is clicked
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className="flex min-h-8 min-w-8 items-center justify-center rounded-md text-zinc-700 transition hover:bg-zinc-200/70 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-indigo-500 aria-pressed:bg-indigo-600 aria-pressed:text-white dark:text-zinc-300 dark:hover:bg-zinc-800"
    >
      {children}
    </button>
  );
}

function AiButton({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      // the Rewriter reads the selection: a click on the button must not clear it
      onMouseDown={(e) => e.preventDefault()}
      {...props}
      className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white px-3 py-1 text-sm font-medium text-violet-800 shadow-xs transition hover:border-violet-400 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-violet-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-violet-900 dark:bg-zinc-900 dark:text-violet-200 dark:hover:bg-violet-950"
    >
      {children}
    </button>
  );
}

const Separator = () => <span role="separator" aria-orientation="vertical" className="mx-1 h-5 border-l border-zinc-300 dark:border-zinc-700" />;

function LanguageBadge({ lang, detecting, supported }: { lang: { code: string; confidence: number } | null; detecting: boolean; supported?: boolean }) {
  if (supported === false) return <span className="text-xs text-zinc-400">No Language Detector</span>;
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs shadow-xs dark:border-zinc-700 dark:bg-zinc-900" aria-live="polite">
      <span className={`h-2 w-2 rounded-full ${detecting ? "animate-pulse bg-amber-400" : lang ? "bg-emerald-500" : "bg-zinc-300"}`} />
      {lang ? (
        <>
          <span className="font-semibold">{languageName(lang.code)}</span>
          <span className="font-mono text-zinc-500">{Math.round(lang.confidence * 100)}%</span>
        </>
      ) : (
        <span className="text-zinc-500">{detecting ? "Detecting…" : "Language"}</span>
      )}
    </span>
  );
}

function ApiPills({ apis }: { apis: Record<string, boolean> }) {
  const flags: Record<string, string> = { Writer: "writer-api", Rewriter: "rewriter-api", Proofreader: "proofreader-api" };
  return (
    <ul className="flex flex-wrap gap-2 text-xs">
      {["LanguageDetector", "Translator", "Rewriter", "Proofreader", "Writer"].map((name) => (
        <li
          key={name}
          title={apis[name] === false && flags[name] ? `chrome://flags/#${flags[name]}` : undefined}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono ${
            apis[name] ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : "border-zinc-200 text-zinc-400 dark:border-zinc-800"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${apis[name] ? "bg-emerald-500" : "bg-zinc-300"}`} />
          {name}
          {apis[name] === false && flags[name] && <span className="text-amber-600">· flag</span>}
        </li>
      ))}
    </ul>
  );
}

// A native modal <dialog>: focus, Esc and the inert page come from the browser
function Dialog({ ref, title, icon, children }: { ref: React.Ref<HTMLDialogElement>; title: string; icon: React.ReactNode; children: React.ReactNode }) {
  const id = useId();
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      {...({ closedby: "any" } as object)}
      className="m-auto w-[min(36rem,calc(100vw-2rem))] overscroll-contain rounded-2xl border border-zinc-200 bg-white p-0 text-zinc-900 shadow-2xl backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-zinc-950/40 backdrop:backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
    >
      <div className="flex flex-col gap-5 p-6">
        <h1 id={id} className="flex items-center gap-2 text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white">{icon}</span>
          {title}
        </h1>
        {children}
      </div>
    </dialog>
  );
}

function DialogActions({ onCancel, children }: { onCancel: () => void; children: React.ReactNode }) {
  return (
    <div className="flex justify-end gap-2 pt-1">
      <button type="button" onClick={onCancel} className="rounded-lg px-4 py-2 text-sm font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">
        Cancel
      </button>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-zinc-600 dark:text-zinc-400">{label}</span>
      {children}
    </label>
  );
}

function Segmented<T extends string>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <span className="flex rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-800">
      {options.map(([v, label]) => (
        <button
          key={v}
          type="button"
          aria-pressed={v === value}
          onClick={() => onChange(v)}
          className="flex-1 rounded-md px-2 py-1 text-xs font-medium text-zinc-600 transition aria-pressed:bg-white aria-pressed:text-violet-700 aria-pressed:shadow-sm dark:text-zinc-400 dark:aria-pressed:bg-violet-600 dark:aria-pressed:text-white"
        >
          {label}
        </button>
      ))}
    </span>
  );
}

// ---------- icons (decorative: the buttons have their own names) ----------

const svg = { "aria-hidden": true, width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Sparkles() {
  return (
    <svg {...svg} fill="currentColor" stroke="none">
      <path d="M10 2.5l1.7 4.8 4.8 1.7-4.8 1.7L10 15.5l-1.7-4.8L3.5 9l4.8-1.7z" />
      <path d="M18 13l.9 2.4 2.4.9-2.4.9L18 19.6l-.9-2.4-2.4-.9 2.4-.9z" />
      <path d="M18.5 2l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z" />
    </svg>
  );
}
const GlobeIcon = () => (
  <svg {...svg}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>
);
const WandIcon = () => (
  <svg {...svg}>
    <path d="M15 4V2M15 10V8M11 6H9M21 6h-2M18 3l-1 1M18 9l-1-1M3 21l12-12" />
  </svg>
);
const CheckIcon = () => (
  <svg {...svg}>
    <path d="M4 12l5 5L20 6" />
  </svg>
);
const ListIcon = () => (
  <svg {...svg}>
    <path d="M9 6h11M9 12h11M9 18h11" />
    <circle cx="4.5" cy="6" r="1" fill="currentColor" />
    <circle cx="4.5" cy="12" r="1" fill="currentColor" />
    <circle cx="4.5" cy="18" r="1" fill="currentColor" />
  </svg>
);
