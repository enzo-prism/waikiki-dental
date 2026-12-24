import {
  careGuides,
  oralSedationGuide,
  visibleCareQuestions,
} from "@/lib/care-guides";
import { localAreas } from "@/lib/local-areas";
import { patientGuides } from "@/lib/patient-guides";
import { patientTools } from "@/lib/patient-tools";
import {
  absoluteUrl,
  doctor,
  doctorProfilePath,
  hours,
  mediCalNotice,
  ownership,
  paymentOptions,
  reviewStats,
  scheduleHref,
  services,
  site,
  siteLastUpdated,
} from "@/lib/site";

export const dynamic = "force-static";

function markdownTable(headers: string[], rows: string[][]): string[] {
  const esc = (cell: string) => cell.replace(/\|/g, "\\|");
  return [
    `| ${headers.map(esc).join(" | ")} |`,
    `| ${headers.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(esc).join(" | ")} |`),
  ];
}

/**
 * llms-full.txt: complete plain-markdown corpus derived from Waikiki Dental's
 * verified clinical source modules for AI retrieval and answer engines.
 */
function buildLlmsFullTxt() {
  const lines: string[] = [];
  const push = (...items: string[]) => lines.push(...items);

  push(
    `# ${site.name} — Complete Clinical & Practice Reference (Roseville, CA)`,
    "",
    `> Canonical domain: ${absoluteUrl("/")} | Last updated: ${siteLastUpdated} | Concise index: ${absoluteUrl("/llms.txt")}`,
    "",
    "## Practice Identity & Disambiguation",
    "",
    `- Practice: ${site.name} (located in Roseville, California — Placer County, NOT Waikiki, Hawaii)`,
    `- Lead Dentist: ${doctor.name} (${doctor.role})`,
    `- Ownership: ${ownership.trustLead} ${ownership.trustSupport}`,
    `- Address: ${site.address}`,
    `- Phone / Text: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Routine appointment requests (front desk confirms by call, text or email): ${absoluteUrl(scheduleHref)}`,
    "- IV & oral sedation consultations: call or text (916) 772-6248 directly.",
    `- Weekday Hours: ${hours.map(([day, range]) => `${day}: ${range}`).join(" | ")}`,
    `- Payment: ${paymentOptions.items.join(", ")}. ${mediCalNotice}`,
    `- Verified Google reviews: ${reviewStats.rating.toFixed(1)} stars across ${reviewStats.count} reviews (verified ${reviewStats.verifiedOn})`,
    `- Doctor profile: ${absoluteUrl(doctorProfilePath)}`,
    ...doctor.licenseRecords.map(
      (r) => `- Verified CA DCA record (${doctor.licenseRecordsChecked}): ${r.name} — ${r.url}`,
    ),
    "- Not offered: Same-day (CEREC) crowns, dental bonding, Medi-Cal.",
    "",
    "---",
    "",
    "## Services & Care Guides",
    "",
  );

  for (const service of services) {
    push(
      `### ${service.title} (${absoluteUrl(`/${service.slug}/`)})`,
      "",
      service.description,
      "",
      ...service.highlights.map((h) => `- ${h}`),
      "",
    );
    const guide = careGuides[service.slug];
    if (guide) {
      if (guide.quickAnswer) push(`**Quick answer:** ${guide.quickAnswer}`, "");
      if (guide.table) push(...markdownTable(guide.table.headers, guide.table.rows), "");
      for (const sec of guide.sections) {
        push(`#### ${sec.heading}`, "", sec.body, "");
      }
      for (const q of visibleCareQuestions(guide)) {
        push(`- **Q: ${q.question}**`, `  A: ${q.answer}`);
      }
      push("");
    }
  }

  push(
    `### Adult Oral Conscious Sedation (${absoluteUrl("/oral-sedation/")})`,
    "",
    ...oralSedationGuide.sections.flatMap((s) => [`#### ${s.heading}`, "", s.body, ""]),
    ...visibleCareQuestions(oralSedationGuide).flatMap((q) => [
      `- **Q: ${q.question}**`,
      `  A: ${q.answer}`,
    ]),
    "",
    "---",
    "",
    "## Communities Served From Roseville, CA",
    "",
  );

  for (const area of localAreas) {
    push(
      `### ${area.regionLabel} (${absoluteUrl(`/${area.slug}/`)})`,
      "",
      area.intro,
      "",
      `Driving note: ${area.driveNote}`,
      "",
      ...area.sections.flatMap((s) => [`#### ${s.heading}`, "", s.body, ""]),
      ...area.questions.flatMap((q) => [`- **Q: ${q.question}**`, `  A: ${q.answer}`]),
      "",
    );
  }

  push("---", "", "## Interactive Patient Planning Tools", "");
  for (const tool of patientTools) {
    push(
      `### ${tool.title} (${absoluteUrl(`/tools/${tool.slug}/`)})`,
      "",
      `**Quick clinical overview:** ${tool.quickAnswer}`,
      "",
      tool.intro,
      "",
      ...markdownTable(tool.table.headers, tool.table.rows),
      "",
      ...tool.questions.flatMap((q) => [`- **Q: ${q.question}**`, `  A: ${q.answer}`]),
      "",
    );
  }

  push("---", "", "## Clinical Patient Guides", "");
  for (const guide of patientGuides) {
    push(
      `### ${guide.title} (${absoluteUrl(`/guides/${guide.slug}/`)})`,
      "",
      `Category: ${guide.category} | Updated: ${guide.updatedOn} | ${guide.reviewedOn ? `Reviewed by: ${doctor.name} (${guide.reviewedOn})` : `Published by: ${site.name}`}`,
      "",
      `**Quick answer:** ${guide.quickAnswer}`,
      "",
      guide.intro,
      "",
      ...markdownTable(guide.table.headers, guide.table.rows),
      "",
      ...guide.sections.flatMap((s) => [`#### ${s.heading}`, "", s.body, ""]),
      ...guide.questions.flatMap((q) => [`- **Q: ${q.question}**`, `  A: ${q.answer}`]),
      "",
      `Source: ${guide.source.label} (${guide.source.href})`,
      ...(guide.secondSource
        ? [`Source: ${guide.secondSource.label} (${guide.secondSource.href})`]
        : []),
      "",
    );
  }

  return lines.join("\n");
}

export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
