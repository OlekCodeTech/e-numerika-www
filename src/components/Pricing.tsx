"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { companySetup, packIncludes, packs, spolkaStart, type EntityKind } from "@/data/pricing";
import { cn } from "@/lib/utils";

type Tab = EntityKind | "zalozenie";
/** Adres karty „Założenie spółki” – link z innych stron: /uslugi-ksiegowe-cennik/#spolka-za-1-zl */
export const SETUP_HASH = "spolka-za-1-zl";

const tabs: [Tab, string][] = [
  ["spolka", "Pakiety dla spółek"],
  ["zalozenie", "Założenie spółki za 1 zł"],
  ["jdg", "Pakiety dla JDG"],
];

function SetupPanel() {
  return (
    <div className="on-dark grid gap-10 rounded-[2rem] bg-navy p-8 text-white sm:p-12 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
      <div>
        <p className="eyebrow on-dark">Zakładanie spółek</p>
        <h3 className="mt-4 text-[2rem] text-white sm:text-[2.5rem]">Założenie spółki z o.o.</h3>
        <p className="tnum mt-6 flex items-baseline gap-2">
          <span className="font-display text-[5rem] font-extrabold leading-none tracking-tight text-sky">{companySetup.price} zł</span>
          <span className="text-white/70">netto</span>
        </p>
        <p className="mt-4 text-white/80">
          Cena obowiązuje {companySetup.condition}. Po rejestracji spółka może korzystać z pakietu Startowego za {spolkaStart} zł netto miesięcznie, dostępnego wyłącznie dla spółek, które zakładamy.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/kontakt/#formularz" className="inline-flex items-center justify-center rounded-full bg-sky px-6 py-3.5 font-semibold text-navy transition-colors hover:bg-sky-2">
            Zakładam spółkę
          </Link>
          <Link href="/zakladanie-spolek-z-oo/" className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:border-sky hover:text-sky">
            Jak to przebiega
          </Link>
        </div>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sky">W cenie 1 zł</p>
          <ul className="mt-4 space-y-2.5 text-[0.97rem] text-white/90">
            {companySetup.includes.map((i) => (
              <li key={i} className="flex gap-2">
                <Check className="mt-1 h-4 w-4 shrink-0 text-sky" strokeWidth={3} aria-hidden />
                {i}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sky">Płatne osobno do urzędów</p>
          <ul className="mt-4 space-y-2.5 text-[0.97rem] text-white/75">
            {companySetup.excludes.map((i) => (
              <li key={i} className="flex gap-2">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Pricing() {
  const [tab, setTab] = useState<Tab>("spolka");

  useEffect(() => {
    const open = () => {
      if (window.location.hash === `#${SETUP_HASH}`) {
        setTab("zalozenie");
        document.getElementById(SETUP_HASH)?.scrollIntoView({ block: "start" });
      }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  return (
    <div id={SETUP_HASH} className="scroll-mt-28">
      <div role="tablist" aria-label="Cennik" className="mx-auto grid w-full max-w-2xl gap-2 rounded-[1.75rem] border border-line bg-white p-1.5 sm:grid-cols-3 sm:rounded-full">
        {tabs.map(([id, label]) => (
          <button key={id} role="tab" type="button" aria-selected={tab === id} onClick={() => setTab(id)} className={cn("rounded-full px-4 py-3 text-[0.95rem] font-semibold transition-colors", tab === id ? (id === "zalozenie" ? "bg-teal text-white" : "bg-navy text-white") : "text-ink hover:bg-paper")}>
            {label}
          </button>
        ))}
      </div>

      <div role="tabpanel" hidden={tab !== "zalozenie"} className="mt-10">
        <SetupPanel />
      </div>

      {(Object.keys(packs) as EntityKind[]).map((k) => (
        <div key={k} role="tabpanel" hidden={k !== tab} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {packs[k].map((p) => (
            <div key={p.id} className={cn("relative flex flex-col rounded-[1.75rem] border p-6", p.featured ? "border-navy bg-navy text-white shadow-[0_30px_60px_-40px_rgba(0,51,102,0.9)]" : "border-line bg-card")}>
              {p.featured && <span className="absolute -top-3 left-6 rounded-full bg-sky px-3 py-1 text-xs font-semibold text-navy">Najczęściej wybierany</span>}
              {p.onlyFounded && <span className="absolute -top-3 left-6 rounded-full bg-teal px-3 py-1 text-xs font-semibold text-white">Tylko gdy zakładamy spółkę</span>}
              <h3 className={cn("text-xl", p.featured && "text-white")}>Pakiet {p.name}</h3>
              <p className={cn("mt-1 min-h-10 text-sm", p.featured ? "text-white/70" : "text-muted")}>{p.tagline}</p>
              <p className="tnum mt-5 flex items-baseline gap-1.5">
                <span className={cn("font-display text-[2.6rem] font-semibold leading-none tracking-tight", p.featured ? "text-sky" : "text-ink")}>{p.price}</span>
                <span className={cn("text-sm", p.featured ? "text-white/70" : "text-muted")}>zł netto / mies.</span>
              </p>
              <p className={cn("mt-4 rounded-xl px-3 py-2 text-sm font-semibold", p.featured ? "bg-white/10 text-white" : "bg-mint text-navy")}>
                {p.limit ? `do ${p.limit} dokumentów` : "powyżej 90 dokumentów"}
              </p>
              <ul className={cn("mt-5 flex-1 space-y-2.5 text-sm", p.featured ? "text-white/85" : "text-body")}>
                {[...packIncludes, p.limit ? `Każdy dokument ponad limit: ${p.extra} zł netto` : "Zakres i limit ustalamy indywidualnie"].map((i) => (
                  <li key={i} className="flex gap-2">
                    <Check className={cn("mt-0.5 h-4 w-4 shrink-0", p.featured ? "text-sky" : "text-teal")} strokeWidth={3} aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
              {p.onlyFounded && (
                <p className="mt-5 rounded-xl border border-teal/40 bg-paper-2 px-3 py-2.5 text-sm text-ink">
                  Pakiet dostępny wyłącznie dla spółek, które{" "}
                  <button type="button" onClick={() => setTab("zalozenie")} className="font-semibold text-navy underline">
                    zakładamy za 1 zł
                  </button>
                  .
                </p>
              )}
              <Link href="/kontakt/#formularz" className={cn("mt-6 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors", p.featured ? "bg-sky text-navy hover:bg-sky-2" : "border border-navy/25 text-navy hover:bg-navy hover:text-white")}>
                Wybieram pakiet
              </Link>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
