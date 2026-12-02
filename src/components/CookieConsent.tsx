"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { OPEN_SETTINGS_EVENT, readConsent, saveConsent, type Consent } from "@/lib/consent";
import { cn } from "@/lib/utils";

/** Identyfikator Google Analytics 4 – gdy pusty, żadne skrypty analityczne się nie ładują. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Google Analytics w trybie zgody (Consent Mode v2): skrypt ładuje się dopiero po zgodzie na statystyki. */
function applyConsent(c: Consent) {
  if (!GA_ID) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  const state = (v: boolean) => (v ? "granted" : "denied");
  if (!document.getElementById("ga4")) {
    if (!c.analytics) return;
    window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: state(c.marketing), ad_user_data: state(c.marketing), ad_personalization: state(c.marketing) });
    const s = document.createElement("script");
    s.id = "ga4";
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(s);
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
  } else {
    window.gtag("consent", "update", { analytics_storage: state(c.analytics), ad_storage: state(c.marketing), ad_user_data: state(c.marketing), ad_personalization: state(c.marketing) });
  }
}

function Toggle({ id, label, text, checked, disabled, onChange }: { id: string; label: string; text: string; checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <div className="flex items-start justify-between gap-5 border-t border-line py-4 first:border-t-0">
      <label htmlFor={id} className="cursor-pointer">
        <span className="block font-semibold text-ink">{label}</span>
        <span className="mt-0.5 block text-sm text-muted">{text}</span>
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={cn("relative mt-1 inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-60", checked ? "bg-navy" : "bg-line")}
      >
        <span className={cn("inline-block h-5 w-5 rounded-full bg-white shadow transition-transform", checked ? "translate-x-6" : "translate-x-1")} />
      </button>
    </div>
  );
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (c) {
      setAnalytics(c.analytics);
      setMarketing(c.marketing);
      applyConsent(c);
    } else {
      setOpen(true);
    }
    const reopen = () => {
      const cur = readConsent();
      setAnalytics(cur?.analytics ?? false);
      setMarketing(cur?.marketing ?? false);
      setDetails(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
  }, []);

  const finish = (a: boolean, m: boolean) => {
    applyConsent(saveConsent(a, m));
    setOpen(false);
    setDetails(false);
  };

  if (!open)
    return (
      <button
        type="button"
        onClick={() => {
          const cur = readConsent();
          setAnalytics(cur?.analytics ?? false);
          setMarketing(cur?.marketing ?? false);
          setDetails(true);
          setOpen(true);
        }}
        aria-label="Ustawienia plików cookie"
        title="Ustawienia plików cookie"
        className="group fixed bottom-4 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-navy shadow-[0_12px_30px_-12px_rgba(0,51,102,0.55)] transition-colors hover:bg-navy hover:text-sky sm:bottom-5 sm:left-5"
      >
        <Cookie className="h-6 w-6 transition-transform group-hover:rotate-12" aria-hidden />
      </button>
    );

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="cookie-title" className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[30rem]">
      <div className="max-h-[85vh] overflow-y-auto rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_30px_80px_-30px_rgba(0,51,102,0.55)]">
        <div className="flex items-start justify-between gap-4">
          <p id="cookie-title" className="flex items-center gap-2.5 font-display text-lg font-bold text-ink">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-navy">
              <Cookie className="h-5 w-5" aria-hidden />
            </span>
            Pliki cookie
          </p>
          {readConsent() && (
            <button type="button" onClick={() => setOpen(false)} aria-label="Zamknij" className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-paper">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <p className="mt-3 text-[0.95rem] text-body">
          Używamy plików cookie i pamięci przeglądarki, żeby strona działała poprawnie. Za Twoją zgodą możemy też mierzyć ruch na stronie. Swój wybór zmienisz w każdej chwili w stopce strony. Szczegóły w{" "}
          <Link href="/polityka-cookies/" className="font-semibold text-navy underline">
            polityce cookies
          </Link>
          .
        </p>

        {details && (
          <div className="mt-4 rounded-2xl bg-paper px-4">
            <Toggle id="ck-necessary" label="Niezbędne" text="Zapamiętanie Twojego wyboru i przeniesienie wyceny z kalkulatora do formularza. Zawsze włączone." checked disabled />
            <Toggle id="ck-analytics" label="Statystyczne" text="Anonimowe statystyki odwiedzin, które pomagają nam ulepszać stronę." checked={analytics} onChange={setAnalytics} />
            <Toggle id="ck-marketing" label="Marketingowe" text="Dopasowanie reklam i pomiar skuteczności kampanii." checked={marketing} onChange={setMarketing} />
          </div>
        )}

        <div className="mt-5 flex flex-col gap-2 sm:flex-row-reverse">
          <button type="button" onClick={() => finish(true, true)} className="rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-2 sm:flex-1">
            Akceptuję wszystkie
          </button>
          {details ? (
            <button type="button" onClick={() => finish(analytics, marketing)} className="rounded-full border border-navy/25 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-paper sm:flex-1">
              Zapisz wybór
            </button>
          ) : (
            <button type="button" onClick={() => finish(false, false)} className="rounded-full border border-navy/25 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-paper sm:flex-1">
              Tylko niezbędne
            </button>
          )}
        </div>
        {!details && (
          <button type="button" onClick={() => setDetails(true)} className="mt-3 w-full text-center text-sm font-semibold text-muted underline hover:text-navy">
            Ustawienia
          </button>
        )}
      </div>
    </div>
  );
}

/** Przycisk w stopce otwierający ustawienia cookies. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))} className={className}>
      Ustawienia cookies
    </button>
  );
}
