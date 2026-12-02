"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Info, Trophy } from "lucide-react";
import { QUOTE_KEY } from "@/components/Calculator";
import { TAX, compareForms, lumpRates, zusOptions, type ZusKind } from "@/data/tax";
import { zl } from "@/data/pricing";
import { cn } from "@/lib/utils";

const clamp = (v: number, max: number) => Math.min(max, Math.max(0, Math.round(v) || 0));

function Money({ id, label, hint, value, onChange, max, step }: { id: string; label: string; hint: string; value: number; onChange: (v: number) => void; max: number; step: number }) {
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
          {label}
        </label>
        <span className="flex items-center gap-2">
          <input type="number" inputMode="numeric" min={0} max={max} step={step} value={value} onChange={(e) => onChange(clamp(Number(e.target.value), max))} aria-label={label} className="tnum w-32 rounded-xl border border-line bg-paper px-3 py-2 text-right text-lg font-semibold text-ink" />
          <span className="text-muted">zł</span>
        </span>
      </div>
      <input id={id} type="range" min={0} max={Math.min(max, 60_000)} step={step} value={Math.min(value, 60_000)} onChange={(e) => onChange(Number(e.target.value))} className="mt-4 w-full" />
      <p className="mt-1.5 text-sm text-muted">{hint}</p>
    </div>
  );
}

/** Kalkulator formy opodatkowania JDG: skala, podatek liniowy, ryczałt. Wzory i stawki w src/data/tax.ts. */
export default function TaxFormCalculator() {
  const router = useRouter();
  const [revenue, setRevenue] = useState(15_000);
  const [costs, setCosts] = useState(2_500);
  const [zus, setZus] = useState<ZusKind>("full");
  const [lumpRate, setLumpRate] = useState(0.12);

  const results = useMemo(() => compareForms({ revenue: revenue * 12, costs: costs * 12, zus, lumpRate }), [revenue, costs, zus, lumpRate]);
  const best = results.reduce((a, b) => (b.net > a.net ? b : a));
  const worst = results.reduce((a, b) => (b.net < a.net ? b : a));
  const rateLabel = lumpRates.find((r) => r.rate === lumpRate)!.label.split(" – ")[0];

  const send = () => {
    const lines = [
      "Dzień dobry, proszę o sprawdzenie, która forma opodatkowania będzie dla mnie najkorzystniejsza.",
      "",
      `Dane z kalkulatora (${TAX.year}):`,
      `– przychód miesięcznie: ${zl(revenue)} netto`,
      `– koszty miesięcznie: ${zl(costs)}`,
      `– ZUS: ${zusOptions.find((z) => z.id === zus)!.label}`,
      `– stawka ryczałtu: ${rateLabel}`,
      ...results.map((r) => `– ${r.name}: na rękę ok. ${zl(r.net / 12)} / mies.`),
    ];
    try {
      sessionStorage.setItem(QUOTE_KEY, lines.join("\n"));
    } catch {}
    router.push("/kontakt/#formularz");
  };

  return (
    <div className="overflow-hidden rounded-[2rem] border border-line bg-card shadow-[0_30px_80px_-50px_rgba(0,51,102,0.55)]">
      <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-8">
          <Money id="tax-rev" label="1. Przychód miesięcznie" hint="Kwota netto, bez VAT. Suwak do 60 000 zł, wyższą kwotę wpisz w polu." value={revenue} onChange={setRevenue} max={500_000} step={500} />
          <Money id="tax-cost" label="2. Koszty miesięcznie" hint="Koszty firmy bez składek ZUS: paliwo, leasing, biuro, sprzęt, usługi." value={costs} onChange={setCosts} max={500_000} step={100} />
        </div>
        <div className="space-y-8">
          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">3. Składki ZUS</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {zusOptions.map((z) => (
                <button key={z.id} type="button" onClick={() => setZus(z.id)} aria-pressed={zus === z.id} className={cn("rounded-2xl border px-4 py-3 text-left transition-colors", zus === z.id ? "border-navy bg-navy text-white" : "border-line bg-paper text-ink hover:bg-white")}>
                  <span className="block font-semibold">{z.label}</span>
                  <span className={cn("mt-0.5 block text-xs", zus === z.id ? "text-white/75" : "text-muted")}>{z.hint}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="tax-lump" className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              4. Stawka ryczałtu dla Twojej działalności
            </label>
            <select id="tax-lump" value={lumpRate} onChange={(e) => setLumpRate(Number(e.target.value))} className="mt-3 w-full rounded-xl border border-line bg-paper px-4 py-3 font-medium text-ink">
              {lumpRates.map((r) => (
                <option key={r.rate} value={r.rate}>
                  {r.label}
                </option>
              ))}
            </select>
            <p className="mt-2 flex gap-2 text-sm text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              Stawka zależy od rodzaju usług, a nie od wyboru przedsiębiorcy. Jeśli nie masz pewności, zapytaj nas.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-px border-t border-line bg-line lg:grid-cols-3" aria-live="polite">
        {results.map((r) => {
          const win = r.id === best.id;
          return (
            <div key={r.id} className={cn("relative p-6 sm:p-8", win ? "on-dark bg-navy text-white" : "bg-card")}>
              <div className="flex items-center justify-between gap-3">
                <p className={cn("font-display text-xl font-bold", win ? "text-white" : "text-ink")}>
                  {r.name}
                  {r.id === "ryczalt" && <span className={cn("ml-2 text-base font-medium", win ? "text-white/70" : "text-muted")}>{rateLabel}</span>}
                </p>
                {win && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky px-3 py-1 text-xs font-bold text-navy">
                    <Trophy className="h-3.5 w-3.5" aria-hidden />
                    Najkorzystniej
                  </span>
                )}
              </div>
              <p className={cn("mt-5 text-sm", win ? "text-white/70" : "text-muted")}>Zostaje na rękę miesięcznie</p>
              <p className={cn("tnum mt-1 font-display text-[2.6rem] font-extrabold leading-none tracking-tight", win ? "text-white" : "text-navy")}>{zl(r.net / 12)}</p>
              <dl className={cn("tnum mt-6 space-y-2 text-[0.95rem]", win ? "text-white/80" : "text-body")}>
                {(
                  [
                    ["Podatek dochodowy", r.tax],
                    ["Składka zdrowotna", r.health],
                    ["ZUS społeczne", r.social],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt>{k}</dt>
                    <dd className={cn("font-semibold", win ? "text-white" : "text-ink")}>{zl(v / 12)}</dd>
                  </div>
                ))}
                <div className={cn("flex justify-between gap-4 border-t pt-2", win ? "border-white/20" : "border-line")}>
                  <dt className="font-semibold">Razem obciążenia</dt>
                  <dd className={cn("font-bold", win ? "text-sky" : "text-ink")}>{zl(r.burden / 12)}</dd>
                </div>
              </dl>
              <p className={cn("tnum mt-4 text-sm", win ? "text-white/65" : "text-muted")}>Rocznie na rękę: {zl(r.net)}</p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col items-start justify-between gap-5 border-t border-line bg-paper-2/60 p-6 sm:p-8 lg:flex-row lg:items-center">
        <p className="text-lg text-ink">
          {best.net - worst.net >= 1 ? (
            <>
              <strong>{best.name}</strong> zostawia Ci o <strong className="tnum text-teal">{zl(best.net - worst.net)}</strong> rocznie więcej niż {worst.name.toLowerCase()}.
            </>
          ) : (
            <>Przy tych danych wszystkie formy wychodzą podobnie.</>
          )}{" "}
          <span className="text-muted">Stawki i składki na {TAX.year} r.</span>
        </p>
        <button type="button" onClick={send} className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-6 py-4 font-semibold text-white transition-colors hover:bg-navy-2">
          Sprawdźcie to dla mojej firmy
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
