"use client";

import { useEffect, useRef, useState } from "react";
import { getLanguageModel, readStream, textIO, type LanguageModelSession } from "../_lib/ai";
import { DemoHeader, DownloadCard, errorText, page, useDownload } from "../_lib/ui";

// ---------- the data (made up for the demo) ----------

// What the page shows
const listing = {
  title: "Bright two-bedroom apartment with terrace",
  area: "Navigli, Milan",
  price: 585000,
  ref: "NV-2417",
  features: [
    ["Area", "98 m²"],
    ["Rooms", "4"],
    ["Bedrooms", "2"],
    ["Bathrooms", "2"],
    ["Floor", "5th of 6 · lift"],
    ["Energy class", "B"],
  ],
  description: `On the fifth floor of a 1930s building, renovated in 2023, a bright apartment with a 22 m² terrace facing the Naviglio Grande canal. An open-plan living room with a kitchen island, two double bedrooms, two bathrooms (one en suite) and a storage room. Oak floors, triple-glazed windows, air conditioning in every room.`,
  highlights: ["Terrace on the canal", "Renovated 2023", "Air conditioning", "Lift", "Cellar"],
};

// What the page does NOT show: the assistant knows it, from its system prompt
const agency = `AGENCY: Navigli Homes Real Estate.
Office: Via Vigevano 12, 20144 Milan, 3 minutes on foot from the apartment.
Opening hours: Monday to Friday 9:00-19:00, Saturday 10:00-13:00, closed on Sunday and on public holidays.
Phone: +39 02 0000 1234. WhatsApp: +39 333 000 1234. Email: hello@navigli-homes.example.
Agent in charge of this listing: Giulia Romano (speaks Italian, English and Spanish).
Viewings: by appointment only, Monday to Saturday; video-call tours on request. Book by phone, email or WhatsApp.
Agency fee: 3% of the sale price plus VAT, paid by the buyer when the deed is signed.
Mortgage: the agency works with a partner broker; a free consultation can be booked at the office.

EXTRA FACTS ABOUT THE APARTMENT (not on the page):
Condominium fees: about 210 euros per month, heating included (central heating with individual meters).
Parking: no garage in the building; a private garage on Via Valenza rents spaces for about 150 euros per month.
Public transport: metro M2 Porta Genova, 6 minutes on foot; tram 2 and 9 nearby.
Available: the apartment is empty and the deed can be signed from March 2027.
Pets: allowed by the building rules.
Noise: the bedrooms face the inner courtyard and are quiet; the living room faces the canal, lively on weekend evenings.
Nearby: a supermarket 200 m away, a primary school 500 m away, the Darsena 400 m away.
Price: the owner may consider reasonable offers; the agent handles every negotiation.`;

const systemPrompt = `You are "Nina", the virtual assistant of Navigli Homes Real Estate on the web page of one property for sale.
Answer the visitor's questions about the property and the agency using ONLY the facts below.
If the answer is not in the facts, say you don't know and suggest contacting the agency (give the phone or email).
Be warm and brief: at most three short sentences. Plain text, no markdown, no lists.
Never invent prices, dates, discounts or facts.

PROPERTY (shown on the page): ${listing.title}, ${listing.area}. Price: ${listing.price} euros. Reference: ${listing.ref}.
${listing.features.map(([k, v]) => `${k}: ${v}`).join(". ")}.
${listing.description}

${agency}`;

const suggestions = ["When is the agency open?", "How much are the condo fees?", "Is there parking nearby?", "How do I book a viewing?", "Are pets allowed?", "How far is the metro?"];

type Message = { role: "user" | "assistant"; text: string };
const welcome: Message = { role: "assistant", text: "Hi, I'm Nina from Navigli Homes 👋 Ask me anything about this apartment, a viewing or the agency." };

const euro = (n: number) => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

// A property listing with a support chat: one Prompt API session, its system prompt holds the facts of the agency
export default function Demo({ code }: { code: React.ReactNode }) {
  const [supported, setSupported] = useState<boolean>();
  useEffect(() => {
    const ok = Boolean(getLanguageModel());
    queueMicrotask(() => setSupported(ok));
  }, []);

  const [open, setOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  // the download of the model on the first question: in the chat header and in a card above the listing
  const download = useDownload();
  const progress = download.creating && download.progress !== undefined && download.progress < 1 ? download.progress : undefined;
  const [error, setError] = useState("");
  const session = useRef<LanguageModelSession | null>(null);
  const list = useRef<HTMLOListElement>(null);

  // the last message always in view
  useEffect(() => {
    list.current?.lastElementChild?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [messages]);

  async function send(question: string) {
    const LM = getLanguageModel();
    if (!LM) return setError("The Prompt API is not in this browser.");
    if (!question.trim() || busy) return;
    setBusy(true);
    setError("");
    setInput("");
    setMessages((m) => [...m, { role: "user", text: question }, { role: "assistant", text: "" }]);
    try {
      // created on the first question (a click or Enter: the user activation a download needs)
      session.current ??= await download.create(
        "LanguageModel",
        (monitor) => LM.create({ ...textIO, initialPrompts: [{ role: "system", content: systemPrompt }], monitor }),
        () => LM.availability(textIO),
      );
      await readStream(session.current.promptStreaming(question), (text) => setMessages((m) => [...m.slice(0, -1), { role: "assistant", text }]));
    } catch (e) {
      setError(errorText(e));
      setMessages((m) => m.slice(0, -1));
    } finally {
      setBusy(false);
    }
  }

  function restart() {
    session.current?.destroy();
    session.current = null;
    setMessages([welcome]);
    setError("");
  }

  const asked = new Set(messages.filter((m) => m.role === "user").map((m) => m.text));

  return (
    <main className={`${page} max-w-7xl`}>
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
        {/* ---------- the page: the demo header, then the listing ---------- */}
        <div className="flex min-w-0 flex-col gap-6">
          <DemoHeader
            title="Demo 18 · A support chat on a property listing"
            text="The page shows the apartment; the assistant also knows what the page doesn't say (opening hours, contacts, fees, transport), from its system prompt. One Prompt API session, on the device."
          />

          {code}

          {supported === false && (
            <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
              <code>LanguageModel</code> is not in this browser: the chat needs the Prompt API (Chrome 138+ on a desktop that meets the requirements).
            </p>
          )}

          <DownloadCard download={download} />

          <article className="flex flex-col gap-6">
            <Gallery />

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">For sale · {listing.area}</span>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{listing.title}</h2>
                <span className="text-sm text-zinc-500">Ref. {listing.ref}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-semibold tracking-tight">{euro(listing.price)}</span>
                <span className="text-sm text-zinc-500">{euro(Math.round(listing.price / 98))} / m²</span>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 sm:grid-cols-3 dark:border-zinc-800 dark:bg-zinc-800">
              {listing.features.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-0.5 bg-white px-4 py-3 dark:bg-zinc-900">
                  <dt className="text-xs text-zinc-500">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>

            <section className="flex flex-col gap-3">
              <h3 className="text-lg font-semibold">Description</h3>
              <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">{listing.description}</p>
              <ul className="flex flex-wrap gap-2">
                {listing.highlights.map((h) => (
                  <li key={h} className="rounded-full bg-teal-50 px-3 py-1 text-sm text-teal-800 dark:bg-teal-950 dark:text-teal-200">
                    ✓ {h}
                  </li>
                ))}
              </ul>
            </section>

            <aside className="rounded-2xl border border-dashed border-zinc-300 p-4 text-sm text-zinc-500 dark:border-zinc-700">
              Hours, contacts, fees, parking, transport and availability are <b>not on this page</b>: ask the assistant.
            </aside>
          </article>
        </div>

        {/* ---------- the chat: fixed in the right column on wide screens, it doesn't scroll with the page ----------
            right edge of the column = the margin of the centered <main> (max-w-7xl = 80rem) + its padding (5rem) */}
        <section
          aria-label="Chat with the agency"
          className={`flex flex-col lg:fixed lg:top-12 lg:right-[max(5rem,calc((100vw-80rem)/2+5rem))] lg:z-40 lg:w-96 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl shadow-teal-900/10 dark:border-zinc-800 dark:bg-zinc-900 ${open ? "h-[36rem] lg:h-[min(40rem,calc(100dvh-6rem))]" : ""}`}
        >
          <header className="flex items-center gap-3 bg-gradient-to-br from-teal-600 to-emerald-700 px-4 py-3 text-white">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-lg font-semibold ring-2 ring-white/40">
              N
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-emerald-700 bg-lime-300" />
            </span>
            <span className="flex flex-1 flex-col leading-tight">
              <span className="font-semibold">Nina · Navigli Homes</span>
              <span className="text-xs text-white/80">{busy ? (progress !== undefined ? `Downloading the model ${Math.round(progress * 100)}%` : "typing…") : "Virtual assistant · on-device AI"}</span>
            </span>
            <button type="button" onClick={restart} title="New conversation" aria-label="New conversation" className="rounded-full p-2 text-white/80 hover:bg-white/15 hover:text-white">
              ↺
            </button>
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Minimize the chat" : "Open the chat"} className="rounded-full p-2 text-white/80 hover:bg-white/15 hover:text-white">
              {open ? "–" : "+"}
            </button>
          </header>

          {open && (
            <>
              <ol ref={list} className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-zinc-50 px-4 py-4 dark:bg-zinc-950/50" aria-live="polite">
                {messages.map((m, i) => (
                  <li key={i} className={`flex max-w-[85%] flex-col ${m.role === "user" ? "self-end items-end" : "self-start"}`}>
                    <span
                      className={`whitespace-pre-wrap rounded-2xl px-4 py-2 text-sm leading-relaxed shadow-xs ${
                        m.role === "user" ? "rounded-br-md bg-teal-600 text-white" : "rounded-bl-md border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                      }`}
                    >
                      {m.text.trim() || <Typing />}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="flex flex-wrap gap-2 border-t border-zinc-200 px-3 py-2 dark:border-zinc-800">
                {suggestions
                  .filter((s) => !asked.has(s))
                  .slice(0, 3)
                  .map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      disabled={busy || supported === false}
                      className="shrink-0 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs text-teal-800 transition hover:border-teal-500 disabled:opacity-50 dark:border-teal-900 dark:bg-teal-950 dark:text-teal-200"
                    >
                      {s}
                    </button>
                  ))}
              </div>

              {error && <p className="px-4 pb-2 text-xs text-red-600">{error}</p>}

              <form
                className="flex items-end gap-2 border-t border-zinc-200 p-3 dark:border-zinc-800"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
              >
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    // Enter sends, Shift+Enter starts a new line; never while an IME is composing
                    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  rows={1}
                  placeholder="Write a message…"
                  aria-label="Message"
                  className="max-h-28 flex-1 resize-none rounded-2xl border border-zinc-300 bg-white px-4 py-2 text-sm outline-none [field-sizing:content] focus:border-teal-500 focus:ring-3 focus:ring-teal-500/20 dark:border-zinc-700 dark:bg-zinc-950"
                />
                <button
                  aria-label="Send"
                  disabled={busy || !input.trim() || supported === false}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white shadow-sm transition hover:bg-teal-500 disabled:opacity-40"
                >
                  <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </main>
  );
}

function Typing() {
  return (
    <span className="flex gap-1 py-1" aria-label="typing">
      {[0, 150, 300].map((d) => (
        <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" style={{ animationDelay: `${d}ms` }} />
      ))}
    </span>
  );
}

// The photos of the listing, drawn as illustrations (no image files)
function Gallery() {
  return (
    <div className="grid h-80 grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-3xl sm:h-96">
      <figure className="relative col-span-4 row-span-2 sm:col-span-3">
        <Facade />
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1 text-xs text-white backdrop-blur">Terrace on the Naviglio · 1 / 12</figcaption>
      </figure>
      <figure className="hidden sm:block">
        <Living />
      </figure>
      <figure className="relative hidden sm:block">
        <Bedroom />
        <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-sm font-semibold text-white">+9 photos</span>
      </figure>
    </div>
  );
}

const fill = "h-full w-full";

function Facade() {
  return (
    <svg className={fill} viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbcfa0" />
          <stop offset="0.55" stopColor="#f6a98b" />
          <stop offset="1" stopColor="#8fb8c9" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b9bb0" />
          <stop offset="1" stopColor="#2f6577" />
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#sky)" />
      <circle cx="470" cy="110" r="38" fill="#fff4d6" opacity="0.9" />
      {/* the buildings along the canal */}
      <rect x="20" y="120" width="150" height="200" fill="#d98e6a" />
      <rect x="170" y="70" width="190" height="250" fill="#e9b87f" />
      <rect x="360" y="140" width="120" height="180" fill="#c8735a" />
      <rect x="480" y="105" width="120" height="215" fill="#e2a36f" />
      {/* windows */}
      {[...Array(5)].map((_, r) =>
        [...Array(5)].map((_, c) => <rect key={`${r}-${c}`} x={185 + c * 35} y={90 + r * 44} width="18" height="28" rx="2" fill={r === 0 ? "#fef3c7" : "#7a4b3a"} opacity="0.85" />),
      )}
      {[...Array(4)].map((_, r) => [...Array(3)].map((_, c) => <rect key={`a${r}-${c}`} x={38 + c * 45} y={140 + r * 42} width="16" height="24" rx="2" fill="#6d3f31" opacity="0.7" />))}
      {[...Array(4)].map((_, r) => [...Array(3)].map((_, c) => <rect key={`b${r}-${c}`} x={495 + c * 35} y={125 + r * 45} width="15" height="24" rx="2" fill="#6d3f31" opacity="0.7" />))}
      {/* the terrace on the fifth floor, with plants */}
      <rect x="165" y="62" width="200" height="8" fill="#5b4636" />
      {[180, 215, 330].map((x) => (
        <g key={x}>
          <rect x={x} y="48" width="14" height="14" fill="#8a5a44" />
          <circle cx={x + 7} cy="42" r="12" fill="#4d7c4a" />
        </g>
      ))}
      {/* the canal */}
      <rect y="320" width="600" height="80" fill="url(#water)" />
      {[30, 140, 260, 390, 500].map((x, i) => (
        <rect key={x} x={x} y={335 + (i % 3) * 18} width="60" height="3" rx="1.5" fill="#fff" opacity="0.35" />
      ))}
      <rect y="314" width="600" height="8" fill="#9c8b7a" />
    </svg>
  );
}

function Living() {
  return (
    <svg className={fill} viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="200" height="200" fill="#f1ece4" />
      <rect y="140" width="200" height="60" fill="#c79a6b" />
      <rect x="110" y="30" width="70" height="90" fill="#bfe0ea" stroke="#fff" strokeWidth="5" />
      <rect x="20" y="105" width="90" height="30" rx="8" fill="#5f7f8f" />
      <rect x="15" y="90" width="100" height="22" rx="8" fill="#6f909f" />
      <circle cx="150" cy="128" r="12" fill="#4d7c4a" />
      <rect x="146" y="128" width="8" height="14" fill="#8a5a44" />
    </svg>
  );
}

function Bedroom() {
  return (
    <svg className={fill} viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="200" height="200" fill="#e7e4ef" />
      <rect y="150" width="200" height="50" fill="#b88a62" />
      <rect x="40" y="95" width="120" height="55" rx="6" fill="#fff" />
      <rect x="40" y="70" width="120" height="30" rx="6" fill="#9aa7c7" />
      <rect x="55" y="85" width="35" height="16" rx="5" fill="#f5f5f5" />
      <rect x="110" y="85" width="35" height="16" rx="5" fill="#f5f5f5" />
    </svg>
  );
}
