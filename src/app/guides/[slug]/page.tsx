import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { KeepTogether } from "@/components/keep-together";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BadgeCheck } from "lucide-react";
import { AeoDataTable } from "@/components/aeo-table";
import { FaqJsonLd, FaqList } from "@/components/faq";
import { JsonLd } from "@/components/page-templates";
import { SeasonQuiet } from "@/components/seasonal";
import { BookStrip, Eyebrow } from "@/components/sections";
import { SedationContactActions } from "@/components/sedation-contact-actions";
import { createPageMetadata } from "@/lib/metadata";
import { findPatientGuide, patientGuides, relatedPatientGuides } from "@/lib/patient-guides";
import {
  absoluteUrl,
  dentistId,
  doctor,
  doctorAvatar,
  doctorPersonId,
  doctorProfilePath,
  formatIsoDate,
  scheduleHref,
  sedationConsultHref,
  site,
} from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return patientGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = findPatientGuide(slug);
  if (!guide) {
    return createPageMetadata({
      title: "Patient Guide",
      description: site.description,
      path: `/guides/${slug}/`,
    });
  }

  return createPageMetadata({
    title: guide.seoTitle,
    description: guide.seoDescription,
    path: `/guides/${guide.slug}/`,
  });
}

export default async function PatientGuideArticlePage({ params }: Props) {
  const { slug } = await params;
  const guide = findPatientGuide(slug);
  if (!guide) notFound();

  const url = absoluteUrl(`/guides/${guide.slug}/`);
  const otherGuides = relatedPatientGuides(guide);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["Article", "MedicalWebPage"],
      "@id": `${url}#article`,
      headline: guide.title,
      description: guide.seoDescription,
      url,
      datePublished: guide.publishedOn,
      dateModified: guide.updatedOn,
      inLanguage: "en-US",
      medicalAudience: { "@type": "MedicalAudience", audienceType: "Patient" },
      // Only claim a clinical review once Dr. Narodovich has done one.
      ...(guide.reviewedOn
        ? {
            author: { "@id": doctorPersonId },
            reviewedBy: { "@id": doctorPersonId },
            lastReviewed: guide.reviewedOn,
          }
        : { author: { "@id": dentistId } }),
      publisher: { "@id": dentistId },
      about: guide.about,
      citation: [guide.source, guide.secondSource, guide.professionalRecord].flatMap((item) =>
        item ? [item.href] : [],
      ),
      image: absoluteUrl("/social/waikiki-dental-share-v3.jpg"),
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "[data-speakable='quick-answer']"],
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Patient Guides", item: absoluteUrl("/guides/") },
        { "@type": "ListItem", position: 3, name: guide.title, item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <FaqJsonLd path={`/guides/${guide.slug}/`} questions={guide.questions} />
      {guide.isSedationTopic ? <SeasonQuiet /> : null}

      <article>
        <section className="bg-surface-alt py-14 sm:py-20">
          <div className="wrap max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/guides/">Patient guides</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  {guide.category}
                </li>
              </ol>
            </nav>

            <Eyebrow>
              {guide.category} · {guide.readingTime}
            </Eyebrow>
            <h1 className="mt-4 text-balance font-serif text-[2.4rem] font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl">
              {guide.title}
            </h1>
            <p className="mt-6 text-pretty text-lg leading-8 text-ink-muted">
              {guide.intro}
            </p>

            <div
              data-speakable="quick-answer"
              className="mt-7 rounded-2xl border border-ocean-200 bg-ocean-50/75 p-5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ocean-700">
                Quick answer
              </p>
              <p className="mt-2 text-sm leading-7 text-ink sm:text-base">
                <KeepTogether>{guide.quickAnswer}</KeepTogether>
              </p>
            </div>
            {guide.isUrgentTopic ? (
              <p className="mt-4 leading-7 text-ink">
                In or near Roseville, CA? Call{" "}
                <a
                  className="inline-block font-semibold text-ocean-700 underline underline-offset-4"
                  href={site.phoneHref}
                >
                  {site.phone}
                </a>{" "}
                Monday to Friday and ask about the next opening.
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-cream p-4">
              {guide.reviewedOn ? (
                <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-ocean-50">
                  <Image
                    src={doctorAvatar}
                    alt="Dr. Narodovich"
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
              ) : null}
              <div className="min-w-0 flex-1 text-sm">
                <p className="font-semibold text-ink">
                  {guide.reviewedOn ? (
                    <>
                      Reviewed by{" "}
                      <Link
                        href={doctorProfilePath}
                        className="text-ocean-700 underline underline-offset-4"
                      >
                        {doctor.name}
                      </Link>
                    </>
                  ) : (
                    `Published by ${site.name}`
                  )}
                </p>
                <p className="text-ink-muted">
                  {guide.reviewedOn
                    ? "Roseville dentist · California DDS #57101 · Moderate Sedation Permit #44 · Updated "
                    : "General information, not a diagnosis · Updated "}
                  <time dateTime={guide.updatedOn} className="inline-block">
                    {formatIsoDate(guide.updatedOn)}
                  </time>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-background py-14 sm:py-20">
          <div className="wrap max-w-4xl">
            <div className="mb-12">
              <AeoDataTable table={guide.table} />
            </div>

            <div className="grid gap-10">
              {guide.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-serif text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                    {section.heading}
                  </h2>
                  <p className="mt-3 text-base leading-8 text-ink-muted sm:text-lg">
                    <KeepTogether>{section.body}</KeepTogether>
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-14 border-t border-line pt-12">
              <h2 className="font-serif text-3xl font-medium text-ink">
                Common questions
              </h2>
              <div className="mt-6">
                <FaqList questions={guide.questions} />
              </div>
            </div>

            <div className="mt-12 rounded-3xl border border-line bg-cream p-6 sm:p-8">
              <p className="eyebrow text-ocean-600">Next steps in Roseville</p>
              <nav
                aria-label="Related care pages"
                className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-ocean-700 max-lg:gap-y-0 max-lg:[&_a]:inline-flex max-lg:[&_a]:min-h-11 max-lg:[&_a]:items-center"
              >
                {guide.relatedLinks.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="underline underline-offset-4 hover:text-ocean-900"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
              <p className="mt-6 text-sm leading-7 text-ink-muted">
                Visit Waikiki Dental at <KeepTogether>{site.address}</KeepTogether>, or call/text{" "}
                <a className="inline-block underline" href={site.phoneHref}>
                  {site.phone}
                </a>{" "}
                Monday through Friday.
              </p>
              {guide.professionalRecord ? (
                <p className="mt-3 flex items-start gap-2 text-sm leading-7 text-ink-muted">
                  <BadgeCheck className="mt-1.5 size-4 text-ocean-600" aria-hidden="true" />
                  <span>
                    State license verification:{" "}
                    <a className="underline" href={guide.professionalRecord.href}>
                      {guide.professionalRecord.label}
                    </a>{" "}
                    showed current-active status when checked {guide.professionalRecord.checked}.
                  </span>
                </p>
              ) : null}
              <p className="mt-3 text-sm leading-7 text-ink-muted">
                Independent patient guide:{" "}
                <a className="underline underline-offset-4" href={guide.source.href}>
                  {guide.source.label}
                </a>
                {guide.secondSource ? (
                  <>
                    {" "}and{" "}
                    <a className="underline underline-offset-4" href={guide.secondSource.href}>
                      {guide.secondSource.label}
                    </a>
                  </>
                ) : null}
                . General information only; Dr. Narodovich provides personalized recommendations
                after an exam.
              </p>
            </div>

            <div className="mt-12">
              <Link
                href="/guides/"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean-700 underline underline-offset-4"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to all Roseville patient guides
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-surface-alt py-16">
          <div className="wrap max-w-4xl">
            <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
              More patient guides
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {otherGuides.map((item) => (
                <Link
                  key={item.slug}
                  href={`/guides/${item.slug}/`}
                  className="group card flex flex-col p-5 transition hover:border-ocean-300"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ocean-600">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-ink">
                    {item.title}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-ocean-700">
                    Read guide
                    <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>

      {guide.isSedationTopic ? (
        <section className="border-t border-line bg-cream">
          <div className="wrap py-12">
            <h2 className="font-serif text-3xl text-ink">
              Ready to talk through sedation dentistry in Roseville?
            </h2>
            <p className="mt-2 max-w-xl text-ink-muted">
              Our Roseville front desk arranges sedation consultations directly by phone or text.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={sedationConsultHref} className="btn btn-sunset">
                Consultation contacts
              </a>
              <SedationContactActions />
            </div>
            <Link
              href={scheduleHref}
              className="mt-5 inline-block text-sm font-semibold text-ocean-700 underline underline-offset-4 max-lg:mt-2 max-lg:inline-flex max-lg:min-h-11 max-lg:items-center"
            >
              Request a routine dental visit
            </Link>
          </div>
        </section>
      ) : (
        <BookStrip />
      )}
    </>
  );
}
