import { CodePanel, type Snippet } from "@/app/_components/code";
import Demo from "./demo";

// A more realistic demo: a property listing with a support chat (Prompt API). A server component: Shiki highlights the code, the demo is in demo.tsx.
export default function Page() {
  return <Demo code={<CodePanel snippets={snippets} />} />;
}

const snippets: Snippet[] = [
  {
    title: "The facts the page doesn't show go in the system prompt",
    code: `const session = await LanguageModel.create({
  initialPrompts: [{
    role: 'system',
    content: \`You are the assistant of Navigli Homes on the page of a property for sale.
Answer ONLY with the facts below; if you don't know, suggest calling the agency.
PROPERTY: \${listingText}
AGENCY: opening hours, contacts, fees, parking, transport…\`,
  }],
  expectedInputs: [{ type: 'text', languages: ['en'] }],
  expectedOutputs: [{ type: 'text', languages: ['en'] }],
});`,
  },
  {
    title: "Every question, streamed: the session remembers the chat",
    code: `for await (const chunk of session.promptStreaming(question)) {
  bubble.append(chunk);
}`,
  },
];
