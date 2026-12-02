/** Strony branżowe: „księgowość dla …”. Każdy wpis generuje podstronę /{slug}/ (szablon IndustryView w app/[slug]/page.tsx). */
export type Industry = {
  slug: string;
  /** nazwa branży do list i kafli: „E-commerce” */
  name: string;
  /** dopełniacz do nagłówków: „dla sklepów internetowych” */
  forWhom: string;
  /** branża, na której biuro się skupia – wyróżniona w listach */
  focus?: boolean;
  photo: string;
  photoAlt: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  highlights: string[];
  sections: { title: string; text: string; bullets?: string[] }[];
  /** co rozliczamy – lista w bocznym panelu */
  scope: string[];
  faq: { q: string; a: string }[];
  services: string[];
};

export const industries: Industry[] = [
  {
    slug: "ksiegowosc-dla-firm-budowlanych",
    name: "Budownictwo i remonty",
    forWhom: "dla firm budowlanych",
    focus: true,
    photo: "branza-budownictwo",
    photoAlt: "Właściciel firmy budowlanej z tabletem na placu budowy domu",
    metaTitle: "Księgowość dla firm budowlanych i remontowych – VAT 8%, MPP",
    metaDescription: "Księgowość dla firm budowlanych i remontowych: VAT 8% i 23%, split payment, ryczałt 5,5%, rozliczanie pracowników i podwykonawców. Online i pod Szczecinem.",
    h1: "Księgowość dla firm budowlanych i remontowych",
    lead: "Dwie stawki VAT na jednej budowie, podwykonawcy, zaliczki i ekipa, która zmienia się co sezon. Prowadzimy księgowość i kadry firm budowlanych tak, żeby faktura zawsze miała właściwą stawkę.",
    highlights: ["Właściwa stawka VAT: 8% czy 23%", "Split payment przy fakturach powyżej 15 tys. zł", "Kadry i płace ekip budowlanych"],
    sections: [
      {
        title: "VAT 8% czy 23%",
        text: "Obniżona stawka 8% dotyczy robót w budownictwie objętym społecznym programem mieszkaniowym: w lokalach do 150 m² i domach do 300 m². Powyżej tych limitów, przy obiektach użytkowych oraz przy samej sprzedaży materiałów obowiązuje 23%. Pomagamy opisać umowę i fakturę tak, żeby stawka nie budziła wątpliwości.",
        bullets: ["Roboty z materiałem i sama dostawa materiałów", "Podział stawki przy większych metrażach", "Zaliczki i faktury częściowe", "Roboty wykonywane jako podwykonawca"],
      },
      {
        title: "Podzielona płatność i podwykonawcy",
        text: "Faktury za roboty budowlane o wartości powyżej 15 000 zł brutto między firmami opłaca się obowiązkowo w mechanizmie podzielonej płatności, a faktura musi mieć odpowiednią adnotację. Pilnujemy oznaczeń w JPK, rozliczenia rachunku VAT i terminów zapłaty podwykonawcom.",
        bullets: ["Adnotacja „mechanizm podzielonej płatności” na fakturach", "Wykorzystanie środków z rachunku VAT", "Kaucje gwarancyjne i ich rozliczenie w czasie", "Weryfikacja kontrahentów na białej liście"],
      },
      {
        title: "Pracownicy, zlecenia i forma opodatkowania",
        text: "W budownictwie koszty pracy są największą pozycją. Rozliczamy umowy o pracę, zlecenia i delegacje, zgłaszamy pracowników do ZUS i przygotowujemy listy płac. Jednoosobowym wykonawcom liczymy, czy korzystniejszy jest ryczałt 5,5%, czy zasady ogólne z odliczaniem materiałów i paliwa.",
      },
    ],
    scope: ["Stawki VAT w budownictwie", "Split payment i rachunek VAT", "Faktury zaliczkowe i częściowe", "Podwykonawcy i kaucje", "Kadry i płace ekip", "Leasing maszyn i samochodów"],
    faq: [
      { q: "Kiedy na usługi budowlane stosuje się VAT 8%?", a: "Przy budowie, remoncie i modernizacji obiektów budownictwa mieszkaniowego objętych społecznym programem mieszkaniowym: lokali do 150 m² i domów jednorodzinnych do 300 m². Przy większych powierzchniach stawkę 8% stosuje się tylko do części mieszczącej się w limicie." },
      { q: "Czy firma budowlana może być na ryczałcie?", a: "Tak. Roboty budowlane są opodatkowane ryczałtem 5,5%. Na ryczałcie nie odlicza się jednak kosztów materiałów i pracowników, dlatego przy dużym udziale kosztów korzystniejsze bywają zasady ogólne." },
      { q: "Czy obsługujecie pracowników na budowach?", a: "Tak. Przygotowujemy umowy, listy płac, zgłoszenia do ZUS i roczne PIT-11 dla pracowników oraz zleceniobiorców." },
    ],
    services: ["ksiegowosc-spolki-z-oo", "obsluga-kadrowa-i-placowa", "zakladanie-spolek-z-oo"],
  },
  {
    slug: "ksiegowosc-dla-deweloperow",
    name: "Deweloperzy",
    forWhom: "dla deweloperów",
    focus: true,
    photo: "branza-deweloperzy",
    photoAlt: "Deweloperka z planami przed nowym budynkiem mieszkalnym",
    metaTitle: "Księgowość dla deweloperów – biuro rachunkowe online",
    metaDescription: "Księgowość dla deweloperów i spółek celowych: koszty inwestycji w rozbiciu na lokale, VAT 8% i 23% przy sprzedaży mieszkań, wpłaty nabywców, sprawozdania finansowe.",
    h1: "Księgowość dla deweloperów i spółek celowych",
    lead: "Inwestycja trwa latami, koszty spływają na długo przed sprzedażą, a każdy lokal ma inną stawkę VAT i inny moment przychodu. Prowadzimy pełną księgowość deweloperów tak, żeby wynik każdej inwestycji był czytelny od pierwszej faktury.",
    highlights: ["Koszty inwestycji przypisane do lokali", "Właściwa stawka VAT dla każdego lokalu", "Pełna księgowość spółek celowych"],
    sections: [
      {
        title: "Koszty inwestycji i wynik na każdym lokalu",
        text: "Wydatki na grunt, projekt, wykonawców i finansowanie nie trafiają od razu w koszty. Gromadzimy je na inwestycji, a przy sprzedaży przypisujemy do konkretnych lokali, najczęściej według powierzchni. Dzięki temu w każdym momencie widać, ile kosztuje metr i jaki wynik daje sprzedaż.",
        bullets: ["Ewidencja kosztów w podziale na inwestycje i etapy", "Rozliczenie kosztów na lokale, miejsca postojowe i komórki", "Rozpoznanie przychodu i kosztu przy sprzedaży lokalu", "Raporty dla zarządu i banku finansującego inwestycję"],
      },
      {
        title: "VAT przy sprzedaży mieszkań",
        text: "Sprzedaż lokali w budownictwie objętym społecznym programem mieszkaniowym jest opodatkowana stawką 8% do 150 m² w przypadku lokali i do 300 m² w przypadku domów, a nadwyżka powierzchni stawką 23%. Lokale użytkowe są opodatkowane stawką 23%, a miejsca postojowe i komórki lokatorskie wymagają osobnej analizy. Pilnujemy też, kiedy powstaje obowiązek podatkowy od wpłat nabywców.",
        bullets: ["Stawki VAT dla mieszkań, domów i lokali usługowych", "Zaliczki i wpłaty nabywców, także na rachunek powierniczy", "Oznaczenia dostaw budynków w JPK", "Odliczanie VAT od kosztów inwestycji"],
      },
      {
        title: "Spółki celowe i sprawozdania",
        text: "Deweloperzy często prowadzą każdą inwestycję w osobnej spółce z o.o. Zakładamy takie spółki, prowadzimy ich pełną księgowość i co roku sporządzamy sprawozdania finansowe. Rozliczamy też składki na Deweloperski Fundusz Gwarancyjny i przygotowujemy dane, o które prosi bank lub inwestor.",
      },
    ],
    scope: ["Pełna księgowość spółek celowych", "Koszty inwestycji na lokalach", "VAT 8% i 23% przy sprzedaży", "Wpłaty nabywców i rachunek powierniczy", "Deweloperski Fundusz Gwarancyjny", "Sprawozdania finansowe dla banku"],
    faq: [
      { q: "Jaka stawka VAT obowiązuje przy sprzedaży mieszkania od dewelopera?", a: "8% dla lokali mieszkalnych do 150 m² i domów jednorodzinnych do 300 m² w budownictwie objętym społecznym programem mieszkaniowym. Od powierzchni ponad limit stosuje się 23%, podobnie jak przy lokalach użytkowych." },
      { q: "Czy zakładacie spółki celowe dla inwestycji?", a: "Tak. Spółkę z o.o. zakładamy za 1 zł netto przy umowie na jej księgowość, a następnie prowadzimy pełne księgi i sprawozdania finansowe." },
      { q: "Kiedy deweloper rozpoznaje przychód ze sprzedaży lokalu?", a: "Zwykle przy przeniesieniu własności lub wydaniu lokalu nabywcy, a nie przy kolejnych wpłatach w trakcie budowy. Koszty bezpośrednio związane z lokalem rozpoznaje się w tym samym okresie co przychód." },
    ],
    services: ["ksiegowosc-spolki-z-oo", "zakladanie-spolek-z-oo", "sprawozdania-i-bilans"],
  },
  {
    slug: "ksiegowosc-dla-ecommerce",
    name: "E-commerce",
    forWhom: "dla sklepów internetowych",
    photo: "branza-ecommerce",
    photoAlt: "Właścicielka sklepu internetowego pakuje zamówienie przy laptopie",
    metaTitle: "Biuro rachunkowe e-commerce – księgowość sklepu internetowego",
    metaDescription: "Księgowość dla e-commerce: sprzedaż wysyłkowa, VAT OSS, prowizje platform, zwroty i operatorzy płatności. Biuro rachunkowe online dla sklepów internetowych.",
    h1: "Księgowość dla sklepów internetowych i sprzedawców online",
    lead: "Setki drobnych zamówień, kilka platform, zwroty i wypłaty od operatorów płatności. Układamy to w rozliczenie, które zgadza się co do złotówki, i pilnujemy VAT przy sprzedaży za granicę.",
    highlights: ["Sprzedaż z platform i własnego sklepu w jednym rozliczeniu", "VAT OSS przy sprzedaży do klientów w UE", "Uzgodnienie wypłat od operatorów płatności"],
    sections: [
      {
        title: "Sprzedaż z wielu kanałów",
        text: "Sklep internetowy rzadko sprzedaje w jednym miejscu. Księgujemy sprzedaż na podstawie zestawień z platformy sklepowej i serwisów sprzedażowych, a następnie uzgadniamy je z wypłatami od operatorów płatności i firm kurierskich. Dzięki temu widać, ile naprawdę zostaje po prowizjach.",
        bullets: ["Zestawienia sprzedaży zamiast przepisywania pojedynczych zamówień", "Prowizje i opłaty platform, także zagranicznych", "Pobrania kurierskie i płatności odroczone", "Zwroty towaru i korekty sprzedaży"],
      },
      {
        title: "VAT przy sprzedaży za granicę",
        text: "Wysyłka do konsumentów w innych krajach Unii Europejskiej po przekroczeniu 10 000 euro rocznie oznacza VAT kraju nabywcy. Zamiast rejestracji w każdym państwie stosuje się procedurę OSS: jedną kwartalną deklarację składaną w Polsce. Rejestrujemy do OSS i prowadzimy wymaganą ewidencję.",
        bullets: ["Pilnowanie limitu 10 000 euro sprzedaży wysyłkowej", "Rejestracja do VAT OSS i deklaracje kwartalne", "Rejestracja do VAT-UE przy zakupach i usługach z zagranicy", "Import usług: reklama i prowizje od zagranicznych dostawców"],
      },
      {
        title: "Kasa fiskalna, magazyn i forma opodatkowania",
        text: "Sprzedaż wysyłkowa opłacana w całości przelewem lub przez operatora płatności może korzystać ze zwolnienia z kasy fiskalnej, jeśli spełnia warunki ewidencji. Sprawdzamy to przed startem. Pomagamy też wybrać formę opodatkowania: przy handlu z niską marżą często liczy się możliwość odliczania kosztów, a przy wysokiej ryczałt 3%.",
        bullets: ["Weryfikacja obowiązku kasy fiskalnej", "Spis z natury na koniec roku", "Porównanie ryczałtu ze skalą i podatkiem liniowym", "Dropshipping: ustalenie, czy sprzedajesz towar, czy usługę pośrednictwa"],
      },
    ],
    scope: ["Sprzedaż krajowa i wysyłkowa do UE", "VAT OSS i VAT-UE", "Prowizje platform i import usług", "Zwroty, reklamacje, korekty", "Wypłaty od operatorów płatności", "Remanent i magazyn"],
    faq: [
      { q: "Czy sklep internetowy musi mieć kasę fiskalną?", a: "Nie zawsze. Sprzedaż wysyłkowa, za którą klient płaci w całości na rachunek bankowy, może być zwolniona z kasy, jeśli z ewidencji wynika, której transakcji dotyczy zapłata. Zwolnienie nie obejmuje części towarów wymienionych w przepisach, dlatego sprawdzamy asortyment." },
      { q: "Kiedy trzeba zarejestrować się do VAT OSS?", a: "Gdy sprzedaż wysyłkowa do konsumentów w innych krajach UE przekroczy łącznie 10 000 euro w roku. Od tego momentu VAT rozlicza się według stawek kraju nabywcy, najwygodniej w procedurze OSS." },
      { q: "Jak przekazujecie dane ze sklepu do księgowości?", a: "Pracujemy na zestawieniach sprzedaży i raportach wypłat, które pobierasz z platformy sklepowej i od operatorów płatności. Format i częstotliwość ustalamy na początku współpracy." },
    ],
    services: ["biuro-rachunkowe-online", "ksiegowosc-jdg", "ksiegowosc-spolki-z-oo"],
  },
  {
    slug: "ksiegowosc-dla-it",
    name: "IT i programiści",
    forWhom: "dla branży IT",
    photo: "branza-it",
    photoAlt: "Programista pracuje przy biurku z dwoma monitorami",
    metaTitle: "Księgowość dla programistów i IT – B2B, ryczałt 12%, IP Box",
    metaDescription: "Księgowość dla programistów i firm IT: kontrakty B2B, ryczałt 12%, IP Box, faktury dla klientów zagranicznych i VAT-UE. Obsługa w pełni online, stała cena.",
    h1: "Księgowość dla programistów i firm IT",
    lead: "Kontrakt B2B, klient z zagranicy i pytanie, czy lepszy ryczałt, czy liniowy z IP Box. Liczymy warianty na Twoich stawkach i prowadzimy księgowość w pełni zdalnie.",
    highlights: ["Porównanie ryczałtu, liniowego i IP Box", "Faktury dla klientów z UE i spoza UE", "Kilka dokumentów miesięcznie, niski pakiet"],
    sections: [
      {
        title: "Ryczałt, podatek liniowy czy IP Box",
        text: "Usługi związane z oprogramowaniem są najczęściej opodatkowane ryczałtem 12%, ale o stawce decyduje faktyczny zakres prac, a nie nazwa stanowiska. Alternatywą jest podatek liniowy z ulgą IP Box, czyli 5% od dochodu z kwalifikowanych praw własności intelektualnej. Wymaga ona odrębnej ewidencji i zwykle interpretacji indywidualnej.",
        bullets: ["Ustalenie właściwej stawki ryczałtu dla Twoich usług", "Wyliczenie opłacalności IP Box przy Twoich kosztach", "Ewidencja na potrzeby IP Box prowadzona na bieżąco", "Zmiana formy opodatkowania w terminie"],
      },
      {
        title: "Klienci zagraniczni",
        text: "Usługi dla firm z innych krajów UE fakturuje się bez polskiego VAT, z adnotacją o odwrotnym obciążeniu. Wcześniej trzeba zarejestrować się do VAT-UE, a transakcje wykazywać w informacji podsumowującej. Przy klientach spoza Unii dochodzą kursy walut i różnice kursowe.",
        bullets: ["Rejestracja do VAT-UE przed pierwszą fakturą", "Informacje podsumowujące VAT-UE", "Przeliczanie faktur walutowych po właściwym kursie", "Rozliczenie wpływów na konto walutowe"],
      },
      {
        title: "Koszty w działalności B2B",
        text: "Na skali i podatku liniowym koszty obniżają podatek: sprzęt, oprogramowanie, szkolenia, część mieszkania przeznaczona na biuro, samochód. Na ryczałcie kosztów nie odliczasz, więc decyzja o formie opodatkowania zależy od tego, ile realnie wydajesz. Przy samochodzie osobowym liczymy leasing, najem i zakup.",
      },
    ],
    scope: ["Kontrakty B2B i umowy ramowe", "Ryczałt, liniowy, IP Box", "VAT-UE i faktury walutowe", "Sprzęt, licencje, amortyzacja", "Samochód w firmie", "Przejście z etatu na B2B"],
    faq: [
      { q: "Jaka stawka ryczałtu obowiązuje programistę?", a: "Najczęściej 12%, właściwe dla usług związanych z oprogramowaniem. Część usług informatycznych może korzystać ze stawki 8,5%. O stawce decyduje faktyczny zakres czynności, dlatego przy wątpliwościach warto wystąpić o interpretację." },
      { q: "Czy opłaca się przejść z etatu na B2B?", a: "To zależy od stawki, kosztów i tego, czy liczysz płatny urlop oraz chorobowe. Dokładne porównanie z etatem, a przy wyższych stawkach także ze spółką z o.o., przygotujemy na Twoich liczbach." },
      { q: "Czy mogę współpracować z Wami całkowicie zdalnie?", a: "Tak. Dokumenty przesyłasz online, umowę podpisujesz elektronicznie, a o podatkach informujemy mailowo przed terminem." },
    ],
    services: ["ksiegowosc-jdg", "doradztwo-podatkowe", "biuro-rachunkowe-online"],
  },
  {
    slug: "ksiegowosc-dla-firm-transportowych",
    name: "Transport i spedycja",
    forWhom: "dla firm transportowych",
    photo: "branza-transport",
    photoAlt: "Właściciel firmy transportowej z dokumentami przy samochodzie ciężarowym",
    metaTitle: "Księgowość dla firm transportowych i spedycji – biuro rachunkowe",
    metaDescription: "Księgowość dla transportu i spedycji: wynagrodzenia kierowców, transport międzynarodowy, zwrot VAT z zagranicy, leasing pojazdów i podatek od środków transportowych.",
    h1: "Księgowość dla firm transportowych i spedycyjnych",
    lead: "Kierowcy w trasach zagranicznych, paliwo tankowane w kilku krajach i flota w leasingu. Rozliczamy transport krajowy i międzynarodowy razem z kadrami kierowców.",
    highlights: ["Wynagrodzenia kierowców w transporcie międzynarodowym", "Zwrot VAT od paliwa i opłat z zagranicy", "Leasing i amortyzacja floty"],
    sections: [
      {
        title: "Wynagrodzenia kierowców",
        text: "Po zmianach wprowadzonych pakietem mobilności kierowcy w transporcie międzynarodowym nie są rozliczani jak pracownicy w podróży służbowej. Zmienił się sposób ustalania podstawy składek i podatku oraz obowiązek stosowania stawek kraju, w którym wykonywany jest przewóz. Naliczamy listy płac zgodnie z tymi zasadami na podstawie ewidencji czasu pracy.",
        bullets: ["Listy płac kierowców w transporcie krajowym i międzynarodowym", "Podstawa składek ZUS i zaliczek na podatek", "Umowy o pracę, zlecenia i współpraca B2B z kierowcami", "Roczne PIT-11 i dokumentacja kadrowa"],
      },
      {
        title: "VAT w transporcie i zwroty z zagranicy",
        text: "Miejsce opodatkowania usługi transportowej zależy od tego, kim jest zleceniodawca i którędy biegnie trasa. Transport międzynarodowy może korzystać ze stawki 0%, jeśli firma ma komplet wymaganych dokumentów. VAT zapłacony za granicą przy paliwie i opłatach drogowych odzyskujemy wnioskiem VAT-REF.",
        bullets: ["Ustalenie miejsca świadczenia i właściwej stawki", "Dokumentacja do stawki 0% w transporcie międzynarodowym", "Wnioski o zwrot VAT z krajów UE", "Faktury od zagranicznych podwykonawców"],
      },
      {
        title: "Flota, paliwo i forma opodatkowania",
        text: "Księgujemy raty leasingowe, karty paliwowe, opłaty drogowe i ubezpieczenia, a przy pojazdach powyżej 3,5 tony przypominamy o podatku od środków transportowych. Przewoźnikom na jednoosobowej działalności liczymy, czy ryczałt 5,5% przy pojazdach o ładowności powyżej 2 ton jest korzystniejszy niż zasady ogólne z odliczaniem paliwa i leasingu.",
      },
    ],
    scope: ["Kadry i płace kierowców", "Transport krajowy i międzynarodowy", "Zwrot VAT z zagranicy (VAT-REF)", "Leasing i amortyzacja pojazdów", "Karty paliwowe i opłaty drogowe", "Podatek od środków transportowych"],
    faq: [
      { q: "Czy firma transportowa może rozliczać się ryczałtem?", a: "Tak. Przewozy ładunków taborem samochodowym o ładowności powyżej 2 ton są opodatkowane stawką 5,5%, a pozostałe usługi transportowe stawką 8,5%. Na ryczałcie nie odlicza się paliwa i leasingu, więc warto porównać to z zasadami ogólnymi." },
      { q: "Czy odzyskacie VAT za paliwo kupione za granicą?", a: "Tak. Składamy wnioski VAT-REF o zwrot podatku zapłaconego w innych krajach UE na podstawie faktur za paliwo, opłaty drogowe i naprawy." },
      { q: "Czy rozliczacie kierowców w transporcie międzynarodowym?", a: "Tak. Naliczamy wynagrodzenia zgodnie z zasadami obowiązującymi po pakiecie mobilności, na podstawie ewidencji czasu pracy i tras przekazywanej przez firmę." },
    ],
    services: ["kompletna-obsluga-ksiegowa", "obsluga-kadrowa-i-placowa", "ksiegowosc-spolki-z-oo"],
  },
  {
    slug: "ksiegowosc-dla-gabinetow",
    name: "Gabinety i usługi medyczne",
    forWhom: "dla gabinetów",
    photo: "branza-gabinety",
    photoAlt: "Fizjoterapeutka z tabletem w jasnym gabinecie",
    metaTitle: "Księgowość dla lekarzy i gabinetów – biuro rachunkowe online",
    metaDescription: "Księgowość dla lekarzy, dentystów, fizjoterapeutów i gabinetów kosmetycznych: zwolnienie z VAT, kasa fiskalna, ryczałt 14%, kontrakty i leasing sprzętu.",
    h1: "Księgowość dla lekarzy, fizjoterapeutów i gabinetów",
    lead: "Praktyka prywatna, kontrakt w szpitalu i zabiegi estetyczne mają różne zasady VAT i różne obowiązki. Porządkujemy to, żeby czas zostawał dla pacjentów.",
    highlights: ["Zwolnienie z VAT a usługi opodatkowane", "Kasa fiskalna od pierwszego pacjenta", "Ryczałt 14% czy podatek liniowy"],
    sections: [
      {
        title: "VAT w gabinecie",
        text: "Usługi służące profilaktyce, zachowaniu, ratowaniu i przywracaniu zdrowia są zwolnione z VAT. Zwolnienie nie obejmuje zabiegów o charakterze wyłącznie estetycznym ani usług kosmetycznych, które są opodatkowane. Gabinet łączący obie działalności musi je rozdzielać w ewidencji i pilnować limitu zwolnienia podmiotowego.",
        bullets: ["Rozdzielenie sprzedaży zwolnionej i opodatkowanej", "Rejestracja do VAT, gdy jest wymagana", "Odliczanie VAT przy sprzedaży mieszanej", "Sprzedaż kosmetyków i wyrobów w gabinecie"],
      },
      {
        title: "Kasa fiskalna i dokumentacja sprzedaży",
        text: "Usługi opieki medycznej świadczone przez lekarzy i dentystów oraz usługi kosmetyczne wymagają kasy fiskalnej od pierwszej sprzedaży na rzecz osób prywatnych, bez limitu obrotu. Pomagamy przy wyborze kasy online, zgłoszeniach i comiesięcznym rozliczeniu raportów fiskalnych.",
      },
      {
        title: "Kontrakt, własna praktyka i forma opodatkowania",
        text: "Przychody z usług w zakresie opieki zdrowotnej są na ryczałcie opodatkowane stawką 14%. Przy wyższych dochodach i kosztach, takich jak leasing sprzętu, najem gabinetu czy personel, korzystniejszy bywa podatek liniowy. Liczymy oba warianty, uwzględniając składkę zdrowotną.",
        bullets: ["Kontrakty ze szpitalami i przychodniami", "Leasing i amortyzacja sprzętu medycznego", "Zatrudnienie rejestratorek i asystentek", "Praktyka łączona z etatem"],
      },
    ],
    scope: ["Praktyki lekarskie i stomatologiczne", "Fizjoterapia i rehabilitacja", "Gabinety kosmetyczne i medycyny estetycznej", "Kasa fiskalna i raporty", "Sprzęt w leasingu", "Kadry i płace personelu"],
    faq: [
      { q: "Czy lekarz musi być płatnikiem VAT?", a: "Usługi medyczne służące zdrowiu są zwolnione z VAT, więc przy wyłącznie takiej działalności rejestracja nie jest potrzebna. Obowiązek może powstać przy zabiegach estetycznych, sprzedaży towarów lub innych usługach opodatkowanych." },
      { q: "Czy gabinet potrzebuje kasy fiskalnej?", a: "Tak, jeśli świadczy usługi dla osób prywatnych. Lekarze, dentyści i gabinety kosmetyczne muszą ewidencjonować sprzedaż na kasie od pierwszej transakcji, niezależnie od wysokości obrotu." },
      { q: "Jaka forma opodatkowania jest najlepsza dla lekarza na kontrakcie?", a: "Najczęściej porównuje się ryczałt 14% z podatkiem liniowym 19%. Wynik zależy od wysokości przychodu i kosztów. Przy wysokich dochodach warto porównać też spółkę z o.o. – sprawdzisz to w naszym kalkulatorze JDG czy spółka." },
    ],
    services: ["ksiegowosc-jdg", "obsluga-kadrowa-i-placowa", "doradztwo-podatkowe"],
  },
  {
    slug: "ksiegowosc-dla-gastronomii",
    name: "Gastronomia",
    forWhom: "dla gastronomii",
    photo: "branza-gastronomia",
    photoAlt: "Właściciel bistro przy kasie w jasnym lokalu",
    metaTitle: "Księgowość dla gastronomii – restauracje, kawiarnie, catering",
    metaDescription: "Księgowość dla restauracji, kawiarni i cateringu: stawki VAT na dania i napoje, kasa fiskalna, rozliczanie pracowników i zleceniobiorców, remanenty.",
    h1: "Księgowość dla restauracji, kawiarni i cateringu",
    lead: "Kilka stawek VAT na jednym paragonie, zespół na zleceniach i codzienne dostawy towaru. Prowadzimy księgowość lokali gastronomicznych razem z kadrami i płacami.",
    highlights: ["Stawki VAT na dania i napoje", "Rozliczanie zespołu: etaty i zlecenia", "Raporty z kasy i dostawy pod kontrolą"],
    sections: [
      {
        title: "VAT w gastronomii",
        text: "Usługi związane z wyżywieniem są opodatkowane stawką 8%, ale część napojów, w tym alkohol, kawa, herbata i napoje gazowane, wymaga stawki 23%. Błąd w ustawieniu kasy powtarza się na każdym paragonie, dlatego na starcie sprawdzamy z Tobą matrycę stawek.",
        bullets: ["Weryfikacja stawek zaprogramowanych w kasie", "Sprzedaż na miejscu, na wynos i w dostawie", "Prowizje platform do zamawiania jedzenia", "Catering i imprezy okolicznościowe"],
      },
      {
        title: "Zespół: etaty, zlecenia i studenci",
        text: "Gastronomia opiera się na elastycznym zatrudnieniu. Rozliczamy umowy o pracę i zlecenia, w tym zlecenia osób uczących się do 26. roku życia, od których nie odprowadza się składek ZUS. Przygotowujemy umowy, listy płac i zgłoszenia, a przy rotacji zespołu pilnujemy wyrejestrowań.",
      },
      {
        title: "Kasa, towar i forma opodatkowania",
        text: "Lokal gastronomiczny ewidencjonuje sprzedaż na kasie fiskalnej od pierwszego dnia. Co miesiąc uzgadniamy raporty fiskalne z utargiem i wpłatami z terminali, a na koniec roku rozliczamy spis z natury. Przy wyborze formy opodatkowania liczymy ryczałt 3% oraz zasady ogólne z odliczaniem towaru, czynszu i wynagrodzeń.",
        bullets: ["Raporty fiskalne i płatności kartą", "Faktury za towar i media", "Spis z natury na koniec roku", "Opłaty za zezwolenie na sprzedaż alkoholu"],
      },
    ],
    scope: ["Restauracje, bistra, kawiarnie", "Catering i food trucki", "Kasa fiskalna i terminale", "Platformy do zamawiania jedzenia", "Kadry i płace zespołu", "Remanenty"],
    faq: [
      { q: "Jaka stawka VAT obowiązuje w restauracji?", a: "Dania i większość usług gastronomicznych są objęte stawką 8%. Stawkę 23% stosuje się między innymi do napojów alkoholowych, kawy, herbaty i napojów gazowanych." },
      { q: "Czy lokal gastronomiczny może być na ryczałcie?", a: "Tak. Działalność gastronomiczna jest opodatkowana ryczałtem 3%, a sprzedaż napojów o zawartości alkoholu powyżej 1,5% stawką 8,5%. Przy wysokich kosztach towaru i wynagrodzeń warto porównać ryczałt z zasadami ogólnymi." },
      { q: "Czy rozliczacie pracowników sezonowych?", a: "Tak. Przygotowujemy umowy, zgłoszenia do ZUS, listy płac i rachunki do zleceń, także przy dużej rotacji zespołu w sezonie." },
    ],
    services: ["kompletna-obsluga-ksiegowa", "obsluga-kadrowa-i-placowa", "ksiegowosc-spolki-z-oo"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
