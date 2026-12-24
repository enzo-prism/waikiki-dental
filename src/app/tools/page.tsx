import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Compass } from "lucide-react";
import { OfficeContactLinks } from "@/components/office-contact-links";
import { JsonLd } from "@/components/page-templates";
import { BookStrip, Eyebrow } from "@/components/sections";
import { createPageMetadata } from "@/lib/metadata";
import { patientTools } from "@/lib/patient-tools";
import {
  absoluteUrl,
  dentistId,
  doctor,
  doctorAvatar,
  doctorProfilePath,
  scheduleHref,
} from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Dental & Sedation Planning Tools",
  description:
    "Private browser-only patient planning tools from Waikiki Dental in Roseville: MDAS dental anxiety quiz, CA sedation permit lookup, emergency triage, and treatment comparison.",
  path: "/tools/",
});

export default function ToolsHubPage() {
  const hubUrl = absoluteUrl("/tools/");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${hubUrl}#webpage`,
      url: hubUrl,
      name: "Interactive Dental & Sedation Planning Tools",
      description:
        "Privacy-safe browser-only patient planning tools reviewed by Dr. Narodovich in Roseville, CA.",
      isPartOf: { "@id": absoluteUrl("/#website") },
      about: { "@id": dentistId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: patientTools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.title,
          url: absoluteUrl(`/tools/${tool.slug}/`),
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Planning Tools", item: hubUrl },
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
                Planning tools
              </li>
            </ol>
          </nav>

          <Eyebrow>Private browser-only patient tools</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-balance font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Plan your dental visit at your own pace.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-ink-muted">
            Five practical tools designed to remove fear of the unknown before you ever
            pick up the phone. Everything runs strictly in your browser—nothing you click
            or select is saved or transmitted.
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
            {patientTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}/`}
                className="group card flex flex-col p-7 md:max-lg:last:odd:col-span-2 transition hover:border-ocean-300"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ocean-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="size-3.5" aria-hidden="true" />
                    {tool.category}
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-2xl font-medium leading-snug tracking-tight text-ink">
                  {tool.shortTitle}
                </h2>
                <p className="mt-3 text-sm leading-7 text-ink-muted">{tool.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ocean-700">
                  Open tool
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
                alt="Dr. Narodovich"
                fill
                sizes="64px"
                className="object-cover"
              />
            </span>
            <div>
              <p className="eyebrow text-ocean-600">Clinically aligned with {doctor.name}</p>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-ink-muted">
                These planning guides are general educational tools and never replace an
                in-person exam. Pair them with our{" "}
                <Link
                  className="font-semibold text-ocean-700 underline underline-offset-4"
                  href="/guides/"
                >
                  Roseville patient guides
                </Link>
                ,{" "}
                <Link
                  className="font-semibold text-ocean-700 underline underline-offset-4"
                  href="/iv-sedation/"
                >
                  IV sedation dentistry page
                </Link>
                , or{" "}
                <Link
                  className="font-semibold text-ocean-700 underline underline-offset-4"
                  href={doctorProfilePath}
                >
                  verified California Dental Board credentials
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
