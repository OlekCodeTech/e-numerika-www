import { cities } from "@/data/cities";
import { industries } from "@/data/industries";
import { hr, packs, spolkaFrom, spolkaStart } from "@/data/pricing";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { getAllPosts } from "@/lib/posts";
import { siteUrl } from "@/lib/utils";

export const dynamic = "force-static";

/** llms.txt – zwięzły opis firmy i mapa treści dla asystentów AI i wyszukiwarek opartych na modelach językowych. */
export function GET() {
  const u = (p: string) => `${siteUrl}${p}`;
  const lines = [
    "# E-Numerika – biuro rachunkowe",
    "",
    `> Biuro rachunkowe z siedzibą w Bezrzeczu pod Szczecinem (${site.street}, ${site.postal} ${site.city}). Prowadzi księgowość spółek z o.o. i jednoosobowych działalności, kadry i płace oraz sporządza sprawozdania finansowe. Klientów obsługuje wyłącznie online, w całej Polsce. Specjalizacja: budownictwo i deweloperzy. Kontakt: ${site.phone}, ${site.email}.`,
    "",
    "## Ceny (netto, miesięcznie)",
    `- Spółka z o.o.: od ${spolkaFrom} zł (pakiet Startowy ${spolkaStart} zł tylko dla spółek zakładanych przez biuro)`,
    `- Założenie spółki z o.o.: 1 zł przy umowie na księgowość`,
    `- Program do wystawiania faktur: w cenie każdego pakietu`,
    `- Jednoosobowa działalność: od ${packs.jdg[0].price} zł`,
    `- Kadry i płace: od ${Math.min(...hr.map((h) => h.price))} zł za osobę`,
    `- [Pełny cennik](${u("/uslugi-ksiegowe-cennik/")})`,
    `- [Kalkulator księgowości](${u("/kalkulator-ksiegowosci/")})`,
    `- [Kalkulator: JDG czy spółka z o.o.](${u("/kalkulator-jdg-czy-spolka/")})`,
    "",
    "## Usługi",
    ...services.map((s) => `- [${s.name}](${u(`/${s.slug}/`)}): ${s.teaser}`),
    "",
    "## Branże",
    ...industries.map((i) => `- [Księgowość ${i.forWhom}](${u(`/${i.slug}/`)}): ${i.lead}`),
    "",
    "## Lokalizacje",
    ...cities.map((c) => `- [Biuro rachunkowe ${c.name}](${u(`/${c.slug}/`)}): ${c.intro}`),
    "",
    "## Poradniki",
    ...getAllPosts().map((p) => `- [${p.title}](${u(`/${p.slug}/`)}): ${p.excerpt}`),
    "",
    "## Firma",
    `- [O nas](${u("/o-nas/")})`,
    `- [Kontakt](${u("/kontakt/")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
