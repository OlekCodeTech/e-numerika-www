import { jdgFrom, spolkaFrom } from "@/data/pricing";

export type City = {
  slug: string;
  name: string;
  /** miejscownik: „w Szczecinie” */
  loc: string;
  /** dopełniacz: „ze Szczecina” */
  from: string;
  region: string;
  /** wszystkie lokalizacje obsługujemy wyłącznie online (decyzja biura z 12.2026) */
  mode: "online";
  metaTitle: string;
  metaDescription: string;
  intro: string;
  local: { title: string; text: string }[];
  nearby: string[];
  faq: { q: string; a: string }[];
};

const price = `Tyle samo co wszyscy nasi klienci: spółka z o.o. od ${spolkaFrom} zł netto, jednoosobowa działalność od ${jdgFrom} zł netto miesięcznie. Cena zależy od liczby dokumentów, a program do wystawiania faktur jest w cenie.`;
const onlineFaq = { q: "Czy mogę przyjechać do biura?", a: "Obsługujemy klientów wyłącznie online. Dokumenty przesyłasz przez internet, umowę podpisujesz elektronicznie, a z księgową rozmawiasz telefonicznie lub na wideo. Dzięki temu nie tracisz czasu na dojazdy." };

export const cities: City[] = [
  {
    slug: "biuro-rachunkowe-szczecin",
    name: "Szczecin",
    loc: "w Szczecinie",
    from: "ze Szczecina",
    region: "zachodniopomorskie",
    mode: "online",
    metaTitle: "Biuro rachunkowe Szczecin – księgowość online dla firm",
    metaDescription: `Biuro rachunkowe online dla firm ze Szczecina: księgowość spółek z o.o. od ${spolkaFrom} zł i JDG od ${jdgFrom} zł netto, kadry i płace. Bez dojazdów, z dedykowaną księgową.`,
    intro: "Prowadzimy księgowość firm ze Szczecina wyłącznie online. Dokumenty przesyłasz przez internet, a po drugiej stronie masz jedną, dedykowaną księgową, która zna Twoją firmę.",
    local: [
      {
        title: "Księgowość online, bez dojazdów",
        text: "Nie musisz jeździć z segregatorami przez miasto. Faktury fotografujesz telefonem albo wgrywasz jako pliki, umowę podpisujesz elektronicznie, a o podatkach dostajesz informację przed terminem płatności.",
      },
      {
        title: "Znamy szczecińskie urzędy",
        text: "Reprezentujemy klientów przed urzędami skarbowymi w Szczecinie oraz oddziałem ZUS. Pełnomocnictwa składamy elektronicznie, dlatego nie musisz nigdzie jeździć ani stać w kolejkach.",
      },
      {
        title: "Spółki z o.o. i firmy budowlane",
        text: "Najczęściej prowadzimy księgowość spółek z o.o., w tym spółek, które sami zakładamy, oraz firm budowlanych i deweloperskich. Przejmujemy też księgi od innych biur w trakcie roku.",
      },
    ],
    nearby: ["Bezrzecze", "Mierzyn", "Dobra", "Police", "Przecław", "Warzymice", "Kołbaskowo", "Stargard", "Goleniów"],
    faq: [
      { q: "Ile kosztuje biuro rachunkowe w Szczecinie?", a: price },
      onlineFaq,
      { q: "Czy pomożecie założyć spółkę w Szczecinie?", a: "Tak. Spółkę z o.o. zakładamy za 1 zł netto przy podpisaniu umowy na prowadzenie jej księgowości. Rejestracja odbywa się online, w systemie S24." },
    ],
  },
  {
    slug: "biuro-rachunkowe-wielun",
    name: "Wieluń",
    loc: "w Wieluniu",
    from: "z Wielunia",
    region: "łódzkie",
    mode: "online",
    metaTitle: "Biuro rachunkowe Wieluń – księgowość online dla firm",
    metaDescription: `Księgowość online dla firm z Wielunia i powiatu wieluńskiego: spółki z o.o. od ${spolkaFrom} zł, JDG od ${jdgFrom} zł netto, kadry i płace. Dedykowana księgowa, bez dojazdów.`,
    intro: "Obsługujemy przedsiębiorców z Wielunia i powiatu wieluńskiego wyłącznie online. Całą współpracę prowadzimy przez internet, telefon i wideorozmowy.",
    local: [
      {
        title: "Jak pracujemy z firmami z Wielunia",
        text: "Dokumenty przesyłasz przez internet, a z księgową rozmawiasz telefonicznie lub na wideo. Umowę i pełnomocnictwa podpisujesz elektronicznie, więc nie musisz nigdzie jechać.",
      },
      {
        title: "Rozliczenia w wieluńskim urzędzie skarbowym",
        text: "Na podstawie pełnomocnictwa wysyłamy deklaracje i odbieramy korespondencję z Urzędu Skarbowego w Wieluniu oraz z ZUS. Nie musisz pojawiać się w urzędzie osobiście.",
      },
      {
        title: "Lokalne firmy, które znamy",
        text: "Powiat wieluński to wiele firm rodzinnych: budownictwo, handel, transport i usługi. Wiemy, z czym mierzą się na co dzień, na przykład z rozliczaniem samochodów, pracowników sezonowych i sprzedaży mieszanej.",
      },
    ],
    nearby: ["Wieruszów", "Pajęczno", "Sieradz", "Praszka", "Działoszyn", "Czarnożyły", "Biała", "Osjaków", "Pątnów"],
    faq: [
      { q: "Czy macie biuro stacjonarne w Wieluniu?", a: "Nie. Firmy z Wielunia obsługujemy wyłącznie online, tak samo jak wszystkich naszych klientów. Kontakt z księgową odbywa się telefonicznie, mailowo i na wideorozmowach." },
      { q: "Ile kosztuje księgowość dla firmy z Wielunia?", a: price },
      { q: "Jak przekazać dokumenty?", a: "Najwygodniej przez system online lub zdjęciem z telefonu. Papierowe oryginały zostają u Ciebie, a kopie są dostępne w archiwum online." },
    ],
  },
  {
    slug: "biuro-rachunkowe-bezrzecze",
    name: "Bezrzecze",
    loc: "w Bezrzeczu",
    from: "z Bezrzecza",
    region: "zachodniopomorskie",
    mode: "online",
    metaTitle: "Biuro rachunkowe Bezrzecze, Mierzyn, Dobra – księgowość online",
    metaDescription: `Biuro rachunkowe z Bezrzecza: księgowość online dla firm z gminy Dobra, Mierzyna i Wołczkowa. Spółki z o.o. od ${spolkaFrom} zł, JDG od ${jdgFrom} zł netto, kadry i płace.`,
    intro: "Firma ma siedzibę w Bezrzeczu, a księgowość prowadzimy wyłącznie online. Obsługujemy przedsiębiorców z gminy Dobra, w tym z Mierzyna, Dobrej, Wołczkowa i Dołuj.",
    local: [
      {
        title: "Lokalne biuro, które działa przez internet",
        text: "Gmina Dobra to jedno z najszybciej rosnących miejsc pod Szczecinem i wiele firm prowadzonych z domu. Dokumenty przesyłasz online, a sprawy załatwiamy telefonicznie i mailowo, bez umawiania wizyt.",
      },
      {
        title: "Firmy budowlane i deweloperzy",
        text: "Wokół Szczecina powstaje dużo nowych osiedli. Prowadzimy księgowość firm wykonawczych i deweloperów: rozliczamy stawki VAT w budownictwie mieszkaniowym, zaliczki od nabywców i koszty inwestycji.",
      },
    ],
    nearby: ["Mierzyn", "Dobra", "Wołczkowo", "Dołuje", "Skarbimierzyce", "Szczecin", "Police"],
    faq: [
      { q: "Czy przyjmujecie klientów w Bezrzeczu?", a: "Nie. Siedziba firmy mieści się w Bezrzeczu, ale wszystkich klientów obsługujemy online. Dokumenty przesyłasz przez internet, a z księgową kontaktujesz się telefonicznie lub mailowo." },
      { q: "Ile kosztuje księgowość?", a: price },
      { q: "Czy obsługujecie firmy zarejestrowane w domu?", a: "Tak. Pomagamy także rozliczyć koszty używania części mieszkania lub domu na potrzeby działalności." },
    ],
  },
  {
    slug: "biuro-rachunkowe-police",
    name: "Police",
    loc: "w Policach",
    from: "z Polic",
    region: "zachodniopomorskie",
    mode: "online",
    metaTitle: "Biuro rachunkowe Police – księgowość online dla firm",
    metaDescription: `Księgowość online dla firm z Polic i powiatu polickiego: spółki z o.o. od ${spolkaFrom} zł, JDG od ${jdgFrom} zł netto, kadry i płace. Dedykowana księgowa, bez dojazdów.`,
    intro: "Obsługujemy firmy z Polic i powiatu polickiego wyłącznie online. Dokumenty przesyłasz przez internet, a z księgową rozmawiasz telefonicznie lub na wideo.",
    local: [
      {
        title: "Cała współpraca przez internet",
        text: "Umowę i pełnomocnictwa podpisujesz elektronicznie, faktury wgrywasz do systemu albo fotografujesz telefonem, a informację o podatkach dostajesz mailem przed terminem.",
      },
      {
        title: "Usługi, podwykonawstwo, budownictwo",
        text: "Pracujemy z firmami usługowymi i podwykonawcami współpracującymi z dużymi zakładami w regionie, a także z firmami budowlanymi. Dbamy o terminowe rozliczanie faktur i płynność podatkową.",
      },
    ],
    nearby: ["Tanowo", "Trzebież", "Przęsocin", "Pilchowo", "Nowe Warpno", "Szczecin", "Bezrzecze"],
    faq: [
      onlineFaq,
      { q: "Ile kosztuje księgowość dla firmy z Polic?", a: price },
    ],
  },
  {
    slug: "biuro-rachunkowe-stargard",
    name: "Stargard",
    loc: "w Stargardzie",
    from: "ze Stargardu",
    region: "zachodniopomorskie",
    mode: "online",
    metaTitle: "Biuro rachunkowe Stargard – księgowość online",
    metaDescription: `Księgowość online dla firm ze Stargardu: spółki z o.o. od ${spolkaFrom} zł, JDG od ${jdgFrom} zł netto, kadry i płace, sprawozdania finansowe. Dedykowana księgowa.`,
    intro: "Prowadzimy księgowość przedsiębiorców ze Stargardu i powiatu stargardzkiego wyłącznie online. Nie musisz nigdzie jeździć: wszystko załatwiamy przez internet i telefon.",
    local: [
      {
        title: "Księgowość bez dojazdów",
        text: "Dokumenty przesyłasz przez internet, a rozliczenia i deklaracje trafiają do urzędu elektronicznie. Reprezentujemy klientów przed Urzędem Skarbowym w Stargardzie na podstawie pełnomocnictwa.",
      },
      {
        title: "Firmy produkcyjne i usługowe",
        text: "Obsługujemy zarówno spółki z o.o., jak i jednoosobowe działalności związane ze stargardzkimi strefami przemysłowymi: produkcję, logistykę, budownictwo i usługi dla biznesu.",
      },
    ],
    nearby: ["Kobylanka", "Stara Dąbrowa", "Dolice", "Suchań", "Goleniów", "Szczecin"],
    faq: [
      { q: "Czy mogę podpisać umowę zdalnie?", a: "Tak. Umowę i pełnomocnictwa podpisujemy elektronicznie. Obsługujemy klientów wyłącznie online, więc wizyta w biurze nie jest potrzebna." },
      { q: "Ile kosztuje księgowość dla firmy ze Stargardu?", a: price },
      { q: "Jak szybko zaczniecie prowadzić moją księgowość?", a: "Zwykle od najbliższego miesiąca rozliczeniowego. Wcześniej odbieramy dokumentację od poprzedniego biura i sprawdzamy salda." },
    ],
  },
  {
    slug: "biuro-rachunkowe-wieruszow",
    name: "Wieruszów",
    loc: "w Wieruszowie",
    from: "z Wieruszowa",
    region: "łódzkie",
    mode: "online",
    metaTitle: "Biuro rachunkowe Wieruszów – księgowość online dla firm",
    metaDescription: `Księgowość online dla firm z Wieruszowa i okolic: spółki z o.o. od ${spolkaFrom} zł, JDG od ${jdgFrom} zł netto, kadry i płace. Dedykowana księgowa, bez dojazdów.`,
    intro: "Firmy z Wieruszowa i okolic obsługujemy wyłącznie online. Na co dzień pracujesz z jedną księgową, z którą kontaktujesz się telefonicznie, mailowo lub na wideo.",
    local: [
      {
        title: "Meble, transport, budownictwo",
        text: "Powiat wieruszowski stoi branżą meblową, drzewną i transportem. Rozliczamy firmy produkcyjne, przewoźników, budownictwo i handel, w tym transakcje wewnątrzwspólnotowe.",
      },
      {
        title: "Wszystko przez internet",
        text: "Umowę i pełnomocnictwa podpisujesz elektronicznie, dokumenty przesyłasz online, a deklaracje wysyłamy do urzędu w Twoim imieniu. Nie musisz nigdzie jechać.",
      },
    ],
    nearby: ["Wieluń", "Galewice", "Bolesławiec", "Sokolniki", "Czastary", "Kępno"],
    faq: [
      onlineFaq,
      { q: "Ile kosztuje księgowość dla firmy z Wieruszowa?", a: price },
      { q: "Jak wygląda pierwszy krok?", a: "Krótka rozmowa telefoniczna, w której poznajemy firmę i liczbę dokumentów. Na tej podstawie proponujemy pakiet i termin przejęcia ksiąg." },
    ],
  },
  {
    slug: "biuro-rachunkowe-sieradz",
    name: "Sieradz",
    loc: "w Sieradzu",
    from: "z Sieradza",
    region: "łódzkie",
    mode: "online",
    metaTitle: "Biuro rachunkowe Sieradz – księgowość online",
    metaDescription: `Księgowość online dla firm z Sieradza: pełna księgowość spółek od ${spolkaFrom} zł, JDG od ${jdgFrom} zł netto, kadry i płace. Dedykowana księgowa i stała cena.`,
    intro: "Przedsiębiorcom z Sieradza oferujemy księgowość wyłącznie online, z dedykowaną księgową. Wszystkie sprawy załatwiamy przez internet i telefon.",
    local: [
      {
        title: "Jedna osoba zamiast infolinii",
        text: "Twoje księgi prowadzi konkretna księgowa, która zna Twoją firmę. Dzwonisz bezpośrednio do niej, także wtedy, gdy przyjdzie pismo z Urzędu Skarbowego w Sieradzu.",
      },
      {
        title: "Dla spółek i rosnących firm",
        text: "Pracujemy przede wszystkim ze spółkami z o.o., które potrzebują pełnej księgowości i comiesięcznych raportów, a także z jednoosobowymi działalnościami, które planują przejście do spółki.",
      },
    ],
    nearby: ["Zduńska Wola", "Warta", "Błaszki", "Złoczew", "Burzenin", "Wieluń"],
    faq: [
      onlineFaq,
      { q: "Czy obsługa online jest bezpieczna?", a: "Tak. Dokumenty trafiają do szyfrowanego archiwum, a dostęp ma wyłącznie klient i jego księgowa. Podpisujemy też umowę powierzenia danych." },
      { q: "Czy pomagacie przy zakładaniu spółki?", a: "Tak. Spółkę z o.o. zakładamy za 1 zł netto przy podpisaniu umowy na prowadzenie jej księgowości." },
    ],
  },
  {
    slug: "biuro-rachunkowe-bobowicko",
    name: "Bobowicko",
    loc: "w Bobowicku",
    from: "z Bobowicka i Międzyrzecza",
    region: "lubuskie",
    mode: "online",
    metaTitle: "Biuro rachunkowe Bobowicko, Międzyrzecz – księgowość online",
    metaDescription: `Usługi księgowe online dla firm z Bobowicka i Międzyrzecza: spółki z o.o. od ${spolkaFrom} zł, JDG od ${jdgFrom} zł netto, kadry i płace. Dedykowana księgowa.`,
    intro: "Prowadzimy księgowość firm z Bobowicka, Międzyrzecza i okolic wyłącznie online. Dokumenty przesyłasz przez internet, a po drugiej stronie masz jedną, dedykowaną księgową.",
    local: [
      {
        title: "Usługi księgowe bez dojazdów",
        text: "Nie musisz wozić segregatorów do biura. Faktury fotografujesz telefonem albo wgrywasz jako pliki, umowę podpisujesz elektronicznie, a o podatkach informujemy mailowo przed terminem płatności.",
      },
      {
        title: "Biuro księgowe dla spółek i małych firm",
        text: "Pracujemy ze spółkami z o.o., które potrzebują pełnej księgowości, oraz z jednoosobowymi działalnościami. Reprezentujemy klientów przed urzędem skarbowym i ZUS na podstawie pełnomocnictw składanych elektronicznie.",
      },
    ],
    nearby: ["Międzyrzecz", "Kęszyca", "Kursko", "Skwierzyna", "Pszczew", "Trzciel"],
    faq: [
      { q: "Czy biuro ma oddział w Bobowicku?", a: "Nie. Wszystkich klientów, także z Bobowicka i Międzyrzecza, obsługujemy wyłącznie online. Kontakt odbywa się telefonicznie, mailowo i na wideorozmowach." },
      { q: "Ile kosztuje księgowość online?", a: price },
      { q: "Czy przejmiecie księgi w trakcie roku?", a: "Tak. Odbieramy dokumentację od poprzedniego biura, weryfikujemy salda i kontynuujemy rozliczenia bez przerwy." },
    ],
  },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
