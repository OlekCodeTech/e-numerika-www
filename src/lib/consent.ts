/** Zgoda na pliki cookie – zapisywana w localStorage przeglądarki. Zmiana wersji wymusza ponowne pytanie. */
export const CONSENT_KEY = "enumerika-zgoda-cookies";
export const CONSENT_VERSION = 1;
/** Zdarzenie otwierające panel ustawień (przycisk w stopce). */
export const OPEN_SETTINGS_EVENT = "enumerika:ustawienia-cookies";
/** Zdarzenie po zapisaniu zgody. */
export const CONSENT_CHANGED_EVENT = "enumerika:zgoda-zmieniona";

export type Consent = {
  version: number;
  /** ISO – kiedy wyrażono zgodę */
  date: string;
  analytics: boolean;
  marketing: boolean;
};

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Consent;
    return c.version === CONSENT_VERSION ? c : null;
  } catch {
    return null;
  }
}

export function saveConsent(analytics: boolean, marketing: boolean): Consent {
  const c: Consent = { version: CONSENT_VERSION, date: new Date().toISOString(), analytics, marketing };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(c));
  } catch {}
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: c }));
  return c;
}

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
