// Pakiet grafik na social media E-Numerika (rebranding 12.2026).
// Uruchomienie: node scripts/gen-social.mjs  ->  brand/social/<kategoria>/*.png + podglad.png
// Grafiki są składane jako HTML (kroje z @fontsource, logo z lib/brand.mjs, zdjęcia ze strony) i renderowane Edge headless.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { C, logoH, logoV, mark, tile } from "./lib/brand.mjs";

const ROOT = path.resolve(".");
const OUT = path.join(ROOT, "brand", "social");
const TMP = path.join(ROOT, "scripts", "_src", "tmp", "social");
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(TMP, { recursive: true });
const url = (p) => pathToFileURL(path.join(ROOT, p)).href;
const photo = (n) => url(`public/images/photos/${n}.webp`);
const fontCss = ["plus-jakarta-sans/600.css", "plus-jakarta-sans/700.css", "plus-jakarta-sans/800.css", "archivo/400.css", "archivo/600.css"]
  .map((f) => `<link rel="stylesheet" href="${url(`node_modules/@fontsource/${f}`)}">`)
  .join("");

const svgInner = (doc) => doc.svg.replace(/ width="\d+" height="\d+"/, "");
const LOGO_LIGHT = svgInner(logoH("jasne"));
const LOGO_LIGHT_NT = svgInner(logoH("jasne", { tagline: false }));
const LOGO_COLOR = svgInner(logoH("kolor"));
const LOGO_V_LIGHT = svgInner(logoV("jasne"));
const MARK = (o) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${mark(o)}</svg>`;
const TILE = (o) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${tile(o)}</svg>`;

async function icon(name, color = "#fff", stroke = 1.6) {
  const mod = await import(pathToFileURL(path.join(ROOT, `node_modules/lucide-react/dist/esm/icons/${name}.mjs`)).href);
  const body = mod.__iconData.node.map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).filter(([k]) => k !== "key").map(([k, v]) => `${k}="${v}"`).join(" ")}/>`).join("");
  return `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%;overflow:hidden}
body{font-family:Archivo,Arial,sans-serif;color:${C.body};-webkit-font-smoothing:antialiased}
svg{display:block}
.navy{background:${C.navy};color:#fff}
.paper{background:${C.paper};color:${C.body}}
.lines::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(to bottom,transparent 0 63px,rgba(255,255,255,.06) 63px 64px);pointer-events:none}
.paper.lines::before{background:repeating-linear-gradient(to bottom,transparent 0 63px,rgba(0,51,102,.07) 63px 64px)}
.frame{position:absolute;inset:0;overflow:hidden}
.h{font-family:'Plus Jakarta Sans',Arial,sans-serif;font-weight:800;letter-spacing:-.025em;line-height:1.05}
.kicker{font-family:Archivo;font-weight:600;text-transform:uppercase;letter-spacing:.18em}
.pill{display:inline-flex;align-items:center;gap:.5em;border-radius:999px;font-weight:600}
.wm{position:absolute;opacity:.55}
`;

const shots = [];
/** Rejestruje grafikę: nazwa pliku (z kategorią), wymiary, treść <body>. */
function asset(file, w, h, body, css = "") {
  shots.push({ file, w, h, html: `<!doctype html><html lang="pl"><head><meta charset="utf-8">${fontCss}<style>${BASE_CSS}${css}</style></head><body>${body}</body></html>` });
}

/* ================= PROFIL ================= */
// awatary: znak w ok. 55% szerokości, żeby mieścił się w okrągłym kadrze Instagrama, Facebooka i Google
const AVATAR = (bg, fg, accent) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" fill="${bg}"/><g transform="translate(10.6 10.6) scale(0.56)">${mark({ fg, accent })}</g></svg>`;
asset("profil/avatar-granatowy-1080.png", 1080, 1080, `<div class="frame">${AVATAR(C.navy, "#ffffff", C.sky)}</div>`, "svg{width:1080px;height:1080px}");
asset("profil/avatar-bialy-1080.png", 1080, 1080, `<div class="frame">${AVATAR("#ffffff", C.navy, C.teal)}</div>`, "svg{width:1080px;height:1080px}");
asset("profil/logo-wizytowka-google-720.png", 720, 720, `<div class="frame">${AVATAR(C.navy, "#ffffff", C.sky)}</div>`, "svg{width:720px;height:720px}");

/* ================= OKŁADKI ================= */
const coverCss = (w, h) => `
.c{position:absolute;inset:0;background:${C.navy}}
.ph{position:absolute;top:0;right:0;bottom:0;width:46%;background-size:cover;background-position:center}
.ph::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,${C.navy} 0%,rgba(0,51,102,.55) 35%,rgba(0,51,102,.05) 100%)}
.wmk{position:absolute;opacity:.5}
`;
asset("okladki/facebook-okladka-1640x624.png", 1640, 624, `
<div class="c lines"></div>
<div class="ph" style="background-image:url('${photo("hero-rozmowa-z-klientem")}')"></div>
<div class="wmk" style="left:-140px;top:-160px;width:620px">${MARK({ fg: C.navy2, accent: C.teal })}</div>
<div style="position:absolute;left:300px;top:150px;width:780px">
  <div style="width:470px">${LOGO_LIGHT}</div>
  <p class="h" style="margin-top:44px;font-size:56px;color:#fff">Księgowość, w której <span style="color:${C.sky}">liczby się zgadzają</span></p>
  <p style="margin-top:22px;font-size:25px;color:rgba(255,255,255,.78)">Spółki z o.o. i JDG · budownictwo i deweloperzy · online w całej Polsce</p>
</div>`, coverCss(1640, 624));

asset("okladki/linkedin-firma-1128x191.png", 1128, 191, `
<div class="c lines" style="background:${C.navy}"></div>
<div class="wmk" style="right:-60px;top:-90px;width:330px">${MARK({ fg: C.navy2, accent: C.teal })}</div>
<div style="position:absolute;right:250px;top:50%;transform:translateY(-50%);text-align:right">
  <p class="h" style="font-size:34px;color:#fff">Księgowość spółek z o.o. online</p>
  <p style="margin-top:8px;font-size:17px;color:rgba(255,255,255,.75)">Budownictwo i deweloperzy · założenie spółki za 1 zł · e-numerika.pl</p>
</div>`, coverCss(1128, 191));

asset("okladki/linkedin-profil-osobisty-1584x396.png", 1584, 396, `
<div class="c lines"></div>
<div class="ph" style="width:40%;background-image:url('${photo("program-ksiegowy-ekran")}')"></div>
<div style="position:absolute;left:560px;top:84px;width:520px">
  <div style="width:330px">${LOGO_LIGHT}</div>
  <p class="h" style="margin-top:28px;font-size:38px;color:#fff">Biuro rachunkowe online</p>
  <p style="margin-top:12px;font-size:20px;color:rgba(255,255,255,.78)">Spółki z o.o. · budownictwo i deweloperzy · e-numerika.pl</p>
</div>`, coverCss(1584, 396));

asset("okladki/wizytowka-google-okladka-1080x608.png", 1080, 608, `
<div class="c" style="background-image:linear-gradient(90deg,${C.navy} 0%,rgba(0,51,102,.86) 55%,rgba(0,51,102,.35) 100%),url('${photo("hero-ksiegowa-portret")}');background-size:cover;background-position:center"></div>
<div style="position:absolute;left:80px;top:150px;width:620px">
  <div style="width:380px">${LOGO_LIGHT}</div>
  <p class="h" style="margin-top:36px;font-size:46px;color:#fff">Księgowość spółek z o.o. online</p>
  <p style="margin-top:18px;font-size:22px;color:rgba(255,255,255,.8)">Założenie spółki za 1 zł · program do faktur w cenie</p>
</div>`, coverCss(1080, 608));

/* ================= KARUZELA 1080x1350 ================= */
const slideCss = `
.s{position:absolute;inset:0}
.top{position:absolute;left:84px;right:84px;top:72px;display:flex;justify-content:space-between;align-items:center}
.top .lg{width:250px}
.cnt{font-family:Archivo;font-weight:600;font-size:22px;letter-spacing:.12em}
.bot{position:absolute;left:84px;right:84px;bottom:72px;display:flex;justify-content:space-between;align-items:center;font-size:24px}
`;
const slide = (n, total, inner, { dark = true, swipe = true } = {}) => `
<div class="s ${dark ? "navy" : "paper"} lines">
  <div class="top"><div class="lg">${dark ? LOGO_LIGHT_NT : svgInner(logoH("kolor", { tagline: false }))}</div><span class="cnt" style="color:${dark ? C.sky : C.teal}">${n} / ${total}</span></div>
  ${inner}
  <div class="bot" style="color:${dark ? "rgba(255,255,255,.7)" : C.muted}"><span>e-numerika.pl</span>${swipe ? `<span style="font-weight:600;color:${dark ? C.sky : C.teal}">Przesuń →</span>` : ""}</div>
</div>`;
const T = 6;
asset("posty/karuzela-rebranding-01.png", 1080, 1350, slide(1, T, `
  <div class="wm" style="right:-260px;top:300px;width:900px;opacity:.6">${MARK({ fg: C.navy2, accent: C.teal })}</div>
  <div style="position:absolute;left:84px;top:330px;width:820px">
    <p class="kicker" style="color:${C.sky};font-size:24px">Nowa odsłona</p>
    <p class="h" style="margin-top:28px;font-size:108px;color:#fff">E‑Numerika<br>w nowej<br>odsłonie</p>
    <p style="margin-top:44px;font-size:34px;line-height:1.4;color:rgba(255,255,255,.82)">Nowe logo, nowa strona i jasna oferta dla spółek z o.o.</p>
  </div>`), slideCss);

asset("posty/karuzela-rebranding-02.png", 1080, 1350, slide(2, T, `
  <div style="position:absolute;left:84px;right:84px;top:200px;height:520px;border-radius:40px;background:#fff;display:flex;align-items:center;justify-content:center">
    <div style="width:360px">${MARK({ fg: C.navy, accent: C.teal })}</div>
  </div>
  <div style="position:absolute;left:84px;right:84px;top:780px">
    <p class="h" style="font-size:58px;color:${C.ink}">Litera „e” jak wykres</p>
    <p style="margin-top:24px;font-size:31px;line-height:1.45">Pierścień to finanse firmy, wycinek to wynik, który widać od razu. Poprzeczka to znak równości: <b style="color:${C.navy}">winien = ma</b>. Liczby, które się zgadzają.</p>
  </div>`, { dark: false }), slideCss);

asset("posty/karuzela-rebranding-03.png", 1080, 1350, slide(3, T, `
  <div style="position:absolute;left:84px;right:84px;top:250px">
    <p class="kicker" style="color:${C.sky};font-size:24px">Zakładanie spółek</p>
    <p class="h" style="margin-top:20px;font-size:74px;color:#fff">Założymy Twoją<br>spółkę z o.o. za</p>
    <p class="h" style="margin-top:10px;font-size:330px;line-height:.9;color:${C.sky}">1 zł</p>
    <p style="margin-top:46px;font-size:29px;line-height:1.45;color:rgba(255,255,255,.82)">Rejestracja w S24, NIP, VAT‑R, CRBR i księgowość od pierwszego dnia. Pakiet Startowy dla zakładanych spółek: 320 zł netto / mies.</p>
    <p style="margin-top:22px;font-size:21px;color:rgba(255,255,255,.55)">Przy umowie na prowadzenie księgowości spółki. Opłaty urzędowe i PCC płatne osobno.</p>
  </div>`), slideCss);

asset("posty/karuzela-rebranding-04.png", 1080, 1350, slide(4, T, `
  <div style="position:absolute;left:84px;right:84px;top:190px">
    <p class="kicker" style="color:${C.teal};font-size:24px">Specjalizacja</p>
    <p class="h" style="margin-top:18px;font-size:64px;color:${C.ink}">Budownictwo<br>i deweloperzy</p>
  </div>
  <div style="position:absolute;left:84px;right:84px;top:470px;display:grid;grid-template-columns:1fr 1fr;gap:28px">
    ${[["branza-budownictwo", "Firmy budowlane", "VAT 8% i 23%, split payment, kadry ekip"], ["branza-deweloperzy", "Deweloperzy", "Koszty inwestycji na lokalach, wpłaty nabywców"]]
      .map(([p, t, d]) => `<div style="border-radius:32px;overflow:hidden;background:#fff;border:1px solid ${C.line}"><div style="height:420px;background:url('${photo(p)}') center/cover"></div><div style="padding:28px 30px 34px"><p class="h" style="font-size:36px;color:${C.navy}">${t}</p><p style="margin-top:12px;font-size:24px;line-height:1.4">${d}</p></div></div>`)
      .join("")}
  </div>`, { dark: false }), slideCss);

asset("posty/karuzela-rebranding-05.png", 1080, 1350, slide(5, T, `
  <div style="position:absolute;left:84px;right:84px;top:200px">
    <p class="kicker" style="color:${C.sky};font-size:24px">Nowy kalkulator</p>
    <p class="h" style="margin-top:20px;font-size:84px;color:#fff">JDG czy<br>spółka z o.o.?</p>
    <p style="margin-top:30px;font-size:30px;line-height:1.45;color:rgba(255,255,255,.82)">Wpisz przychód i koszty. Porównasz podatki, ZUS i składkę zdrowotną w obu formach.</p>
  </div>
  <div style="position:absolute;left:84px;right:84px;top:780px;display:grid;grid-template-columns:1fr 1fr;gap:24px">
    <div style="border-radius:30px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);padding:34px"><p style="font-size:22px;color:rgba(255,255,255,.7)">Jednoosobowa działalność</p><p class="h" style="margin-top:12px;font-size:58px;color:#fff">14 524 zł</p><p style="margin-top:8px;font-size:20px;color:rgba(255,255,255,.6)">na rękę / mies.</p></div>
    <div style="border-radius:30px;background:${C.sky};padding:34px;color:${C.navy}"><p style="font-size:22px;font-weight:600">Spółka z o.o.</p><p class="h" style="margin-top:12px;font-size:58px">14 742 zł</p><p style="margin-top:8px;font-size:20px">dla wspólników / mies.</p></div>
  </div>
  <p style="position:absolute;left:84px;right:84px;top:1080px;font-size:19px;color:rgba(255,255,255,.55)">Przykład z kalkulatora: przychód 25 000 zł, koszty 5 000 zł miesięcznie, dwóch wspólników, 2026 r. Szacunek, nie porada podatkowa.</p>`), slideCss);

asset("posty/karuzela-rebranding-06.png", 1080, 1350, slide(6, T, `
  <div class="wm" style="left:-240px;bottom:-200px;width:820px;opacity:.55">${MARK({ fg: C.navy2, accent: C.teal })}</div>
  <div style="position:absolute;left:84px;right:84px;top:300px;text-align:right">
    <p class="kicker" style="color:${C.sky};font-size:24px">Sprawdź nową stronę</p>
    <p class="h" style="margin-top:24px;font-size:104px;color:#fff">e‑numerika.pl</p>
    <p style="margin-top:36px;font-size:32px;line-height:1.5;color:rgba(255,255,255,.82)">Jawny cennik, kalkulatory<br>i bezpłatna wycena online.</p>
    <div style="margin-top:60px;display:flex;flex-direction:column;align-items:flex-end;gap:18px">
      <span class="pill" style="background:${C.sky};color:${C.navy};font-size:30px;padding:20px 38px">tel. 666 665 612</span>
      <span class="pill" style="border:2px solid rgba(255,255,255,.35);color:#fff;font-size:28px;padding:18px 36px">biuro@e-numerika.pl</span>
    </div>
  </div>`, { swipe: false }), slideCss);

/* ================= POST 1080x1080: nowa strona ================= */
asset("posty/post-nowa-strona-1080.png", 1080, 1080, `
<div class="s navy lines" style="position:absolute;inset:0"></div>
<div style="position:absolute;left:80px;top:80px;width:300px">${LOGO_LIGHT_NT}</div>
<div style="position:absolute;left:80px;right:80px;top:200px">
  <p class="kicker" style="color:${C.sky};font-size:22px">Nowa strona</p>
  <p class="h" style="margin-top:16px;font-size:72px;color:#fff">Nowa strona<br>już działa</p>
</div>
<div style="position:absolute;left:80px;right:80px;top:470px;border-radius:26px;overflow:hidden;border:10px solid #fff;box-shadow:0 40px 80px -30px rgba(0,0,0,.5);height:470px;background:url('__SHOT__') top center/cover"></div>
<p style="position:absolute;left:80px;right:80px;bottom:44px;font-size:24px;color:rgba(255,255,255,.75)">e-numerika.pl · cennik · kalkulatory · wycena online</p>`, "");

/* ================= STORIES 1080x1920 ================= */
const story = (inner, dark = true) => `<div class="s ${dark ? "navy" : "paper"} lines" style="position:absolute;inset:0"></div>${inner}`;
asset("stories/story-01-nowa-odslona.png", 1080, 1920, story(`
  <div class="wm" style="right:-300px;top:180px;width:1000px;opacity:.6">${MARK({ fg: C.navy2, accent: C.teal })}</div>
  <div style="position:absolute;left:90px;top:250px;width:380px">${LOGO_LIGHT_NT}</div>
  <div style="position:absolute;left:90px;right:90px;top:760px">
    <p class="kicker" style="color:${C.sky};font-size:28px">Nowa odsłona</p>
    <p class="h" style="margin-top:28px;font-size:120px;color:#fff">Nowe logo.<br>Nowa strona.</p>
    <p style="margin-top:44px;font-size:40px;line-height:1.4;color:rgba(255,255,255,.82)">Te same liczby, które się zgadzają.</p>
  </div>
  <p style="position:absolute;left:90px;bottom:260px;font-size:32px;color:${C.sky};font-weight:600">e-numerika.pl</p>`));

asset("stories/story-02-spolka-za-1-zl.png", 1080, 1920, story(`
  <div style="position:absolute;left:90px;top:220px;width:330px">${LOGO_LIGHT_NT}</div>
  <div style="position:absolute;left:90px;right:90px;top:560px">
    <p class="kicker" style="color:${C.sky};font-size:28px">Zakładanie spółek</p>
    <p class="h" style="margin-top:24px;font-size:92px;color:#fff">Spółka z o.o.<br>za</p>
    <p class="h" style="margin-top:10px;font-size:400px;line-height:.9;color:${C.sky}">1 zł</p>
    <p style="margin-top:56px;font-size:36px;line-height:1.45;color:rgba(255,255,255,.82)">Rejestrujemy spółkę i prowadzimy jej księgowość od pierwszego dnia.</p>
    <p style="margin-top:26px;font-size:24px;color:rgba(255,255,255,.55)">Przy umowie na księgowość spółki. Opłaty urzędowe i PCC osobno.</p>
  </div>`));

asset("stories/story-03-link-do-strony.png", 1080, 1920, story(`
  <div style="position:absolute;left:90px;top:220px;width:330px">${svgInner(logoH("kolor", { tagline: false }))}</div>
  <div style="position:absolute;left:90px;right:90px;top:420px">
    <p class="h" style="font-size:92px;color:${C.ink}">Zajrzyj na<br>nową stronę</p>
    <p style="margin-top:30px;font-size:36px;line-height:1.45">Cennik, kalkulator JDG czy spółka i wycena w kilka minut.</p>
  </div>
  <div style="position:absolute;left:90px;right:90px;top:900px;height:600px;border-radius:36px;overflow:hidden;border:12px solid #fff;box-shadow:0 40px 80px -30px rgba(0,51,102,.45);background:url('__SHOT__') top center/cover"></div>
  <div style="position:absolute;left:90px;right:90px;bottom:200px;height:120px;border:3px dashed ${C.sky2};border-radius:30px;display:flex;align-items:center;justify-content:center;font-size:28px;color:${C.muted}">miejsce na naklejkę z linkiem</div>`, false));

/* ================= WYRÓŻNIENIA IG 1080x1920 ================= */
const highlights = [["oferta", "briefcase", "Oferta"], ["cennik", "tag", "Cennik"], ["spolki", "building", "Spółki"], ["kalkulator", "calculator", "Kalkulator"], ["kontakt", "phone", "Kontakt"], ["porady", "lightbulb", "Porady"]];
for (const [slug, ic, label] of highlights) {
  const svg = await icon(ic, "#ffffff", 1.5);
  asset(`wyroznienia-instagram/wyroznienie-${slug}.png`, 1080, 1920, `
  <div style="position:absolute;inset:0;background:${C.navy}"></div>
  <div style="position:absolute;left:50%;top:50%;width:520px;height:520px;margin:-260px 0 0 -260px;border-radius:50%;background:${C.teal};display:flex;align-items:center;justify-content:center">
    <div style="width:260px;height:260px">${svg}</div>
  </div>
  <p class="kicker" style="position:absolute;left:0;right:0;top:calc(50% + 330px);text-align:center;color:${C.sky};font-size:30px">${label}</p>`);
}

/* ================= RENDER ================= */
const edge = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe"].find((p) => fs.existsSync(p));
let profileNo = 0;
const freshProfile = () => path.join(TMP, `profil-${process.pid}-${profileNo++}`);

function shoot(htmlFile, pngFile, w, h) {
  execFileSync(edge, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", `--user-data-dir=${freshProfile()}`, `--window-size=${w},${h}`, "--virtual-time-budget=6000", "--allow-file-access-from-files", `--screenshot=${pngFile}`, pathToFileURL(htmlFile).href], { stdio: "ignore", timeout: 60000 });
}

// zrzut nowej strony do postów: lokalna kopia out/ (python http.server), zgoda cookies zapisana, po animacji wejścia
const siteShot = path.join(TMP, "strona.png");
if (!fs.existsSync(siteShot) || fs.statSync(siteShot).size < 10000 || process.argv.includes("--nowy-zrzut")) {
  fs.writeFileSync(path.join(ROOT, "out", "_zrzut.html"), `<!doctype html><script>localStorage.setItem("enumerika-zgoda-cookies",JSON.stringify({version:1,date:new Date().toISOString(),analytics:false,marketing:false}));location.replace("/");</script>`);
  const { spawn } = await import("node:child_process");
  const srv = spawn("python", ["-m", "http.server", "3157", "--directory", path.join(ROOT, "out")], { stdio: "ignore" });
  await new Promise((r) => setTimeout(r, 1500));
  try {
    execFileSync(edge, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", `--user-data-dir=${freshProfile()}`, "--window-size=1440,1000", "--virtual-time-budget=15000", `--screenshot=${siteShot}`, "http://localhost:3157/_zrzut.html"], { stdio: "ignore", timeout: 60000 });
  } finally {
    srv.kill();
    fs.rmSync(path.join(ROOT, "out", "_zrzut.html"), { force: true });
  }
}
const siteShotCropped = path.join(TMP, "strona-gora.png");
await sharp(siteShot).extract({ left: 0, top: 0, width: 1440, height: 820 }).toFile(siteShotCropped);

for (const s of shots) {
  const png = path.join(OUT, s.file);
  fs.mkdirSync(path.dirname(png), { recursive: true });
  const htmlFile = path.join(TMP, s.file.replace(/[\\/]/g, "__").replace(/\.png$/, ".html"));
  fs.writeFileSync(htmlFile, s.html.replaceAll("__SHOT__", pathToFileURL(siteShotCropped).href));
  shoot(htmlFile, png, s.w, s.h);
  const meta = await sharp(png).metadata();
  if (meta.width !== s.w || meta.height !== s.h) await sharp(png).resize(s.w, s.h, { fit: "cover", position: "top" }).toFile(png + ".tmp") && fs.renameSync(png + ".tmp", png);
  process.stdout.write(".");
}
console.log(`\n${shots.length} grafik w ${OUT}`);

// arkusz podglądowy
const thumbs = [];
for (const s of shots) {
  const t = await sharp(path.join(OUT, s.file)).resize({ height: 300, width: 520, fit: "inside" }).png().toBuffer();
  const m = await sharp(t).metadata();
  thumbs.push({ t, w: m.width, h: m.height });
}
let x = 20, y = 20, rowH = 0;
const comp = [];
const W = 2200;
for (const th of thumbs) {
  if (x + th.w > W - 20) { x = 20; y += rowH + 20; rowH = 0; }
  comp.push({ input: th.t, left: x, top: y });
  x += th.w + 20; rowH = Math.max(rowH, th.h);
}
await sharp({ create: { width: W, height: y + rowH + 20, channels: 3, background: "#dfe7ea" } }).composite(comp).png().toFile(path.join(OUT, "podglad-pakietu.png"));
console.log("podgląd: brand/social/podglad-pakietu.png");
