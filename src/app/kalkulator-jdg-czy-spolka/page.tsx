import Link from "next/link";
import Faq from "@/components/Faq";
import JdgVsCompanyCalculator from "@/components/JdgVsCompanyCalculator";
import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import { CtaBand, PageHero } from "@/components/blocks";
import { AreaLinks, IndustryLinks } from "@/components/seo-blocks";
import { Breadcrumbs, Button, Container, SectionHead } from "@/components/ui";
import { companySetup, spolkaFrom, spolkaStart, zl } from "@/data/pricing";
import { COMPANY, TAX } from "@/data/tax";
import { pageMeta } from "@/lib/seo";
import { siteUrl } from "@/lib/utils";

const PATH = "/kalkulator-jdg-czy-spolka/";

export const metadata = pageMeta({
  path: PATH,
  title: `JDG czy spółka z o.o.? Kalkulator ${TAX.year}`,
  description: "Kalkulator JDG czy spółka z o.o.: porównaj podatki, ZUS i składkę zdrowotną. Sprawdź, ile zostaje w spółce z CIT 9% i dywidendą, a ile w jednoosobowej działalności.",
});

const reasons = [
  { title: "Ograniczona odpowiedzialność", text: "Za zobowiązania spółki odpowiada spółka swoim majątkiem. Wspólnik ryzykuje kapitał wniesiony do spółki, a nie dom, oszczędności czy samochód. Zarząd odpowiada osobiście przede wszystkim wtedy, gdy nie złoży w terminie wniosku o upadłość." },
  { title: "CIT 9% i zysk w firmie", text: `Mała spółka płaci ${Math.round(COMPANY.citSmall * 100)}% CIT od zysku. Podatek od dywidendy pojawia się dopiero przy wypłacie, więc pieniądze zostawione na rozwój, sprzęt czy rezerwę są opodatkowane tylko CIT.` },
  { title: "Bez ZUS przy dwóch wspólnikach", text: "Wspólnicy spółki z o.o., która ma co najmniej dwóch wspólników, nie płacą składek ZUS z tytułu samego posiadania udziałów. To kilkadziesiąt tysięcy złotych rocznie mniej w porównaniu z pełnym ZUS w jednoosobowej działalności." },
  { title: "Wiarygodność i sukcesja", text: "Spółka lepiej wypada w przetargach, rozmowach z bankiem i dużymi kontrahentami. Udziały można sprzedać, podarować albo przekazać w spadku, a firma działa dalej bez przerwy." },
];

const faq = [
  { q: "Od jakiego dochodu opłaca się spółka z o.o.?", a: "Nie ma jednej kwoty. Spółka zyskuje zwykle przy wyższych dochodach, przy dwóch lub więcej wspólnikach (bez ZUS z tytułu udziałów) oraz wtedy, gdy część zysku zostaje w firmie i jest opodatkowana tylko CIT. Kalkulator pokazuje różnicę dla Twoich liczb." },
  { q: "Ile kosztuje założenie spółki z o.o.?", a: `U nas ${companySetup.price} zł netto ${companySetup.condition}. Osobno płacisz opłaty urzędowe przy rejestracji oraz podatek PCC od kapitału zakładowego. Minimalny kapitał zakładowy to 5 000 zł.` },
  { q: "Ile kosztuje księgowość spółki?", a: `Spółka prowadzi pełną księgowość. Pakiety zaczynają się od ${spolkaFrom} zł netto miesięcznie, a spółki, które zakładamy, mogą korzystać z pakietu Startowego za ${spolkaStart} zł netto. Program do faktur jest w cenie.` },
  { q: "Czy jednoosobowa spółka z o.o. płaci ZUS?", a: "Tak. Jedyny wspólnik spółki z o.o. podlega ubezpieczeniom społecznym jak osoba prowadząca działalność i opłaca składkę zdrowotną. Dlatego przy jednym wspólniku przewaga spółki jest mniejsza niż przy dwóch." },
  { q: "Czego kalkulator nie uwzględnia?", a: "Kosztów prowadzenia spółki (księgowość, sprawozdanie), wynagrodzenia zarządu, estońskiego CIT, ulg podatkowych oraz podatku od dywidendy przy późniejszej wypłacie zysku zostawionego w spółce. To szacunek do rozmowy, a nie wiążące wyliczenie." },
  { q: "Czy mogę przekształcić JDG w spółkę?", a: "Tak. Jednoosobową działalność można przekształcić w jednoosobową spółkę z o.o. albo założyć nową spółkę i przenieść do niej działalność. Wybór zależy od majątku, umów i kontraktów firmy. Pomagamy policzyć i przeprowadzić oba warianty." },
];

export default function JdgVsCompanyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(siteUrl, [{ name: "Kalkulator JDG czy spółka", path: PATH }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: `Kalkulator JDG czy spółka z o.o. ${TAX.year}`, url: `${siteUrl}${PATH}`, applicationCategory: "FinanceApplication", operatingSystem: "Web", inLanguage: "pl-PL", offers: { "@type": "Offer", price: 0, priceCurrency: "PLN" }, provider: { "@id": `${siteUrl}/#firma` } }} />
      <PageHero>
        <Breadcrumbs items={[{ name: "Kalkulator JDG czy spółka" }]} />
        <div className="mt-8">
          <SectionHead as="h1" eyebrow={`Kalkulator ${TAX.year}`} title="JDG czy spółka z o.o.?" lead="Wpisz przychód i koszty. Porównamy, ile zostaje Ci w jednoosobowej działalności, a ile w spółce z o.o. z CIT 9%, dywidendą i ZUS." />
        </div>
      </PageHero>

      <section className="py-14 sm:py-20">
        <Container>
          <JdgVsCompanyCalculator />
          <p className="mt-5 max-w-4xl text-sm text-muted">
            Wynik jest szacunkiem i nie stanowi porady podatkowej. Dla spółki przyjmujemy CIT {Math.round(COMPANY.citSmall * 100)}% (mały podatnik, przychód do 2 mln euro) i 19% podatku od wypłaconej dywidendy. Dla JDG wybieramy najkorzystniejszą z trzech form opodatkowania przy pełnym ZUS. Kalkulator nie uwzględnia kosztów księgowości, ulg ani wynagrodzenia zarządu.
          </p>
        </Container>
      </section>

      <section className="border-y border-line bg-paper-2/60 py-16 sm:py-20">
        <Container>
          <SectionHead eyebrow="Dlaczego spółka" title="Co zyskujesz, przechodząc do spółki z o.o." lead="Podatki to tylko część różnicy. Spółka chroni prywatny majątek i ułatwia rozwój firmy." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="card p-7">
                <h3 className="text-2xl">{r.title}</h3>
                <p className="mt-3">{r.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <SectionHead eyebrow="Zakładanie spółek" title={`Założymy Twoją spółkę za ${companySetup.price} zł`} />
            <p className="mt-6 text-lg">
              Przeprowadzamy rejestrację w systemie S24, składamy zgłoszenia do urzędu skarbowego i CRBR, a od pierwszego dnia prowadzimy pełną księgowość. Spółki, które zakładamy, mogą korzystać z pakietu Startowego za {zl(spolkaStart)} netto miesięcznie.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/zakladanie-spolek-z-oo/">Jak zakładamy spółkę</Button>
              <Button href="/uslugi-ksiegowe-cennik/#spolka-za-1-zl" variant="ghost">
                Cennik i warunki
              </Button>
            </div>
          </div>
          <div className="card p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Przeczytaj też</p>
            <ul className="mt-4 space-y-3">
              {[
                ["/zalety-i-wady-spolki-z-o-o-w-porownaniu-z-innymi-formami-prawnymi/", "Spółka z o.o. – wady i zalety na tle innych form"],
                ["/koszty-zwiazane-z-zalozeniem-spolki-z-o-o-w-polsce/", "Ile kosztuje założenie spółki z o.o."],
                ["/ksiegowosc-spolki-z-oo/", "Księgowość spółki z o.o."],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="font-semibold text-navy underline decoration-sky-2 decoration-2 underline-offset-4 hover:text-teal">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-paper-2/60 py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHead center eyebrow="FAQ" title="JDG czy spółka: pytania i odpowiedzi" />
          <div className="mt-8">
            <Faq items={faq} />
          </div>
        </Container>
      </section>
      <IndustryLinks />
      <AreaLinks />
      <CtaBand className="pt-0 sm:pt-0" title="Policzymy, czy spółka opłaca się w Twojej firmie" text={`Dokładne wyliczenie z ulgami, kosztami i planami na kolejny rok przygotujemy po krótkiej rozmowie. Założenie spółki u nas kosztuje ${companySetup.price} zł.`} />
    </>
  );
}
