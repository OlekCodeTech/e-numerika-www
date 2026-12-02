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

/** Kafle branż – „księgowość dla …”. */
export function IndustryLinks({ exclude, title = "Specjalizacja: budownictwo i deweloperzy", lead = "Najlepiej znamy firmy budowlane i deweloperów, ale prowadzimy też księgowość w innych branżach. Każda ma swoje stawki VAT, obowiązki i typowe pułapki.", className = "" }: { exclude?: string; title?: string; lead?: string; className?: string }) {
  return (
    <section className={`border-t border-line py-16 sm:py-20 ${className}`}>
      <Container>
        <SectionHead eyebrow="Branże" title={title} lead={lead} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries
            .filter((i) => i.slug !== exclude)
            .map((i) => (
              <li key={i.slug}>
                <Link href={`/${i.slug}/`} className={`group flex h-full items-center justify-between gap-4 rounded-[1.75rem] border p-6 transition-colors ${i.focus ? "on-dark border-navy bg-navy text-white hover:bg-navy-2" : "border-line bg-card hover:border-navy/40"}`}>
                  <span>
                    {i.focus && <span className="mb-2 inline-block rounded-full bg-sky px-2.5 py-0.5 text-xs font-bold text-navy">Specjalizacja</span>}
                    <span className={`block font-display text-xl font-bold ${i.focus ? "text-white" : "text-ink group-hover:text-teal"}`}>{i.name}</span>
                    <span className={`mt-1 block text-[0.95rem] ${i.focus ? "text-white/70" : "text-muted"}`}>Księgowość {i.forWhom}</span>
                  </span>
                  <ArrowRight className={`h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 ${i.focus ? "text-sky" : "text-teal"}`} aria-hidden />
                </Link>
              </li>
            ))}
        </ul>
      </Container>
    </section>
  );
}
