/** Powiązania wpisów bloga z usługami – źródło linków wewnętrznych (wpis → usługi, usługa → wpisy). */
export const postServices: Record<string, string[]> = {
  "koszty-zwiazane-z-zalozeniem-spolki-z-o-o-w-polsce": ["zakladanie-spolek-z-oo", "ksiegowosc-spolki-z-oo", "doradztwo-podatkowe"],
  "jak-zalozyc-spolke-z-o-o-w-polsce-praktyczny-przewodnik-krok-po-kroku": ["zakladanie-spolek-z-oo", "ksiegowosc-spolki-z-oo", "polityka-rachunkowosci"],
  "zalety-i-wady-spolki-z-o-o-w-porownaniu-z-innymi-formami-prawnymi": ["zakladanie-spolek-z-oo", "ksiegowosc-spolki-z-oo", "ksiegowosc-jdg"],
  "spolka-z-o-o-podstawowe-informacje-ktore-warto-znac": ["ksiegowosc-spolki-z-oo", "sprawozdania-i-bilans", "zakladanie-spolek-z-oo"],
  "spolka-z-ograniczona-odpowiedzialnoscia-czy-warto-ja-zalozyc-na-start-biznesu-zalety-spolki-z-o-o-krok-po-kroku": ["zakladanie-spolek-z-oo", "ksiegowosc-spolki-z-oo", "wspieramy-i-doradzamy"],
  "samochod-w-firmie-a-koszty-dzialalnosci-co-mozna-wrzucic-w-koszty": ["ksiegowosc-jdg", "doradztwo-podatkowe", "kompletna-obsluga-ksiegowa"],
  "biuro-rachunkowe-online-rozwiazania-dla-biznesu": ["biuro-rachunkowe-online", "kompletna-obsluga-ksiegowa", "obsluga-kadrowa-i-placowa"],
};

/** Usługi dla wpisu; nowe wpisy bez mapowania dostają trzy podstawowe. */
export const servicesForPost = (slug: string) => postServices[slug] ?? ["kompletna-obsluga-ksiegowa", "ksiegowosc-jdg", "ksiegowosc-spolki-z-oo"];

/** Wpisy, które linkują do danej usługi (odwrócenie mapy powyżej). */
export const postsForService = (slug: string) => Object.entries(postServices).filter(([, s]) => s.includes(slug)).map(([p]) => p);
