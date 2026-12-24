import Link from "next/link";
import { careGuides, visibleCareQuestions } from "@/lib/care-guides";
import { site } from "@/lib/site";
import { AeoDataTable } from "./aeo-table";
import { KeepTogether } from "./keep-together";
import { FaqJsonLd, FaqList } from "./faq";

export function ConsultationAnswer({ slug }: { slug: string }) {
  const answer = careGuides[slug]?.consultation;
  if (!answer) return null;

  return (
    <div id="first-visit" className="max-w-2xl scroll-mt-28">
      <h2 className="font-serif text-2xl font-medium text-ink">{answer.question}</h2>
      <p className="mt-3 leading-8 text-ink-muted"><KeepTogether>{answer.answer}</KeepTogether></p>
    </div>
  );
}

export function CareGuide({ slug }: { slug: string }) {
  const guide = careGuides[slug];
  if (!guide) return null;

  return (
    <section className="bg-surface-alt py-16 sm:py-24" aria-labelledby="care-guide-title">
      <FaqJsonLd path={`/${slug}/`} questions={visibleCareQuestions(guide)} />
      <div className="wrap max-w-4xl">
        <h2 id="care-guide-title" className="font-serif text-3xl font-medium text-ink sm:text-4xl">
          {guide.title ?? "Answers before you choose your care."}
        </h2>
        {guide.quickAnswer ? (
          <div className="mt-7 rounded-2xl border border-ocean-200 bg-ocean-50/75 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ocean-700">
              Quick answer
            </p>
            <p className="mt-2 leading-7 text-ink"><KeepTogether>{guide.quickAnswer}</KeepTogether></p>
          </div>
        ) : null}
        {guide.table ? (
          <div className="mt-6">
            <AeoDataTable table={guide.table} />
          </div>
        ) : null}
        <div className="mt-10 grid gap-10">
          {guide.sections.map(({ heading, body }) => (
            <article key={heading}>
              <h3 className="font-serif text-2xl font-medium text-ink">{heading}</h3>
              <p className="mt-3 leading-8 text-ink-muted"><KeepTogether>{body}</KeepTogether></p>
            </article>
          ))}
        </div>
        <h2 className="mt-14 font-serif text-3xl font-medium text-ink">Common questions</h2>
        <div className="mt-6">
          <FaqList questions={guide.questions} />
        </div>
        <nav aria-label="Explore your care" className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-ocean-700 max-lg:gap-y-0 max-lg:[&_a]:inline-flex max-lg:[&_a]:min-h-11 max-lg:[&_a]:items-center">
          {guide.links.map(({ href, label }) => <Link className="underline underline-offset-4" key={href} href={href}>{label}</Link>)}
        </nav>
        {guide.relatedGuides && guide.relatedGuides.length > 0 ? (
          <div className="mt-6 rounded-2xl border border-line bg-cream p-5">
            <p className="eyebrow text-ocean-600">Related Roseville patient guides</p>
            <ul className="mt-3 link-list grid gap-x-6 text-sm font-semibold text-ocean-700 sm:grid-cols-2">
              {guide.relatedGuides.map(({ href, label }) => (
                <li key={href}>
                  <Link className="underline underline-offset-4 hover:text-ocean-900" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <p className="mt-8 text-sm leading-7 text-ink-muted">
          Visit our Roseville office at <KeepTogether>{site.address}</KeepTogether>, or call <a className="inline-block underline" href={site.phoneHref}>{site.phone}</a> to check availability.
        </p>
        {guide.professionalRecord ? <p className="mt-4 text-sm leading-7 text-ink-muted">State license verification: <a className="underline" href={guide.professionalRecord.href}>{guide.professionalRecord.label}</a> showed current-active status when checked <span className="inline-block">{guide.professionalRecord.checked}</span>. During your consultation, we confirm who will administer and monitor your care.</p> : null}
        <p className="mt-4 text-sm leading-7 text-ink-muted">
          Independent patient guide: <a className="underline underline-offset-4" href={guide.source.href}>{guide.source.label}</a>.
          {" "}General information only; Dr. Narodovich provides personalized recommendations after an exam.
        </p>
      </div>
    </section>
  );
}
