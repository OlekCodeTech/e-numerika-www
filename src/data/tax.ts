/**
 * Parametry i wzory kalkulatora formy opodatkowania (JDG).
 * Wszystkie liczby zależne od roku są w TAX – co roku wystarczy podmienić ten obiekt.
 * Źródła: ustawa o PIT, ustawa o zryczałtowanym podatku, komunikaty ZUS na 2026 r.
 */
export const TAX = {
  year: 2026,
  /** skala podatkowa */
  scale: { threshold: 120_000, low: 0.12, high: 0.32, reduction: 3_600 },
  flat: 0.19,
  /** danina solidarnościowa: 4% nadwyżki dochodu ponad 1 mln zł (skala i liniowy) */
  solidarity: { threshold: 1_000_000, rate: 0.04 },
  health: {
    scaleRate: 0.09,
    flatRate: 0.049,
    /** minimalna miesięczna składka na skali i podatku liniowym (9% minimalnego wynagrodzenia) */
    minMonthly: 432.54,
    /** roczny limit odliczenia składki zdrowotnej na podatku liniowym */
    flatDeductionLimit: 14_100,
    /** ryczałt: miesięczna składka zależna od rocznego przychodu */
    lump: [
      { upTo: 60_000, monthly: 498.35 },
      { upTo: 300_000, monthly: 830.58 },
      { upTo: Infinity, monthly: 1_495.04 },
    ],
    /** część składki zdrowotnej odliczana od przychodu na ryczałcie */
    lumpDeductShare: 0.5,
  },
  /** miesięczne składki społeczne z dobrowolnym chorobowym (pełny ZUS zawiera Fundusz Pracy) */
  zus: { full: 1_926.76, preferential: 456.19, start: 0 },
  /** ryczałt 8,5% obowiązuje do 100 000 zł przychodu, powyżej 12,5% */
  lumpSplit: { limit: 100_000, above: 0.125 },
} as const;

export type ZusKind = keyof typeof TAX.zus;

export const zusOptions: { id: ZusKind; label: string; hint: string }[] = [
  { id: "full", label: "Pełny ZUS", hint: `${fmt(TAX.zus.full)} zł / mies.` },
  { id: "preferential", label: "Preferencyjny", hint: `${fmt(TAX.zus.preferential)} zł / mies., pierwsze 24 miesiące` },
  { id: "start", label: "Ulga na start", hint: "bez składek społecznych, pierwsze 6 miesięcy" },
];

export const lumpRates: { rate: number; label: string }[] = [
  { rate: 0.17, label: "17% – wolne zawody" },
  { rate: 0.15, label: "15% – m.in. doradztwo, reklama, pośrednictwo" },
  { rate: 0.14, label: "14% – m.in. usługi medyczne, architekci, inżynierowie" },
  { rate: 0.12, label: "12% – m.in. programowanie i usługi IT" },
  { rate: 0.1, label: "10% – obrót nieruchomościami" },
  { rate: 0.085, label: "8,5% – większość usług (powyżej 100 tys. zł: 12,5%)" },
  { rate: 0.055, label: "5,5% – produkcja, budownictwo, transport" },
  { rate: 0.03, label: "3% – handel, gastronomia" },
];

function fmt(n: number) {
  return n.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export type FormId = "skala" | "liniowy" | "ryczalt";
export type FormResult = {
  id: FormId;
  name: string;
  /** roczne kwoty */
  tax: number;
  health: number;
  social: number;
  burden: number;
  net: number;
};

const pos = (n: number) => Math.max(0, n);

/** Roczne obciążenia i kwota „na rękę” dla trzech form opodatkowania. Kwoty wejściowe roczne, netto (bez VAT). */
export function compareForms({ revenue, costs, zus, lumpRate }: { revenue: number; costs: number; zus: ZusKind; lumpRate: number }): FormResult[] {
  const social = TAX.zus[zus] * 12;
  const minHealth = TAX.health.minMonthly * 12;
  const income = pos(revenue - costs - social);
  const solidarity = (base: number) => pos(base - TAX.solidarity.threshold) * TAX.solidarity.rate;

  // skala podatkowa: 12% / 32%, kwota zmniejszająca podatek, zdrowotna 9% bez odliczenia
  const sBase = Math.round(income);
  const sTax = Math.round(pos(Math.min(sBase, TAX.scale.threshold) * TAX.scale.low - TAX.scale.reduction) + pos(sBase - TAX.scale.threshold) * TAX.scale.high + solidarity(sBase));
  const sHealth = Math.max(income * TAX.health.scaleRate, minHealth);

  // podatek liniowy: 19%, zdrowotna 4,9% odliczana do limitu
  const lHealth = Math.max(income * TAX.health.flatRate, minHealth);
  const lBase = Math.round(pos(income - Math.min(lHealth, TAX.health.flatDeductionLimit)));
  const lTax = Math.round(lBase * TAX.flat + solidarity(lBase));

  // ryczałt: podatek od przychodu, zdrowotna w trzech progach, połowa odliczana od przychodu
  const rRevenue = pos(revenue - social);
  const rHealth = TAX.health.lump.find((t) => rRevenue <= t.upTo)!.monthly * 12;
  const rBase = Math.round(pos(rRevenue - rHealth * TAX.health.lumpDeductShare));
  const rTax = Math.round(lumpRate === 0.085 ? Math.min(rBase, TAX.lumpSplit.limit) * 0.085 + pos(rBase - TAX.lumpSplit.limit) * TAX.lumpSplit.above : rBase * lumpRate);

  const row = (id: FormId, name: string, tax: number, health: number): FormResult => {
    const burden = tax + health + social;
    return { id, name, tax, health, social, burden, net: revenue - costs - burden };
  };
  return [row("skala", "Skala podatkowa", sTax, sHealth), row("liniowy", "Podatek liniowy", lTax, lHealth), row("ryczalt", "Ryczałt", rTax, rHealth)];
}
