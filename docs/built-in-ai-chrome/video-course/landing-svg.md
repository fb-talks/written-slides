# SVG per la landing di Built-in AI in Chrome

Quattro SVG da incollare nel markdown della landing, sotto "Testo per la grafica" di [`landing-page.md`](./landing-page.md).
Sono responsive (solo `viewBox` + `width="100%"`), hanno uno sfondo scuro proprio, quindi si leggono con il tema chiaro e con quello scuro, e ID interni univoci (`bia-…`), così possono stare nella stessa pagina.
Colori: la palette di Chrome del teaser (arancio `#e8663a`, giallo `#ffd84d`, verde `#7fd98a`, azzurro `#2bb8e6`).

Anteprima: apri [`landing-svg-preview.html`](./landing-svg-preview.html) nel browser e restringi la finestra.

## 1 · La pagina chiama

<svg viewBox="0 0 720 96" width="100%" style="max-width:720px;height:auto;display:block" role="img" aria-label="La pagina chiama Summarizer.create()" xmlns="http://www.w3.org/2000/svg">
  <rect width="720" height="96" rx="16" fill="#0f1119"/>
  <text x="32" y="56" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-size="22" fill="#9aa0ae">La pagina chiama</text>
  <rect x="216" y="22" width="472" height="52" rx="12" fill="#161a26" stroke="#2bb8e6" stroke-width="2"/>
  <text x="452" y="56" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="26"><tspan fill="#9aa0ae">await </tspan><tspan fill="#2bb8e6" font-weight="700">Summarizer</tspan><tspan fill="#fff">.create()</tspan></text>
</svg>

## 2 · Con un server

<svg viewBox="0 0 720 330" width="100%" style="max-width:720px;height:auto;display:block" role="img" aria-label="Con un server: pagina, rete, server, modello, rete, pagina" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="bia-arr-s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#e8663a"/></marker>
  </defs>
  <rect width="720" height="330" rx="16" fill="#0f1119"/>
  <g font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">
    <text x="32" y="44" font-size="27" font-weight="700" fill="#fff">Con un server</text>
    <text x="688" y="44" text-anchor="end" font-size="19" font-weight="600" fill="#e8663a">6 passaggi · i dati escono</text>
    <!-- zones -->
    <rect x="20" y="70" width="210" height="236" rx="14" fill="none" stroke="#2bb8e6" stroke-opacity=".5" stroke-dasharray="6 6"/>
    <text x="36" y="94" font-size="16" font-weight="600" fill="#2bb8e6" letter-spacing="1.5">BROWSER</text>
    <rect x="490" y="70" width="210" height="236" rx="14" fill="none" stroke="#e8663a" stroke-opacity=".6" stroke-dasharray="6 6"/>
    <text x="506" y="94" font-size="16" font-weight="600" fill="#e8663a" letter-spacing="1.5">CLOUD</text>
    <text x="360" y="94" text-anchor="middle" font-size="16" font-weight="600" fill="#9aa0ae" letter-spacing="1.5">INTERNET</text>
    <!-- nodes -->
    <g font-size="23" font-weight="700" text-anchor="middle" fill="#fff">
      <rect x="45" y="112" width="160" height="54" rx="12" fill="#161a26" stroke="#2bb8e6" stroke-width="2"/><text x="125" y="147">pagina</text>
      <rect x="280" y="112" width="160" height="54" rx="12" fill="#161a26" stroke="#5b6170" stroke-width="2"/><text x="360" y="147">rete</text>
      <rect x="515" y="112" width="160" height="54" rx="12" fill="#161a26" stroke="#e8663a" stroke-width="2"/><text x="595" y="147">server</text>
      <rect x="515" y="226" width="160" height="54" rx="12" fill="#161a26" stroke="#e8663a" stroke-width="2"/><text x="595" y="261">modello</text>
      <rect x="280" y="226" width="160" height="54" rx="12" fill="#161a26" stroke="#5b6170" stroke-width="2"/><text x="360" y="261">rete</text>
      <rect x="45" y="226" width="160" height="54" rx="12" fill="#161a26" stroke="#2bb8e6" stroke-width="2"/><text x="125" y="261">pagina</text>
    </g>
    <!-- arrows -->
    <g stroke="#e8663a" stroke-width="3" fill="none" marker-end="url(#bia-arr-s)">
      <path d="M207 139H274"/><path d="M442 139H509"/><path d="M595 168V220"/><path d="M513 253H446"/><path d="M278 253H211"/>
    </g>
  </g>
</svg>

## 3 · Con la built-in AI

<svg viewBox="0 0 720 330" width="100%" style="max-width:720px;height:auto;display:block" role="img" aria-label="Con la built-in AI: pagina, API di Chrome, Gemini Nano, pagina" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="bia-arr-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#7fd98a"/></marker>
  </defs>
  <rect width="720" height="330" rx="16" fill="#0f1119"/>
  <g font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">
    <text x="32" y="44" font-size="27" font-weight="700" fill="#fff">Con la built-in AI</text>
    <text x="688" y="44" text-anchor="end" font-size="19" font-weight="600" fill="#7fd98a">3 passaggi · tutto sul dispositivo</text>
    <!-- browser zone -->
    <rect x="20" y="70" width="445" height="236" rx="14" fill="rgba(43,184,230,.06)" stroke="#2bb8e6" stroke-opacity=".6" stroke-dasharray="6 6"/>
    <text x="36" y="94" font-size="16" font-weight="600" fill="#2bb8e6" letter-spacing="1.5">BROWSER · SUL DISPOSITIVO</text>
    <!-- nodes -->
    <g font-size="23" font-weight="700" text-anchor="middle" fill="#fff">
      <rect x="45" y="112" width="160" height="54" rx="12" fill="#161a26" stroke="#2bb8e6" stroke-width="2"/><text x="125" y="147">pagina</text>
      <rect x="266" y="112" width="188" height="54" rx="12" fill="#161a26" stroke="#ffd84d" stroke-width="2"/><text x="360" y="147">API di Chrome</text>
      <rect x="280" y="226" width="160" height="54" rx="12" fill="#161a26" stroke="#7fd98a" stroke-width="2"/><text x="360" y="261">Gemini Nano</text>
      <rect x="45" y="226" width="160" height="54" rx="12" fill="#161a26" stroke="#2bb8e6" stroke-width="2"/><text x="125" y="261">pagina</text>
    </g>
    <!-- arrows -->
    <g stroke="#7fd98a" stroke-width="3" fill="none" marker-end="url(#bia-arr-b)">
      <path d="M207 139H260"/><path d="M360 168V220"/><path d="M278 253H211"/>
    </g>
    <!-- the server that is not needed -->
    <g opacity=".45">
      <rect x="515" y="168" width="160" height="54" rx="12" fill="none" stroke="#5b6170" stroke-width="2" stroke-dasharray="5 5"/>
      <text x="595" y="202" text-anchor="middle" font-size="23" font-weight="700" fill="#9aa0ae">server</text>
      <path d="M525 216L665 174" stroke="#e8663a" stroke-width="3"/>
    </g>
    <text x="595" y="252" text-anchor="middle" font-size="18" fill="#9aa0ae">non serve</text>
  </g>
</svg>

## 4 · Sotto

<svg viewBox="0 0 720 76" width="100%" style="max-width:720px;height:auto;display:block" role="img" aria-label="on-device, no server, works offline" xmlns="http://www.w3.org/2000/svg">
  <rect width="720" height="76" rx="16" fill="#0f1119"/>
  <g font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-size="23" font-weight="600" fill="#fff">
    <rect x="24" y="16" width="200" height="44" rx="22" fill="#161a26" stroke="#2bb8e6" stroke-opacity=".7"/><circle cx="48" cy="38" r="6" fill="#2bb8e6"/><text x="64" y="45">on-device</text>
    <rect x="260" y="16" width="200" height="44" rx="22" fill="#161a26" stroke="#e8663a" stroke-opacity=".7"/><circle cx="284" cy="38" r="6" fill="#e8663a"/><text x="300" y="45">no server</text>
    <rect x="496" y="16" width="200" height="44" rx="22" fill="#161a26" stroke="#7fd98a" stroke-opacity=".7"/><circle cx="520" cy="38" r="6" fill="#7fd98a"/><text x="536" y="45">works offline</text>
  </g>
</svg>
