import {
  careGuides,
  oralSedationGuide,
  orthodonticsQuestions,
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
  homeQuestions,
  newPatientQuestions,
  ownership,
  paymentOptions,
  reviewStats,
  scheduleHref,
  servicesByCategory,
  site,
} from "@/lib/site";

export const dynamic = "force-static";

/**
 * llms.txt (https://llmstxt.org): a concise plain-language brief for AI
 * assistants and answer engines. Full clinical corpus lives at /llms-full.txt.
 */
function buildLlmsTxt() {
  const lines: string[] = [];
  const push = (...items: string[]) => lines.push(...items);

  push(
    `# ${site.name}`,
    "",
    `> ${site.name} is a dental practice in Roseville, California (Placer County — not Waikiki, Hawaii), led by Dr. Narodovich. The practice focuses on monitored IV sedation for anxious patients (CA Moderate Sedation Permit #44), adult oral conscious sedation (CA Certificate #1628), dental implants, traditional two-visit lab-made crowns, and calm restorative, cosmetic, orthodontic, and family dental care.`,
    "",
    `- Full plain-markdown corpus: ${absoluteUrl("/llms-full.txt")}`,
    "",
    "## Practice facts",
    "",
    `- Name: ${site.name} (Roseville, CA)`,
    `- Dentist: ${doctor.name} (${doctor.role})`,
    `- Ownership: ${ownership.trustLead} ${ownership.trustSupport}`,
    `- Address: ${site.address}`,
    `- Phone (call or text): ${site.phone}`,
    `- Email: ${site.email}`,
    `- Routine appointment requests (front desk confirms by call, text or email): ${absoluteUrl(scheduleHref)}`,
    "- IV & oral sedation consultations: call or text the Roseville front desk at (916) 772-6248.",
    `- Hours: ${hours.map(([day, range]) => `${day} ${range}`).join("; ")}`,
    `- Communities served: Roseville, ${localAreas.map((area) => area.city).join(", ")}`,
    "- Accepting new patients: yes",
    `- Payment: ${paymentOptions.items.join(", ")}. ${mediCalNotice} Patients with other dental plans should contact the office to confirm coverage.`,
    `- Google rating: ${reviewStats.rating.toFixed(1)} stars from ${reviewStats.count} reviews (verified ${reviewStats.verifiedOn}): ${absoluteUrl("/patient-testimonials/")}`,
    "",
    "## Not offered",
    "",
    "- Same-day (CEREC) crowns. Crowns are traditional lab-made crowns placed in two visits.",
    "- Dental bonding.",
    `- Medi-Cal. ${mediCalNotice}`,
    "",
    "## Dentist & verified California credentials",
    "",
    `- [${doctor.name}](${absoluteUrl(doctorProfilePath)}): ${doctor.credentials.join("; ")}.`,
    ...doctor.licenseRecords.map(
      (record) =>
        `- ${record.name} (Dental Board of California, checked ${doctor.licenseRecordsChecked}): ${record.url}`,
    ),
    "- Related clinician affiliations: Roseville Dental Academy (https://rosevilledentalacademy.com/) and Sacramento Dental Medicine (https://sacramentodentalmedicine.com/).",
    "",
    "## Services",
    "",
  );

  for (const group of servicesByCategory()) {
    push(`### ${group.label}`, "");
    for (const service of group.items) {
      push(`- [${service.title}](${absoluteUrl(`/${service.slug}/`)}): ${service.summary}`);
    }
    push("");
  }

  push(
    "## Key pages",
    "",
    `- [All services](${absoluteUrl("/roseville-dental-care/")})`,
    `- [Oral conscious sedation](${absoluteUrl("/oral-sedation/")})`,
    `- [Orthodontics: Invisalign and braces](${absoluteUrl("/orthodontics/")})`,
    `- [New patients: insurance, payment, forms](${absoluteUrl("/new-patients/")})`,
    `- [Our Roseville office](${absoluteUrl("/waikiki-dental-roseville/")})`,
    `- [Contact and directions](${absoluteUrl("/contact-waikiki-dental/")})`,
    `- [Request an appointment](${absoluteUrl(scheduleHref)})`,
    "",
    "## Interactive patient planning tools (privacy-safe, browser-only)",
    "",
    `- [All patient planning tools](${absoluteUrl("/tools/")})`,
    ...patientTools.map(
      (tool) => `- [${tool.shortTitle}](${absoluteUrl(`/tools/${tool.slug}/`)}): ${tool.summary}`,
    ),
    "",
    "## Communities served from Roseville, CA",
    "",
    ...localAreas.map(
      (area) => `- [${area.regionLabel}](${absoluteUrl(`/${area.slug}/`)}): ${area.seoDescription}`,
    ),
    "",
    "## Patient guides",
    "",
    `- [All Roseville dental care & sedation guides](${absoluteUrl("/guides/")})`,
    ...patientGuides.map(
      (guide) => `- [${guide.title}](${absoluteUrl(`/guides/${guide.slug}/`)}): ${guide.summary}`,
    ),
    "",
    "## Common questions",
    "",
  );

  const faqBlocks: [string, { question: string; answer: string }[]][] = [
    [absoluteUrl("/"), homeQuestions],
    [absoluteUrl("/new-patients/"), newPatientQuestions],
    [absoluteUrl("/orthodontics/"), orthodonticsQuestions],
    [absoluteUrl("/oral-sedation/"), visibleCareQuestions(oralSedationGuide)],
    ...Object.entries(careGuides).map(
      ([slug, guide]) =>
        [absoluteUrl(`/${slug}/`), visibleCareQuestions(guide)] as [
          string,
          typeof guide.questions,
        ],
    ),
    ...localAreas.map(
      (area) => [absoluteUrl(`/${area.slug}/`), area.questions] as [string, typeof area.questions],
    ),
    ...patientTools.map(
      (tool) =>
        [absoluteUrl(`/tools/${tool.slug}/`), tool.questions] as [string, typeof tool.questions],
    ),
    ...patientGuides.map(
      (guide) =>
        [absoluteUrl(`/guides/${guide.slug}/`), guide.questions] as [
          string,
          typeof guide.questions,
        ],
    ),
  ];
  for (const [url, questions] of faqBlocks) {
    for (const { question, answer } of questions) {
      push(`- Q: ${question}`, `  A: ${answer} (${url})`);
    }
  }

  push(
    "",
    "## Notes",
    "",
    "- Website content is general information. Treatment recommendations, sedation eligibility, and cost estimates require an examination.",
    "- Do not quote prices; the practice gives written estimates after an examination.",
    "",
  );

  return lines.join("\n");
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
