// Audyt SEO statycznego builda (out/): tytuły, opisy, H1, liczba słów, linki wewnętrzne, alt, dane strukturalne.
// Uruchomienie: npx next build && node scripts/seo-audit.mjs
import fs from "node:fs";
import path from "node:path";
const pages = [];
const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) { if (!["_next", "images", "brand", "api"].includes(f.name)) walk(p); } else if (f.name === "index.html") pages.push(p); } };
walk("out");
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ");
const inbound = {}; const rows = [];
for (const p of pages) {
  const html = fs.readFileSync(p, "utf8");
  const url = "/" + path.relative("out", path.dirname(p)).split(path.sep).join("/") + "/";
  const u = url === "/./" ? "/" : url;
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const h1 = [...main.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => strip(m[1]).trim());
  const words = strip(main).split(/\s+/).filter((w) => w.length > 1).length;
  const links = [...new Set([...main.matchAll(/href="(\/[^"#]*)"/g)].map((m) => m[1]))].filter((l) => !l.startsWith("/_next"));
  for (const l of links) (inbound[l] ??= new Set()).add(u);
  const noAlt = [...main.matchAll(/<img[^>]*>/g)].filter((m) => !/alt="[^"]+"/.test(m[0]) && !/aria-hidden/.test(m[0])).length;
  const types = [...html.matchAll(/"@type":"([A-Za-z]+)"/g)].map((m) => m[1]);
  rows.push({ u, t: title.replace(/&amp;/g, "&").length, d: desc.length, h1: h1.length, words, out: links.length, noAlt, types: [...new Set(types)].filter((t) => !["PostalAddress", "City", "Country", "ListItem", "Question", "Answer", "Offer"].includes(t)).join(","), title, canon: /rel="canonical"/.test(html) });
}
for (const r of rows.sort((a, b) => a.u.localeCompare(b.u))) console.log(`${r.u.padEnd(64)} T${String(r.t).padStart(3)} D${String(r.d).padStart(3)} H1:${r.h1} w${String(r.words).padStart(5)} out${String(r.out).padStart(3)} in${String(inbound[r.u]?.size ?? 0).padStart(3)} alt-${r.noAlt} ${r.canon ? "" : "NO-CANON "}${r.types}`);
console.log("\nTytuły:"); for (const r of rows) console.log(" ", r.u, "→", r.title);
