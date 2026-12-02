import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Container, SectionHead } from "@/components/ui";
import { cities } from "@/data/cities";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { getAllPosts } from "@/lib/posts";

/** Linki do stron lokalnych – sekcja „gdzie działamy” na podstronach. */
export function AreaLinks({ title = "Biuro rachunkowe dla firm z Twojego miasta", lead = "Wszystkich klientów obsługujemy wyłącznie online: z dedykowaną księgową i tym samym cennikiem, niezależnie od miasta.", exclude, className = "" }: { title?: string; lead?: string; exclude?: string; className?: string }) {
  return (
    <section className={`border-t border-line py-16 sm:py-20 ${className}`}>
      <Container>
        <SectionHead eyebrow="Gdzie działamy" title={title} lead={lead} />
        <ul className="mt-8 flex flex-wrap gap-3">
          {cities
            .filter((c) => c.slug !== exclude)
            .map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}/`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 font-semibold text-navy transition-colors hover:border-navy/40 hover:text-teal">
                  <MapPin className="h-4 w-4 text-teal" aria-hidden />
                  Biuro rachunkowe {c.name}
                </Link>
              </li>
            ))}
          <li>
            <Link href="/biuro-rachunkowe-online/" className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 font-semibold text-white transition-colors hover:bg-navy-2">
              Księgowość online w całej Polsce
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  );
}

/** Pełna lista usług jako linki tekstowe (uzupełnia kafle, żeby każda usługa była podlinkowana). */
export function ServiceLinks({ exclude = [] }: { exclude?: string[] }) {
  return (
    <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.98rem]">
      {services
        .filter((s) => !exclude.includes(s.slug))
        .map((s) => (
          <li key={s.slug}>
            <Link href={`/${s.slug}/`} className="font-semibold text-navy underline decoration-sky-2 decoration-2 underline-offset-4 hover:text-teal">
              {s.name}
            </Link>
          </li>
        ))}
    </ul>
  );
}

/** Lista wpisów bloga jako linki z opisem – „przeczytaj też” na stronach usług i miast. */
export function PostLinks({ slugs, limit = 3 }: { slugs?: string[]; limit?: number }) {
  const all = getAllPosts();
  const picked = (slugs?.length ? slugs.map((s) => all.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p)) : all).slice(0, limit);
  if (!picked.length) return null;
  return (
    <ul className="mt-6 divide-y divide-line border-y border-line">
      {picked.map((p) => (
        <li key={p.slug}>
          <Link href={`/${p.slug}/`} className="group flex items-start justify-between gap-6 py-4">
            <span>
              <span className="block font-display text-lg font-bold text-ink group-hover:text-teal">{p.title}</span>
              <span className="mt-1 block text-[0.95rem] text-muted">{p.excerpt}</span>
            </span>
            <ArrowRight className="mt-1.5 h-5 w-5 shrink-0 text-teal transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

const colsLg: Record<number, string> = { 1: "", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

/** Branże: duże karty ze zdjęciem dla specjalizacji (budownictwo, deweloperzy), pod nimi pozostałe branże w jednym rzędzie. */
export function IndustryLinks({ exclude, title = "Specjalizacja: budownictwo i deweloperzy", lead = "Najlepiej znamy firmy budowlane i deweloperów, ale prowadzimy też księgowość w innych branżach. Każda ma swoje stawki VAT, obowiązki i typowe pułapki.", className = "" }: { exclude?: string; title?: string; lead?: string; className?: string }) {
  const list = industries.filter((i) => i.slug !== exclude);
  const focus = list.filter((i) => i.focus);
  const rest = list.filter((i) => !i.focus);
  return (
    <section className={`border-t border-line py-16 sm:py-20 ${className}`}>
      <Container>
        <SectionHead eyebrow="Branże" title={title} lead={lead} />
        {focus.length > 0 && (
          <ul className={`mt-10 grid gap-5 ${focus.length > 1 ? "md:grid-cols-2" : ""}`}>
            {focus.map((i) => (
              <li key={i.slug}>
                <Link href={`/${i.slug}/`} className="on-dark group relative flex h-72 flex-col justify-end overflow-hidden rounded-[1.75rem] bg-navy p-7 text-white sm:h-80 sm:p-8">
                  <Image src={`/images/photos/${i.photo}.webp`} alt="" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-navy/10" />
                  <span className="relative">
                    <span className="inline-block rounded-full bg-sky px-3 py-1 text-xs font-bold text-navy">Specjalizacja</span>
                    <span className="mt-3 block font-display text-[1.7rem] font-bold leading-tight text-white sm:text-[2rem]">{i.name}</span>
                    <span className="mt-1 block max-w-md text-white/80">{i.highlights.slice(0, 2).join(" · ")}</span>
                    <span className="mt-5 inline-flex items-center gap-2 font-semibold text-sky">
                      Księgowość {i.forWhom}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {rest.length > 0 && (
          <>
            <p className="mt-12 text-sm font-semibold uppercase tracking-[0.14em] text-muted">Obsługujemy też</p>
            <ul className={`mt-4 grid gap-3 sm:grid-cols-2 ${colsLg[rest.length] ?? "lg:grid-cols-3"}`}>
              {rest.map((i) => (
                <li key={i.slug}>
                  <Link href={`/${i.slug}/`} className="card group flex h-full items-center justify-between gap-3 px-5 py-4 transition-colors hover:border-navy/40">
                    <span className="font-display text-[1.05rem] font-bold leading-snug text-ink group-hover:text-teal">{i.name}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-teal transition-transform group-hover:translate-x-1" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </Container>
    </section>
  );
}
