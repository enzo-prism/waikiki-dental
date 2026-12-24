import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { KeepTogether } from "@/components/keep-together";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AeoDataTable } from "@/components/aeo-table";
import { FaqJsonLd, FaqList } from "@/components/faq";
import { JsonLd } from "@/components/page-templates";
import { PatientToolWidget } from "@/components/patient-tools-interactive";
import { SeasonQuiet } from "@/components/seasonal";
import { BookStrip, Eyebrow } from "@/components/sections";
import { SedationContactActions } from "@/components/sedation-contact-actions";
import { createPageMetadata } from "@/lib/metadata";
import { findPatientTool, patientTools } from "@/lib/patient-tools";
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
  return patientTools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = findPatientTool(slug);
  if (!tool) {
    return createPageMetadata({
      title: "Patient Planning Tool",
      description: site.description,
      path: `/tools/${slug}/`,
    });
  }

  return createPageMetadata({
    title: tool.seoTitle,
    description: tool.seoDescription,
    path: `/tools/${tool.slug}/`,
  });
}

export default async function PatientToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = findPatientTool(slug);
  if (!tool) notFound();

  const url = absoluteUrl(`/tools/${tool.slug}/`);
  const otherTools = patientTools.filter((item) => item.slug !== tool.slug).slice(0, 3);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "WebApplication"],
      "@id": `${url}#tool`,
      name: tool.title,
      description: tool.seoDescription,
      url,
      applicationCategory: "HealthApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript for interactive controls",
      inLanguage: "en-US",
      dateModified: tool.updatedOn,
      lastReviewed: tool.updatedOn,
      medicalAudience: { "@type": "MedicalAudience", audienceType: "Patient" },
      reviewedBy: { "@id": doctorPersonId },
      publisher: { "@id": dentistId },
      about: tool.about,
      citation: tool.source.href,
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "[data-speakable='quick-answer']"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Planning Tools", item: absoluteUrl("/tools/") },
        { "@type": "ListItem", position: 3, name: tool.shortTitle, item: url },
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
      <FaqJsonLd path={`/tools/${tool.slug}/`} questions={tool.questions} />
      {tool.isQuietRoute ? <SeasonQuiet /> : null}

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
                  <Link href="/tools/">Planning tools</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  {tool.category}
                </li>
              </ol>
            </nav>

            <Eyebrow>{tool.eyebrow}</Eyebrow>
            <h1 className="mt-4 text-balance font-serif text-[2.4rem] font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl">
              {tool.title}
            </h1>
            <p className="mt-6 text-pretty text-lg leading-8 text-ink-muted">{tool.intro}</p>

            <div
              data-speakable="quick-answer"
              className="mt-7 rounded-2xl border border-ocean-200 bg-ocean-50/75 p-5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ocean-700">
                Quick clinical overview
              </p>
              <p className="mt-2 text-sm leading-7 text-ink sm:text-base"><KeepTogether>{tool.quickAnswer}</KeepTogether></p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-cream p-4">
              <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-ocean-50">
                <Image
                  src={doctorAvatar}
                  alt="Dr. Narodovich"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <div className="min-w-0 flex-1 text-sm">
                <p className="font-semibold text-ink">
                  Clinically reviewed by{" "}
                  <Link
                    href={doctorProfilePath}
                    className="text-ocean-700 underline underline-offset-4"
                  >
                    {doctor.name}
                  </Link>
                </p>
                <p className="text-ink-muted">
                  Roseville dentist · CA DDS #57101 · Moderate Sedation Permit #44 · Updated{" "}
                  <time dateTime={tool.updatedOn}>{formatIsoDate(tool.updatedOn)}</time>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-background py-14 sm:py-20">
          <div className="wrap max-w-4xl grid min-w-0 gap-12 [&>*]:min-w-0">
            <PatientToolWidget slug={tool.slug} />

            <div>
              <h2 className="mb-5 font-serif text-2xl font-medium text-ink sm:text-3xl">
                Reference summary
              </h2>
              <AeoDataTable table={tool.table} />
            </div>

            <div className="border-t border-line pt-12">
              <h2 className="font-serif text-3xl font-medium text-ink">Common questions</h2>
              <div className="mt-6">
                <FaqList questions={tool.questions} />
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-cream p-6 sm:p-8">
              <p className="eyebrow text-ocean-600">Related care &amp; guides in Roseville</p>
              <nav
                aria-label="Related care pages"
                className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-ocean-700 max-lg:gap-y-0 max-lg:[&_a]:inline-flex max-lg:[&_a]:min-h-11 max-lg:[&_a]:items-center"
              >
                {tool.relatedLinks.map(({ href, label }) => (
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
              <p className="mt-3 text-sm leading-7 text-ink-muted">
                Independent patient reference:{" "}
                <a className="underline underline-offset-4" href={tool.source.href}>
                  {tool.source.label}
                </a>
                . General educational information only; personalized recommendations require an
                in-person exam.
              </p>
            </div>

            <div>
              <Link
                href="/tools/"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean-700 underline underline-offset-4"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to all patient planning tools
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-surface-alt py-16">
          <div className="wrap max-w-4xl">
            <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
              More planning tools
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {otherTools.map((item) => (
                <Link
                  key={item.slug}
                  href={`/tools/${item.slug}/`}
                  className="group card flex flex-col p-5 transition hover:border-ocean-300"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ocean-600">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-ink">
                    {item.shortTitle}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-ocean-700">
                    Open tool
                    <ArrowRight
                      className="size-3.5 transition group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>

      {tool.isSedationCta ? (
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
