import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { allDemos } from "../demos";
import { availabilities, type Availability, type DownloadMonitor, type DownloadProgressEvent } from "./ai";

// Small pieces shared by the built-in AI demos.

// The four values of availability(), the current one highlighted
export function AvailabilityStates({ value }: { value?: Availability | "missing" }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {availabilities.map((a) => (
        <li
          key={a}
          className={`rounded-full border px-3 py-1 font-mono text-sm ${
            value === a
              ? a === "available"
                ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                : "border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
              : "border-zinc-200 text-zinc-400 dark:border-zinc-800"
          }`}
        >
          &quot;{a}&quot;
        </li>
      ))}
    </ul>
  );
}

// availability() now and every 2 s after: you see "downloadable" turn into "downloading" and then "available".
// read: the availability() call with the options of the demo; key: changes when those options change
export function useAvailability(read: () => Promise<Availability> | undefined, key = "") {
  const [state, setState] = useState<Availability>();
  useEffect(() => {
    const check = () => read()?.then(setState, () => {});
    check();
    const id = setInterval(check, 2000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- read changes on every render, key says when it really changed
  }, [key]);
  return state;
}

// The download of a model while create() waits. dl.create() wraps a create() call: it hands it the monitor
// (the "downloadprogress" events, e.loaded 0 → 1) and, with check, asks availability() first to know
// whether this create() has a model to download.
export type Download = {
  api: string;
  progress?: number;
  events: number;
  creating: boolean;
  needed: boolean;
};

export function useDownload() {
  const [dl, setDl] = useState<Download>({ api: "", events: 0, creating: false, needed: false });
  async function create<T>(api: string, make: (monitor: (m: DownloadMonitor) => void) => Promise<T>, check?: () => Promise<Availability>): Promise<T> {
    const before = await check?.().catch(() => undefined);
    setDl({ api, events: 0, creating: true, needed: before !== undefined && before !== "available" });
    try {
      return await make((m) =>
        m.addEventListener("downloadprogress", (e) => {
          const { loaded } = e as DownloadProgressEvent;
          console.log(`[built-in-ai] ${api} downloadprogress`, loaded);
          setDl((d) => ({ ...d, progress: loaded, events: d.events + 1 }));
        }),
      );
    } finally {
      setDl((d) => ({ ...d, creating: false }));
    }
  }
  // the label of a button while create() waits, or undefined
  const label = dl.creating && (dl.needed || dl.progress !== undefined)
    ? dl.progress !== undefined && dl.progress < 1 ? `Downloading ${(dl.progress * 100).toFixed(1)}%…` : "Loading the model…"
    : undefined;
  return { ...dl, create, label };
}

// The download progress, while create() waits for a model that is not on the device yet
// (or as soon as Chrome sends a "downloadprogress" event)
export function DownloadProgress({ download: d, state }: { download: Download; state?: Availability }) {
  // seconds since create() started, so a long wait without events still moves on screen
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!d.creating) return;
    const t0 = Date.now();
    const id = setInterval(() => setSeconds(Math.round((Date.now() - t0) / 1000)), 500);
    return () => {
      clearInterval(id);
      setSeconds(0);
    };
  }, [d.creating]);
  const { progress } = d;
  if (!d.creating || !(progress !== undefined || d.needed || (state !== undefined && state !== "available"))) return null;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-indigo-500">
          <code>{d.api}.create()</code>{" · "}
          {/* after the download, create() still waits while Chrome loads the model into memory */}
          {progress === undefined
            ? "downloading the model: Chrome sends no progress for this download…"
            : progress < 1
              ? "downloading the model…"
              : "model downloaded, loading it into memory…"}
        </span>
        <span className="font-mono text-3xl font-semibold tabular-nums text-indigo-600 dark:text-indigo-400">
          {progress === undefined ? "—" : `${(progress * 100).toFixed(1)}%`}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        {/* no events: a pulsing bar (the wait goes on, how far is not known); with events: the real share */}
        {progress === undefined ? (
          <div className="h-full w-full animate-pulse bg-indigo-600/60" />
        ) : (
          <div className="h-full bg-indigo-600 transition-[width]" style={{ width: `${progress * 100}%` }} />
        )}
      </div>
      <span className="font-mono text-xs text-zinc-500">
        {seconds} s · &quot;downloadprogress&quot; events: {d.events}
        {progress !== undefined && <> · last e.loaded: {progress}</>}
      </span>
    </div>
  );
}

// The state of the model: availability() highlighted, and the download progress while create() waits
export function ModelStatus({ label, state, download }: { label: string; state?: Availability; download: Download }) {
  return (
    <div className={`${box} flex flex-col gap-3`}>
      <span className="text-sm text-zinc-500">{label}, every 2 s</span>
      <AvailabilityStates value={state} />
      <DownloadProgress download={download} state={state} />
    </div>
  );
}

// A card with only the download progress, for the demos built like an app (17, 18): empty when there is nothing to download
export function DownloadCard({ download }: { download: Download }) {
  if (!download.creating || !(download.needed || download.progress !== undefined)) return null;
  return (
    <div className={box}>
      <DownloadProgress download={download} />
    </div>
  );
}

// Shown when the browser has no such API (another browser, or Chrome without the requirements).
// flag: for the APIs still in developer trial (Writer, Rewriter, Proofreader), the chrome://flags entry that turns them on
export function NotSupported({ api, flag }: { api: string; flag?: string }) {
  return (
    <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
      <code>{api}</code> is not in this browser.{" "}
      {flag ? (
        <>
          It is in developer trial: open <code>chrome://flags/#{flag}</code>, set it to <b>Enabled</b> and relaunch Chrome
          (or register the site for the origin trial).
        </>
      ) : (
        <>It needs Chrome 138 or later on a desktop that meets the requirements (22 GB free, a GPU with more than 4 GB of VRAM or 16 GB of RAM).</>
      )}
    </p>
  );
}

// The title of a demo, with its section and its place in the talk (from demos.ts, by the current URL)
export function DemoHeader({ title, text }: { title: string; text: string }) {
  const pathname = usePathname();
  const i = allDemos.findIndex((d) => d.href === pathname);
  const demo = allDemos[i];
  return (
    <header className="flex flex-col gap-3 border-b border-zinc-200 pb-6 dark:border-zinc-800">
      {demo && (
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest">
          <span className="text-indigo-600 dark:text-indigo-400">{demo.section}</span>
          <span className="h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600" />
          <span className="text-zinc-500">
            {i + 1} / {allDemos.length}
          </span>
        </div>
      )}
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{text}</p>
    </header>
  );
}

// the <main> of every demo
export const page = "mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-12 sm:px-20";
export const button =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-600/25 transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none";
export const box = "rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60";
// text inputs, textareas and selects
export const field =
  "rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm shadow-xs outline-none transition focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-950/60";
// the small buttons that fill a field with a sample
export const chip =
  "rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs text-zinc-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-indigo-300";
export const errorText = (e: unknown) => (e instanceof Error ? `${e.name}: ${e.message}` : String(e));

// The original text a demo works on, always on screen (scrolls when long)
export function SourceText({ text, label = "The original text" }: { text: string; label?: string }) {
  return (
    <div className={`${box} flex flex-col gap-2`}>
      <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{label}</span>
      <p className="max-h-40 overflow-y-auto whitespace-pre-wrap text-sm text-zinc-600 dark:text-zinc-400">{text}</p>
    </div>
  );
}

// Always on screen in the demos of an API in developer trial: how to turn it on
export function TrialNotice({ flag }: { flag: string }) {
  return (
    <p className="flex flex-wrap items-center gap-2 self-start rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200">
      Developer trial · <code>chrome://flags/#{flag}</code> → Enabled, then relaunch (or the origin trial)
    </p>
  );
}
