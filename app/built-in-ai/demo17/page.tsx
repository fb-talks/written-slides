import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// A more realistic demo: a rich-text editor with the Language Detector, Translator, Rewriter, Proofreader and Writer.
// A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "The language, detected when typing stops (debounce)",
    code: `const detector = await LanguageDetector.create();
let timer;
editor.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    const [top] = await detector.detect(editor.innerText);
    badge.textContent = \`\${top.detectedLanguage} · \${Math.round(top.confidence * 100)}%\`;
  }, 700);
});`,
  },
  {
    title: "Translate: the detected language becomes the source",
    code: `const translator = await Translator.create({ sourceLanguage: detected, targetLanguage: 'it' });
for (const block of editor.querySelectorAll('p, h2, li')) {
  block.textContent = await translator.translate(block.textContent); // headings and lists keep their shape
}`,
  },
  {
    title: "Rewrite the selection, with the options of the popup",
    code: `const rewriter = await Rewriter.create({ tone: 'more-formal', length: 'shorter' });
const range = getSelection().getRangeAt(0);
const text = await rewriter.rewrite(range.toString(), { context: 'for a newsletter' });
range.deleteContents();
range.insertNode(document.createTextNode(text));`,
  },
  {
    title: "Proofread: the errors underlined by the CSS Custom Highlight API",
    code: `const { corrections } = await proofreader.proofread(block.textContent);
const ranges = corrections.map((c) => rangeAt(block, c.startIndex, c.endIndex));
CSS.highlights.set('proofread-error', new Highlight(...ranges));
// ::highlight(proofread-error) { text-decoration: underline wavy red; }`,
  },
  {
    title: "Writer: the answers of the popup become task and context",
    code: `const writer = await Writer.create({ tone, length, format: 'plain-text' });
for await (const chunk of writer.writeStreaming(task, { context })) {
  draft.append(chunk); // written into the editor as it comes
}`,
  },
];
