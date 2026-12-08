import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarCheck } from "lucide-react";
import { OfficeContactLinks } from "@/components/office-contact-links";
import { JsonLd } from "@/components/page-templates";
import { BookStrip, Eyebrow } from "@/components/sections";
import { createPageMetadata } from "@/lib/metadata";
import { patientGuides } from "@/lib/patient-guides";
import {
  absoluteUrl,
  dentistId,
  doctor,
  doctorAvatar,
  doctorProfilePath,
  scheduleHref,
} from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Roseville Sedation & Dental Care Guides",
  description:
    "Plain-language guides from Dr. Michael Narodovich on IV sedation, oral sedation, dental implants, lab-made crowns, and dental anxiety in Roseville, CA.",
  path: "/guides/",
});

export default function GuidesHubPage() {
  const hubUrl = absoluteUrl("/guides/");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${hubUrl}#webpage`,
      url: hubUrl,
      name: "Roseville Dental Care & Sedation Guides",
      description:
        "Patient education guides on IV sedation, oral conscious sedation, dental implants, two-visit lab-made crowns, and returning to the dentist in Roseville, CA.",
      isPartOf: { "@id": absoluteUrl("/#website") },
      about: { "@id": dentistId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: patientGuides.map((guide, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: guide.title,
          url: absoluteUrl(`/guides/${guide.slug}/`),
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Patient Guides", item: hubUrl },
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

      <section className="bg-surface-alt py-16 sm:py-20">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                Patient guides
              </li>
            </ol>
          </nav>

          <Eyebrow>Patient education in Roseville, CA</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-balance font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Clear answers before your visit.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-ink-muted">
            Straightforward guides reviewed by Dr. Michael Narodovich, DMD covering
            monitored IV sedation, oral conscious sedation, dental implants,
            two-visit lab-made crowns, and written estimates for patients across
            Roseville, Granite Bay, Rocklin, and Lincoln.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={scheduleHref} className="btn btn-sunset">
              <CalendarCheck className="size-4" aria-hidden="true" />
              Request Appointment
            </Link>
            <OfficeContactLinks />
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {patientGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}/`}
                className="group card flex flex-col p-7 transition hover:border-ocean-300"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ocean-600">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="size-3.5" aria-hidden="true" />
                    {guide.category}
                  </span>
                  <span className="text-ink-soft">{guide.readingTime}</span>
                </div>
                <h2 className="mt-4 font-serif text-2xl font-medium leading-snug tracking-tight text-ink">
                  {guide.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-ink-muted">
                  {guide.summary}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ocean-700">
                  Read guide
                  <ArrowRight
                    className="size-4 transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-col gap-6 rounded-3xl border border-line bg-cream p-7 sm:flex-row sm:items-center sm:p-8">
            <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-line bg-ocean-50">
              <Image
                src={doctorAvatar}
                alt="Dr. Michael Narodovich, DMD"
                fill
                sizes="64px"
                className="object-cover"
              />
            </span>
            <div>
              <p className="eyebrow text-ocean-600">Reviewed by {doctor.name}</p>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-ink-muted">
                Every guide reflects Waikiki Dental&rsquo;s verified Roseville clinical facts. Explore{" "}
                <Link className="font-semibold text-ocean-700 underline underline-offset-4" href="/iv-sedation/">
                  IV sedation dentistry
                </Link>
                ,{" "}
                <Link className="font-semibold text-ocean-700 underline underline-offset-4" href="/oral-sedation/">
                  oral conscious sedation
                </Link>
                ,{" "}
                <Link className="font-semibold text-ocean-700 underline underline-offset-4" href="/roseville-dental-implants/">
                  dental implants
                </Link>
                ,{" "}
                <Link className="font-semibold text-ocean-700 underline underline-offset-4" href="/dental-crowns/">
                  two-visit lab-made crowns
                </Link>
                ,{" "}
                <Link className="font-semibold text-ocean-700 underline underline-offset-4" href={doctorProfilePath}>
                  Dr. Narodovich&rsquo;s California licenses
                </Link>
                , or{" "}
                <Link className="font-semibold text-ocean-700 underline underline-offset-4" href="/roseville-dental-care/">
                  all Roseville dental services
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <BookStrip />
    </>
  );
}
