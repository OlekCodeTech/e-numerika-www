import Link from "next/link";
import Faq from "@/components/Faq";
import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import TaxFormCalculator from "@/components/TaxFormCalculator";
import { CtaBand, PageHero } from "@/components/blocks";
import { AreaLinks, PostLinks } from "@/components/seo-blocks";
import { Breadcrumbs, Button, Container, SectionHead } from "@/components/ui";
import { zl } from "@/data/pricing";
import { TAX } from "@/data/tax";
import { pageMeta } from "@/lib/seo";
import { siteUrl } from "@/lib/utils";

const PATH = "/kalkulator-formy-opodatkowania/";
const n2 = (n: number) => n.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const metadata = pageMeta({
  path: PATH,
  title: `Kalkulator formy opodatkowania ${TAX.year} – skala, liniowy, ryczałt`,
  description: `Skala podatkowa, podatek liniowy czy ryczałt? Kalkulator ${TAX.year} dla JDG policzy podatek, składkę zdrowotną i ZUS oraz pokaże, ile zostaje na rękę w każdej formie.`,
});

const forms = [
  {
    name: "Skala podatkowa",
    rate: `12% do ${zl(TAX.scale.threshold)} dochodu, powyżej 32%`,
    health: "9% dochodu, bez odliczenia",
    good: "Niższe dochody, wysokie koszty, wspólne rozliczenie z małżonkiem, ulgi (np. na dzieci).",
    text: `Jedyna forma z kwotą wolną od podatku: pierwsze ${zl(30_000)} dochodu w roku nie jest opodatkowane. Po przekroczeniu ${zl(TAX.scale.threshold)} stawka rośnie do 32%, a składka zdrowotna pozostaje na poziomie 9%, dlatego przy wysokich dochodach skala szybko przegrywa.`,
  },
  {
    name: "Podatek liniowy",
    rate: "19% niezależnie od dochodu",
    health: `4,9% dochodu, odliczenie do ${zl(TAX.health.flatDeductionLimit)} rocznie`,
    good: "Wysokie dochody i realne koszty prowadzenia firmy.",
    text: "Stała stawka podatku i niższa składka zdrowotna. W zamian tracisz kwotę wolną, wspólne rozliczenie z małżonkiem i większość ulg. Zwykle zaczyna się opłacać, gdy dochód wyraźnie przekracza drugi próg skali.",
  },
  {
    name: "Ryczałt",
    rate: "od 2% do 17% przychodu, zależnie od rodzaju działalności",
    health: `stała: ${n2(TAX.health.lump[0].monthly)}, ${n2(TAX.health.lump[1].monthly)} lub ${n2(TAX.health.lump[2].monthly)} zł miesięcznie`,
    good: "Niskie koszty, wysoka marża, prosta ewidencja.",
    text: "Podatek płacisz od przychodu, więc kosztów nie odliczasz. Im mniej wydajesz na prowadzenie firmy, tym ryczałt korzystniejszy. Stawka wynika z rodzaju wykonywanych usług, a nie z wyboru, i nie każda działalność może z niego korzystać.",
  },
];

const faq = [
  { q: "Która forma opodatkowania jest najkorzystniejsza?", a: "Nie ma jednej odpowiedzi. Przy niskich kosztach i niskiej stawce zwykle wygrywa ryczałt, przy wysokich dochodach i realnych kosztach podatek liniowy, a przy niższych dochodach lub rozliczeniu z małżonkiem skala podatkowa. Kalkulator pokazuje różnicę dla Twoich liczb." },
  { q: "Do kiedy można zmienić formę opodatkowania?", a: "Oświadczenie o wyborze lub zmianie formy składa się w CEIDG do 20. dnia miesiąca następującego po miesiącu, w którym osiągnięto pierwszy przychód w danym roku. Kto pierwszy przychód ma w styczniu, ma czas do 20 lutego." },
  { q: "Czy kalkulator uwzględnia składkę zdrowotną?", a: `Tak. Na skali liczy 9% dochodu, na podatku liniowym 4,9% z odliczeniem do ${zl(TAX.health.flatDeductionLimit)} rocznie, a na ryczałcie stałą składkę zależną od przychodu. Na skali i liniowym stosuje minimalną składkę ${n2(TAX.health.minMonthly)} zł miesięcznie.` },
  { q: "Czego kalkulator nie uwzględnia?", a: "Ulg podatkowych, wspólnego rozliczenia z małżonkiem, innych źródeł dochodu, IP Box, ulgi dla seniora ani Małego ZUS Plus. Nie sprawdza też, czy Twoja działalność może korzystać z ryczałtu. To szacunek do rozmowy, a nie wiążące wyliczenie." },
  { q: "Jaką stawkę ryczałtu wybrać?", a: "Stawkę określają przepisy na podstawie rodzaju wykonywanych czynności. Programiści najczęściej stosują 12%, większość usług 8,5%, budownictwo i transport 5,5%, a handel 3%. Przy mieszanej działalności przychody dzieli się między stawki." },
  { q: "Czy pomożecie wybrać i zgłosić formę opodatkowania?", a: "Tak. Liczymy warianty na Twoich danych, uwzględniamy ulgi i sytuację rodzinną, a następnie składamy zmianę w CEIDG w Twoim imieniu." },
];

export default function TaxFormPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(siteUrl, [{ name: "Kalkulator formy opodatkowania", path: PATH }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: `Kalkulator formy opodatkowania ${TAX.year}`, url: `${siteUrl}${PATH}`, applicationCategory: "FinanceApplication", operatingSystem: "Web", inLanguage: "pl-PL", offers: { "@type": "Offer", price: 0, priceCurrency: "PLN" }, provider: { "@id": `${siteUrl}/#firma` } }} />
      <PageHero>
        <Breadcrumbs items={[{ name: "Kalkulator formy opodatkowania" }]} />
        <div className="mt-8">
          <SectionHead as="h1" eyebrow={`Kalkulator ${TAX.year}`} title="Skala, podatek liniowy czy ryczałt?" lead="Wpisz miesięczny przychód i koszty. Kalkulator policzy podatek, składkę zdrowotną i ZUS w trzech formach opodatkowania i pokaże, ile zostaje Ci na rękę." />
        </div>
      </PageHero>

      <section className="py-14 sm:py-20">
        <Container>
          <TaxFormCalculator />
          <p className="mt-5 max-w-4xl text-sm text-muted">
            Wynik jest szacunkiem dla jednoosobowej działalności i nie stanowi porady podatkowej. Kalkulator nie uwzględnia ulg, wspólnego rozliczenia z małżonkiem ani innych źródeł dochodu. Przed zmianą formy opodatkowania warto policzyć swoją sytuację z księgową.
          </p>
        </Container>
      </section>

      <section className="border-y border-line bg-paper-2/60 py-16 sm:py-20">
        <Container>
          <SectionHead eyebrow="Trzy formy" title="Czym różnią się formy opodatkowania" lead="Jednoosobowa działalność może rozliczać podatek dochodowy na trzy sposoby. Różnią się stawką, składką zdrowotną i tym, czy odliczasz koszty." />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {forms.map((f) => (
              <div key={f.name} className="card p-7">
                <h3 className="text-2xl">{f.name}</h3>
                <p className="mt-3">{f.text}</p>
                <dl className="mt-5 space-y-3 border-t border-line pt-5 text-[0.95rem]">
                  <div>
                    <dt className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">Podatek</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{f.rate}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">Składka zdrowotna</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{f.health}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">Kiedy się sprawdza</dt>
                    <dd className="mt-0.5 text-ink">{f.good}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Założenia" title={`Jak liczymy w ${TAX.year} roku`} />
            <table className="tnum mt-8 w-full text-left text-[0.97rem]">
              <tbody className="divide-y divide-line border-y border-line">
                {[
                  ["Próg skali podatkowej", zl(TAX.scale.threshold)],
                  ["Kwota zmniejszająca podatek", `${zl(TAX.scale.reduction)} rocznie`],
                  ["Pełne składki społeczne z chorobowym i FP", `${n2(TAX.zus.full)} zł / mies.`],
                  ["Preferencyjne składki społeczne", `${n2(TAX.zus.preferential)} zł / mies.`],
                  ["Minimalna składka zdrowotna", `${n2(TAX.health.minMonthly)} zł / mies.`],
                  ["Limit odliczenia zdrowotnej (liniowy)", `${zl(TAX.health.flatDeductionLimit)} rocznie`],
                  [`Zdrowotna na ryczałcie do ${zl(TAX.health.lump[0].upTo)} przychodu`, `${n2(TAX.health.lump[0].monthly)} zł / mies.`],
                  [`Zdrowotna na ryczałcie do ${zl(TAX.health.lump[1].upTo)} przychodu`, `${n2(TAX.health.lump[1].monthly)} zł / mies.`],
                  ["Zdrowotna na ryczałcie powyżej tej kwoty", `${n2(TAX.health.lump[2].monthly)} zł / mies.`],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row" className="py-3 pr-4 font-normal text-body">
                      {k}
                    </th>
                    <td className="py-3 text-right font-semibold text-ink">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-muted">Składki społeczne odliczamy od dochodu (skala, liniowy) lub od przychodu (ryczałt). Wartości na kolejny rok podmienimy po ich ogłoszeniu.</p>
          </div>
          <div>
            <SectionHead eyebrow="Termin" title="Kiedy zgłosić zmianę formy" />
            <p className="mt-6 text-lg">
              Formę opodatkowania wybierasz raz na rok. Zmianę zgłaszasz w CEIDG do 20. dnia miesiąca następującego po miesiącu, w którym pojawił się pierwszy przychód w nowym roku. Po tym terminie zostajesz przy dotychczasowej formie do końca grudnia.
            </p>
            <p className="mt-4 text-lg">
              Dlatego warianty najlepiej policzyć w grudniu lub styczniu, na danych z całego mijającego roku. Robimy to w ramach{" "}
              <Link href="/doradztwo-podatkowe/" className="font-semibold text-navy underline decoration-sky-2 decoration-2 underline-offset-4 hover:text-teal">
                wsparcia podatkowego
              </Link>{" "}
              i bieżącej{" "}
              <Link href="/ksiegowosc-jdg/" className="font-semibold text-navy underline decoration-sky-2 decoration-2 underline-offset-4 hover:text-teal">
                księgowości JDG
              </Link>
              .
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/kontakt/#formularz">Zapytaj o wyliczenie</Button>
              <Button href="/kalkulator-ksiegowosci/" variant="ghost">
                Ile kosztuje księgowość?
              </Button>
            </div>
            <div className="mt-12">
              <h2 className="text-[1.7rem]">Poradniki</h2>
              <PostLinks limit={2} />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-paper-2/60 py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHead center eyebrow="FAQ" title="Forma opodatkowania: pytania i odpowiedzi" />
          <div className="mt-8">
            <Faq items={faq} />
          </div>
        </Container>
      </section>
      <AreaLinks />
      <CtaBand className="pt-0 sm:pt-0" title="Policzymy to na Twoich prawdziwych liczbach" text="Kalkulator pokazuje kierunek. Dokładne wyliczenie z ulgami, sytuacją rodzinną i planami na kolejny rok przygotujemy po krótkiej rozmowie." />
    </>
  );
}
