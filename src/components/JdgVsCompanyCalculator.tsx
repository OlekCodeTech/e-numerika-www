"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Info, Trophy } from "lucide-react";
import { QUOTE_KEY } from "@/components/Calculator";
import { companySetup, zl } from "@/data/pricing";
import { TAX, compareJdgCompany, lumpRates } from "@/data/tax";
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
      <input id={id} type="range" min={0} max={Math.min(max, 100_000)} step={step} value={Math.min(value, 100_000)} onChange={(e) => onChange(Number(e.target.value))} className="mt-4 w-full" />
      <p className="mt-1.5 text-sm text-muted">{hint}</p>
    </div>
  );
}

const perks = ["Nie odpowiadasz za długi firmy prywatnym majątkiem", "CIT 9% od zysku małej spółki", "Zysk zostawiony w spółce: tylko 9% podatku", "Przy dwóch wspólnikach bez ZUS z tytułu udziałów", `Założenie spółki u nas za ${companySetup.price} zł`];

/** Kalkulator „JDG czy spółka z o.o.” – wzory w src/data/tax.ts (compareJdgCompany). */
export default function JdgVsCompanyCalculator() {
  const router = useRouter();
  const [revenue, setRevenue] = useState(25_000);
  const [costs, setCosts] = useState(5_000);
  const [partners, setPartners] = useState<1 | 2>(2);
  const [retain, setRetain] = useState(0);
  const [lumpRate, setLumpRate] = useState(0.12);

  const r = useMemo(() => compareJdgCompany({ revenue: revenue * 12, costs: costs * 12, lumpRate, partners, retain: retain / 100 }), [revenue, costs, lumpRate, partners, retain]);
  const c = r.company;
  const diff = c.total - r.jdg.net;
  const companyWins = diff >= 0;

  const send = () => {
    const lines = [
      "Dzień dobry, chcę porozmawiać o założeniu spółki z o.o. i prowadzeniu jej księgowości.",
      "",
      `Dane z kalkulatora JDG czy spółka (${TAX.year}):`,
      `– przychód miesięcznie: ${zl(revenue)} netto`,
      `– koszty miesięcznie: ${zl(costs)}`,
      `– wspólnicy: ${partners === 1 ? "jeden" : "dwóch lub więcej"}`,
      `– zysk zostawiany w spółce: ${retain}%`,
      `– JDG (${r.jdg.name.toLowerCase()}): ok. ${zl(r.jdg.net / 12)} / mies.`,
      `– spółka z o.o.: ok. ${zl(c.total / 12)} / mies.`,
    ];
    try {
      sessionStorage.setItem(QUOTE_KEY, lines.join("\n"));
    } catch {}
    router.push("/kontakt/#formularz");
  };

  const row = (k: string, v: number, strong?: boolean, light?: boolean) => (
    <div key={k} className={cn("flex justify-between gap-4", strong && cn("border-t pt-2", light ? "border-white/20" : "border-line"))}>
      <dt className={strong ? "font-semibold" : undefined}>{k}</dt>
      <dd className={cn("font-semibold", light ? "text-white" : "text-ink")}>{zl(v / 12)}</dd>
    </div>
  );

  return (
    <div className="overflow-hidden rounded-[2rem] border border-line bg-card shadow-[0_30px_80px_-50px_rgba(0,51,102,0.55)]">
      <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-8">
          <Money id="cmp-rev" label="1. Przychód miesięcznie" hint="Kwota netto, bez VAT. Suwak do 100 000 zł, wyższą kwotę wpisz w polu." value={revenue} onChange={setRevenue} max={2_000_000} step={1_000} />
          <Money id="cmp-cost" label="2. Koszty miesięcznie" hint="Koszty firmy bez składek ZUS właściciela: materiały, paliwo, leasing, podwykonawcy." value={costs} onChange={setCosts} max={2_000_000} step={500} />
        </div>
        <div className="space-y-8">
          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">3. Wspólnicy spółki</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 rounded-full bg-paper p-1.5">
              {(
                [
                  [2, "Dwóch lub więcej"],
                  [1, "Jeden wspólnik"],
                ] as const
              ).map(([id, label]) => (
                <button key={id} type="button" onClick={() => setPartners(id)} aria-pressed={partners === id} className={cn("rounded-full px-4 py-3 text-[0.95rem] font-semibold transition-colors", partners === id ? "bg-navy text-white" : "text-ink hover:bg-white")}>
                  {label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted">{partners === 2 ? "Wspólnicy nie płacą ZUS z tytułu samych udziałów." : "Jedyny wspólnik płaci pełny ZUS i składkę zdrowotną, jak przy JDG."}</p>
          </fieldset>
          <div>
            <div className="flex items-end justify-between gap-4">
              <label htmlFor="cmp-ret" className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                4. Zysk zostawiany w spółce
              </label>
              <span className="tnum text-lg font-semibold text-ink">{retain}%</span>
            </div>
            <input id="cmp-ret" type="range" min={0} max={100} step={10} value={retain} onChange={(e) => setRetain(Number(e.target.value))} className="mt-4 w-full" />
            <p className="mt-1.5 text-sm text-muted">Pieniądze na rozwój, sprzęt czy rezerwę. Od zysku, którego nie wypłacasz, płacisz tylko CIT.</p>
          </div>
          <div>
            <label htmlFor="cmp-lump" className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              5. Stawka ryczałtu, gdyby to była JDG
            </label>
            <select id="cmp-lump" value={lumpRate} onChange={(e) => setLumpRate(Number(e.target.value))} className="mt-3 w-full rounded-xl border border-line bg-paper px-4 py-3 font-medium text-ink">
              {lumpRates.map((x) => (
                <option key={x.rate} value={x.rate}>
                  {x.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-px border-t border-line bg-line lg:grid-cols-2" aria-live="polite">
        <div className={cn("p-6 sm:p-8", companyWins ? "bg-card" : "on-dark bg-navy text-white")}>
          <p className={cn("font-display text-xl font-bold", companyWins ? "text-ink" : "text-white")}>
            Jednoosobowa działalność <span className={cn("text-base font-medium", companyWins ? "text-muted" : "text-white/70")}>({r.jdg.name.toLowerCase()})</span>
          </p>
          <p className={cn("mt-5 text-sm", companyWins ? "text-muted" : "text-white/70")}>Zostaje dla Ciebie miesięcznie</p>
          <p className={cn("tnum mt-1 font-display text-[2.6rem] font-extrabold leading-none tracking-tight", companyWins ? "text-navy" : "text-white")}>{zl(r.jdg.net / 12)}</p>
          <dl className={cn("tnum mt-6 space-y-2 text-[0.95rem]", companyWins ? "text-body" : "text-white/80")}>
            {row("Podatek dochodowy", r.jdg.tax, false, !companyWins)}
            {row("Składka zdrowotna", r.jdg.health, false, !companyWins)}
            {row("ZUS społeczne", r.jdg.social, false, !companyWins)}
            {row("Razem obciążenia", r.jdg.burden, true, !companyWins)}
          </dl>
          <p className={cn("mt-4 text-sm", companyWins ? "text-muted" : "text-white/65")}>Najkorzystniejsza z trzech form opodatkowania, pełny ZUS.</p>
        </div>

        <div className={cn("relative p-6 sm:p-8", companyWins ? "on-dark bg-navy text-white" : "bg-card")}>
          <div className="flex items-center justify-between gap-3">
            <p className={cn("font-display text-xl font-bold", companyWins ? "text-white" : "text-ink")}>Spółka z o.o.</p>
            {companyWins && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky px-3 py-1 text-xs font-bold text-navy">
                <Trophy className="h-3.5 w-3.5" aria-hidden />
                Korzystniej
              </span>
            )}
          </div>
          <p className={cn("mt-5 text-sm", companyWins ? "text-white/70" : "text-muted")}>{retain > 0 ? "Zostaje dla wspólników i w spółce miesięcznie" : partners === 2 ? "Zostaje dla wspólników łącznie miesięcznie" : "Zostaje dla Ciebie miesięcznie"}</p>
          <p className={cn("tnum mt-1 font-display text-[2.6rem] font-extrabold leading-none tracking-tight", companyWins ? "text-white" : "text-navy")}>{zl(c.total / 12)}</p>
          <dl className={cn("tnum mt-6 space-y-2 text-[0.95rem]", companyWins ? "text-white/80" : "text-body")}>
            {row(`CIT ${Math.round(c.citRate * 100)}%`, c.cit, false, companyWins)}
            {row("Podatek od dywidendy 19%", c.dividendTax, false, companyWins)}
            {row(partners === 1 ? "ZUS i zdrowotna wspólnika" : "ZUS wspólników", c.social + c.health, false, companyWins)}
            {row("Razem obciążenia", c.burden, true, companyWins)}
          </dl>
          {retain > 0 && <p className={cn("tnum mt-4 text-sm", companyWins ? "text-white/70" : "text-muted")}>W tym w spółce: {zl(c.retained / 12)} / mies., wypłacone: {zl(c.ownerNet / 12)} / mies.</p>}
        </div>
      </div>

      <div className="grid gap-8 border-t border-line bg-paper-2/60 p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <p className="text-lg text-ink">
            {companyWins ? (
              <>
                Spółka z o.o. zostawia Ci o <strong className="tnum text-teal">{zl(diff)}</strong> rocznie więcej niż jednoosobowa działalność.
              </>
            ) : (
              <>
                Przy tych liczbach JDG wychodzi korzystniej o <strong className="tnum">{zl(-diff)}</strong> rocznie. Spółka zyskuje przy wyższym dochodzie, dwóch wspólnikach albo gdy część zysku zostaje w firmie.
              </>
            )}
          </p>
          <ul className="mt-5 grid gap-x-6 gap-y-2 text-[0.97rem] sm:grid-cols-2">
            {perks.map((p) => (
              <li key={p} className="flex gap-2">
                <Check className="mt-1 h-4 w-4 shrink-0 text-teal" strokeWidth={3} aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <button type="button" onClick={send} className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-4 font-semibold text-white transition-colors hover:bg-navy-2">
            Załóż spółkę za {companySetup.price} zł
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </button>
          <p className="flex gap-2 text-sm text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            Wyślemy dane z kalkulatora do formularza. Policzymy też Twoją sytuację dokładnie, z ulgami i kosztami prowadzenia spółki.
          </p>
        </div>
      </div>
    </div>
  );
}
