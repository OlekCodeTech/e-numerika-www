// Stopki e-mail E-Numerika (HTML do wklejenia w Gmailu / Outlooku / Thunderbirdzie).
// Uruchomienie: node scripts/gen-stopki.mjs
// Logo jest ładowane z internetu. Po wdrożeniu strony na e-numerika.pl uruchom ponownie z:
//   STOPKA_LOGO=https://e-numerika.pl/brand/png/stopka-logo.png node scripts/gen-stopki.mjs
import fs from "node:fs";
import sharp from "sharp";
import { logoH } from "./lib/brand.mjs";

const LOGO = process.env.STOPKA_LOGO || "https://e-numerika.pl/brand/png/stopka-logo.png";
const SOCIAL = [["Facebook", "https://www.facebook.com/profile.php?id=61576199893195"], ["Instagram", "https://www.instagram.com/enumerika_biurorachunkowe"]];
const people = [
  { file: "kornelia-olek", name: "Kornelia Olek", role: "Founder of E-Numerika", email: "kornelia.olek@e-numerika.pl", phone: "+48 690 044 020" },
  { file: "lubomira-korzeniewska", name: "Lubomira Korzeniewska", role: "Founder of E-Numerika", email: "lubomira.korzeniewska@e-numerika.pl", phone: "+48 666 665 612" },
  { file: "biuro", name: "Biuro rachunkowe E-Numerika", role: "", email: "biuro@e-numerika.pl", phone: "+48 666 665 612" },
];

// logo do stopki: 2× większe niż wyświetlane (ostre na ekranach HiDPI), białe tło pod tryb ciemny
const lg = logoH("kolor", { tagline: false, bg: "#ffffff" });
await sharp(Buffer.from(lg.svg), { density: 600 }).resize({ width: 360 }).png().toFile("public/brand/png/stopka-logo.png");
const logoH_px = Math.round((180 * lg.h) / lg.w);

const F = "font-family:Arial,Helvetica,sans-serif;";
const sig = (p) => `<table cellpadding="0" cellspacing="0" border="0" style="${F}color:#4a585b;font-size:13px;line-height:1.5;">
  <tr>
    <td style="padding:0 0 10px 0;">
      <div style="${F}font-size:16px;font-weight:bold;color:#003366;line-height:1.3;">${p.name}</div>
      ${p.role ? `<div style="${F}font-size:13px;color:#0f6b78;">${p.role}</div>` : ""}
    </td>
  </tr>
  <tr>
    <td style="border-top:2px solid #0f6b78;padding:12px 0 0 0;">
      <a href="https://e-numerika.pl" style="text-decoration:none;"><img src="${LOGO}" width="180" height="${logoH_px}" alt="E-Numerika – biuro rachunkowe" style="display:block;border:0;"></a>
    </td>
  </tr>
  <tr>
    <td style="padding:10px 0 0 0;${F}font-size:13px;color:#4a585b;line-height:1.6;">
      tel. <a href="tel:${p.phone.replace(/\s/g, "")}" style="color:#003366;text-decoration:none;font-weight:bold;">${p.phone}</a><br>
      <a href="mailto:${p.email}" style="color:#003366;text-decoration:none;">${p.email}</a> &nbsp;·&nbsp; <a href="https://e-numerika.pl" style="color:#0f6b78;text-decoration:none;font-weight:bold;">e-numerika.pl</a><br>
      <span style="color:#6b7a7d;">ul. Korzenna 23, 72-003 Bezrzecze &nbsp;·&nbsp; NIP 8513329867</span>
    </td>
  </tr>
  <tr>
    <td style="padding:10px 0 0 0;">
      ${SOCIAL.map(([n, u]) => `<a href="${u}" style="${F}display:inline-block;font-size:12px;font-weight:bold;color:#003366;text-decoration:none;background:#dceef0;border-radius:20px;padding:4px 12px;margin-right:6px;">${n}</a>`).join("")}
    </td>
  </tr>
</table>`;

fs.mkdirSync("brand/stopki", { recursive: true });
for (const p of people) fs.writeFileSync(`brand/stopki/${p.file}.html`, `<!doctype html><html lang="pl"><head><meta charset="utf-8"><title>Stopka – ${p.name}</title></head><body style="margin:24px;background:#ffffff;">\n${sig(p)}\n</body></html>\n`);

fs.writeFileSync("brand/stopki/podglad.html", `<!doctype html><html lang="pl"><head><meta charset="utf-8"><title>Stopki e-mail E-Numerika</title></head><body style="margin:0;background:#f6faf9;font-family:Arial,sans-serif;color:#0a2233;">
<div style="max-width:760px;margin:0 auto;padding:32px 24px;">
<h1 style="font-size:22px;color:#003366;">Stopki e-mail E-Numerika</h1>
<p style="font-size:14px;color:#4a585b;line-height:1.6;">Zaznacz myszą całą stopkę w białej ramce, skopiuj (Ctrl+C) i wklej w ustawieniach podpisu w programie pocztowym.</p>
${people.map((p) => `<h2 style="font-size:15px;margin:28px 0 8px;color:#0f6b78;">${p.name}</h2><div style="background:#fff;border:1px solid #d5e2e4;border-radius:12px;padding:24px;">${sig(p)}</div>`).join("\n")}
</div></body></html>\n`);

fs.writeFileSync("brand/stopki/INSTRUKCJA.md", `# Stopki e-mail E-Numerika – jak ustawić w Outlooku

Pliki: po jednym HTML na osobę oraz \`podglad.html\` ze wszystkimi stopkami. Logo wczytuje się z ${LOGO}.

## Skopiowanie stopki
1. Otwórz \`podglad.html\` w przeglądarce (Edge lub Chrome).
2. Zaznacz myszą całą swoją stopkę w białej ramce – od imienia do przycisków Facebook / Instagram.
3. Skopiuj (Ctrl+C).

## Nowy Outlook dla Windows i Outlook w przeglądarce (outlook.office.com)
1. Ustawienia (koło zębate w prawym górnym rogu) → Konta → Podpisy.
2. „+ Nowy podpis”, wpisz nazwę, np. „E-Numerika”.
3. Wklej stopkę (Ctrl+V) w pole edycji.
4. Niżej wybierz ją jako domyślną dla nowych wiadomości oraz dla odpowiedzi i przekazywanych.
5. Zapisz.

## Klasyczny Outlook dla Windows (Microsoft 365 / Office)
1. Plik → Opcje → Poczta → przycisk „Podpisy…”.
2. „Nowy”, wpisz nazwę, wklej stopkę w dolne pole.
3. Po prawej wybierz konto e-mail i ustaw podpis dla „Nowe wiadomości” oraz „Odpowiedzi/przekazywanie dalej”.
4. OK.

## Outlook na Macu
Outlook → Ustawienia → Podpisy → „+” → wklej stopkę → zamknij okno; domyślny podpis wybierzesz w tym samym oknie.

## Outlook na telefonie
Ustawienia → wybierz konto → Podpis. Aplikacja mobilna obsługuje tylko prosty tekst, dlatego wklej tam wersję tekstową:

Imię Nazwisko
Founder of E-Numerika
tel. +48 … | e-mail … | e-numerika.pl

## Gdyby logo się nie wyświetlało
Outlook czasem blokuje obrazy z internetu w podglądzie. U odbiorcy logo pojawi się po kliknięciu „Pobierz obrazy” albo automatycznie, jeśli nadawca jest zaufany. Nie wklejaj logo jako załącznika – wtedy każda wiadomość będzie miała plik w załącznikach.

## Zmiana danych
Imię, stanowisko, telefon i e-mail każdej osoby są w \`scripts/gen-stopki.mjs\` (lista \`people\`).
`);
console.log("stopki:", people.map((p) => p.file).join(", "));
