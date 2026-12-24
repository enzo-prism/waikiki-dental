"use client";

import { useState } from "react";
import Link from "next/link";
import { KeepTogether } from "@/components/keep-together";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Copy,
  Phone,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import type { ToolSlug } from "@/lib/patient-tools";
import { scheduleHref, sedationConsultHref, site } from "@/lib/site";

const mdasQuestions = [
  "If you went to your dentist for treatment tomorrow, how would you feel?",
  "If you were sitting in the waiting room waiting for treatment, how would you feel?",
  "If you were about to have a tooth drilled, how would you feel?",
  "If you were about to have your teeth scaled and polished (cleaned), how would you feel?",
  "If you were about to have a local anesthetic injection in your gum, how would you feel?",
];

const mdasChoices = [
  { score: 1, label: "Not anxious" },
  { score: 2, label: "Slightly anxious" },
  { score: 3, label: "Fairly anxious" },
  { score: 4, label: "Very anxious" },
  { score: 5, label: "Extremely anxious" },
];

function DentalAnxietyQuizWidget() {
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null, null, null]);
  const [copied, setCopied] = useState(false);

  const answeredCount = answers.filter((v): v is number => v !== null).length;
  const complete = answeredCount === mdasQuestions.length;
  const total = answers.reduce<number>((sum, val) => sum + (val ?? 0), 0);

  const tier =
    total <= 10
      ? {
          label: "Low to mild dental unease",
          summary:
            "An unhurried exam, plain-language explanations before every step, and agreed hand-raise pause signals usually keep visits comfortable.",
          action: "routine" as const,
        }
      : total <= 14
        ? {
            label: "Moderate dental anxiety",
            summary:
              "Starting with paperless forms at home and an unhurried first visit helps lower stress. You can also ask Dr. Narodovich whether adult oral conscious sedation fits longer restorative visits.",
            action: "oral" as const,
          }
        : total <= 18
          ? {
              label: "High dental anxiety",
              summary:
                "A consultation-first visit with zero pressure is a smart starting point. Discuss both adult oral conscious sedation (CA Certificate #1628) and monitored IV sedation (Permit #44) with Dr. Narodovich.",
              action: "sedation" as const,
            }
          : {
              label: "Severe dental anxiety or phobia",
              summary:
                "You are not alone—many Roseville patients start right here after years away. Calling or texting our front desk to schedule a calm, consultation-only visit for monitored IV sedation lets you talk through options before any dental treatment begins.",
              action: "sedation" as const,
            };

  const comfortCardText = `My Dental Comfort Summary (MDAS Score: ${total}/25 - ${tier.label})
- Please start with a calm conversation before any exam or treatment.
- Explain each step before beginning and agree on a hand-raise pause signal.
- I would like to discuss comfort options (${
    tier.action === "sedation"
      ? "monitored IV sedation or adult oral conscious sedation"
      : tier.action === "oral"
        ? "unhurried pacing or adult oral conscious sedation"
        : "unhurried pacing and clear explanations"
  }).
- Please provide a clear written estimate organized by priority before treatment starts.`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(comfortCardText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-3xl border border-line bg-cream p-6 shadow-soft sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
        <div>
          <p className="eyebrow text-ocean-600">Browser-only self-check · Zero data sent</p>
          <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
            Rate how you feel in each situation
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            setAnswers([null, null, null, null, null]);
            setCopied(false);
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-3.5 py-1.5 text-xs font-semibold text-ink-muted transition hover:border-ocean-300 hover:text-ink max-lg:min-h-11"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      <ol className="mt-6 grid gap-6">
        {mdasQuestions.map((prompt, index) => (
          <li key={prompt} className="rounded-2xl border border-line bg-background p-5">
            <fieldset>
              <legend className="font-medium text-ink">
                {index + 1}. {prompt}
              </legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-5">
                {mdasChoices.map((choice) => {
                  const selected = answers[index] === choice.score;
                  return (
                    <label
                      key={choice.score}
                      className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-center text-xs max-sm:min-h-11 sm:px-1.5 font-semibold transition ${
                        selected
                          ? "border-ocean-600 bg-ocean-600 text-cream shadow-xs"
                          : "border-line bg-cream text-ink-muted hover:border-ocean-300 hover:text-ink"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`mdas-q-${index}`}
                        value={choice.score}
                        checked={selected}
                        onChange={() => {
                          const next = [...answers];
                          next[index] = choice.score;
                          setAnswers(next);
                        }}
                        className="sr-only"
                      />
                      <span>
                        {choice.score}. {choice.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      <div
        aria-live="polite"
        className="mt-8 rounded-2xl border border-ocean-200 bg-ocean-50/70 p-6"
      >
        {!complete ? (
          <p className="text-sm font-medium text-ink-muted">
            Answered {answeredCount} of {mdasQuestions.length} questions. Select one option for each
            question above to see your score and comfort checklist.
          </p>
        ) : (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ocean-700">
                  Your private MDAS result
                </p>
                <h3 className="mt-1 font-serif text-2xl font-medium text-ink">
                  Score {total} / 25 · {tier.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-ocean-300 bg-cream px-4 py-2 text-xs font-semibold text-ocean-800 transition hover:bg-white"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-ocean-600" aria-hidden="true" />
                    Comfort card copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" aria-hidden="true" />
                    Copy comfort card
                  </>
                )}
              </button>
            </div>
            <p className="mt-3 text-sm leading-7 text-ink-muted">{tier.summary}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {tier.action === "sedation" ? (
                <>
                  <a href={sedationConsultHref} className="btn btn-sunset btn-sm">
                    Arrange a sedation consultation
                  </a>
                  <a href={site.phoneHref} className="btn btn-outline btn-sm">
                    <Phone className="size-4" aria-hidden="true" />
                    Call {site.phone}
                  </a>
                </>
              ) : (
                <>
                  <Link href={scheduleHref} className="btn btn-sunset btn-sm">
                    Request a calm first visit
                  </Link>
                  <Link href="/oral-sedation/" className="btn btn-outline btn-sm">
                    Explore oral sedation
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const permitTypes = [
  {
    id: "ms",
    name: "Moderate Sedation Permit (IV Sedation)",
    code: "MS",
    summary:
      "Required in California to administer monitored moderate parenteral (IV) sedation in a dental office. Verify that status reads Current / Active and inspect expiration dates.",
    drMike: {
      label: "Verify Dr. Narodovich's Moderate Sedation Permit #44",
      href: "https://search.dca.ca.gov/profile/440/4417/44/MS",
    },
  },
  {
    id: "ocs",
    name: "Adult Oral Conscious Sedation Certificate",
    code: "OCS",
    summary:
      "Required in California to administer adult oral conscious sedation protocols. Confirm active standing alongside the dentist's primary DDS/DMD license.",
    drMike: {
      label: "Verify Dr. Narodovich's Oral Sedation Certificate #1628",
      href: "https://search.dca.ca.gov/profile/440/4406/1628/OCS",
    },
  },
  {
    id: "dds",
    name: "California Dentist License",
    code: "DDS / DMD",
    summary:
      "The foundational license issued by the Dental Board of California. Always check primary license standing first before verifying specialized sedation permits.",
    drMike: {
      label: "Verify Dr. Narodovich's California Dentist License #57101",
      href: "https://search.dca.ca.gov/profile/440/4401/57101/DDS",
    },
  },
] as const;

const prepChecklistItems = [
  "Verify active license and sedation permit status on search.dca.ca.gov",
  "Bring a complete list of current medications, supplements, and allergies to your consultation",
  "Confirm who will administer and monitor sedation on appointment day",
  "Request a written estimate separating sedation fees from dental treatment fees",
  "Arrange a responsible adult escort to drive you home and remain with you afterward (rideshares are not permitted)",
  "Follow your office's exact written eating, drinking, and medication instructions before appointment day",
];

function CaliforniaPermitGuideWidget() {
  const [selectedPermit, setSelectedPermit] = useState<(typeof permitTypes)[number]["id"]>("ms");
  const [checked, setChecked] = useState<boolean[]>(prepChecklistItems.map(() => false));

  const current = permitTypes.find((item) => item.id === selectedPermit) ?? permitTypes[0];
  const doneCount = checked.filter(Boolean).length;

  return (
    <div className="grid gap-6">
      <div className="rounded-3xl border border-line bg-cream p-6 shadow-soft sm:p-8">
        <p className="eyebrow text-ocean-600">Step 1 · Inspect California credentials</p>
        <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
          Choose the permit type you want to verify
        </h2>
        <div
          role="group"
          aria-label="California credential types"
          className="mt-5 flex flex-wrap gap-2"
        >
          {permitTypes.map((item) => {
            const active = item.id === selectedPermit;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedPermit(item.id)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition max-lg:min-h-11 max-sm:w-full max-sm:rounded-2xl max-sm:text-left max-sm:text-balance ${
                  active
                    ? "border-ocean-600 bg-ocean-600 text-cream"
                    : "border-line bg-background text-ink-muted hover:border-ocean-300 hover:text-ink"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-background p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ocean-700">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Dental Board of California · {current.code}
          </div>
          <p className="mt-3 text-sm leading-7 text-ink-muted">{current.summary}</p>
          <div className="link-list mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-ocean-700">
            <a
              href={current.drMike.href}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-ocean-900"
            >
              {current.drMike.label}
            </a>
            <a
              href="https://search.dca.ca.gov/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-ocean-900"
            >
              Open CA DCA public lookup portal
            </a>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-line bg-cream p-6 shadow-soft sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="eyebrow text-ocean-600">Step 2 · Interactive preparation checklist</p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
              Pre-sedation safety checklist ({doneCount}/{prepChecklistItems.length})
            </h2>
          </div>
        </div>
        <ul className="mt-5 grid gap-3">
          {prepChecklistItems.map((item, idx) => (
            <li key={item}>
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-background p-4 text-sm leading-6 text-ink transition hover:border-ocean-300">
                <input
                  type="checkbox"
                  checked={checked[idx]}
                  onChange={() => {
                    const next = [...checked];
                    next[idx] = !next[idx];
                    setChecked(next);
                  }}
                  className="mt-0.5 size-5 shrink-0 accent-ocean-600"
                />
                <span className={checked[idx] ? "line-through text-ink-soft" : "text-ink-muted"}>
                  {item}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const emergencyScenarios = [
  {
    id: "red-flag",
    label: "Trouble breathing/swallowing, jaw injury, or spreading facial swelling with fever",
    urgency: "Call 911 or go to the nearest Emergency Room immediately",
    tone: "urgent" as const,
    steps: [
      "Do not wait for a dental office to open when breathing, swallowing, or severe spreading swelling is involved.",
      "Call 911 or have someone drive you to the nearest hospital emergency department immediately.",
      "Once medically stabilized, follow up with your dentist for definitive tooth treatment.",
    ],
  },
  {
    id: "knocked-out",
    label: "Knocked-out permanent adult tooth",
    urgency: "Immediate dental emergency (best window is within 60 minutes)",
    tone: "high" as const,
    steps: [
      "Pick the tooth up only by the white crown—never touch or scrub the root.",
      "If dirty, rinse very gently with milk or clean water without soap or scrubbing.",
      "If possible, gently place it back in the socket and bite softly on gauze; otherwise store it in cold milk or an ADA-approved tooth preservation kit and call (916) 772-6248 immediately during weekday hours (or urgent care/ER if after hours).",
    ],
  },
  {
    id: "toothache",
    label: "Severe throbbing toothache or gum swelling",
    urgency: "Prompt weekday dental evaluation needed",
    tone: "high" as const,
    steps: [
      "Rinse your mouth gently with warm saltwater and floss carefully to remove any trapped debris.",
      "Apply a cold compress on the outside of your cheek in 15-minute intervals.",
      "Never place aspirin directly on the tooth or gum. Call our Roseville office at (916) 772-6248 Monday through Friday for prompt guidance.",
    ],
  },
  {
    id: "cracked",
    label: "Cracked, chipped, or broken tooth",
    urgency: "Prompt dental visit recommended",
    tone: "moderate" as const,
    steps: [
      "Save any broken tooth pieces in a clean container and rinse gently with warm water.",
      "If there is minor bleeding, apply clean gauze with gentle pressure; use a cold compress outside the cheek for swelling.",
      "Avoid chewing on that side and call (916) 772-6248 so Dr. Narodovich can evaluate whether a filling or two-visit lab-made crown is needed.",
    ],
  },
  {
    id: "lost-crown",
    label: "Loose or lost temporary crown, permanent crown, or filling",
    urgency: "Call promptly to protect the prepared tooth",
    tone: "moderate" as const,
    steps: [
      "Keep the crown safe in a small container and bring it to your appointment.",
      "Avoid chewing on that side, skip sticky or hard foods, and keep the area clean with gentle brushing.",
      "Never use household glue on a dental crown. Call (916) 772-6248 Monday through Friday so our Roseville team can get it stabilized.",
    ],
  },
] as const;

function EmergencyTriageWidget() {
  const [selected, setSelected] = useState<(typeof emergencyScenarios)[number]["id"]>("toothache");
  const scenario =
    emergencyScenarios.find((item) => item.id === selected) ?? emergencyScenarios[2];

  return (
    <div className="rounded-3xl border border-line bg-cream p-6 shadow-soft sm:p-8">
      <p className="eyebrow text-ocean-600">Select your symptom</p>
      <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
        What happened right now?
      </h2>

      <div role="group" aria-label="Dental emergency symptoms" className="mt-5 grid gap-2.5">
        {emergencyScenarios.map((item) => {
          const active = item.id === selected;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(item.id)}
              className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                active
                  ? "border-ocean-600 bg-ocean-600 text-cream"
                  : "border-line bg-background text-ink hover:border-ocean-300"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className={`mt-6 rounded-2xl border p-6 ${
          scenario.tone === "urgent"
            ? "border-sunset-400 bg-sunset-50"
            : "border-ocean-200 bg-ocean-50/70"
        }`}
      >
        <p className="flex items-start gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
          <AlertTriangle className="size-4 text-sunset-600" aria-hidden="true" />
          {scenario.urgency}
        </p>
        <ol className="mt-4 grid gap-2.5 text-sm leading-7 text-ink-muted">
          {scenario.steps.map((step, index) => (
            <li key={step}>
              <strong className="text-ink">{index + 1}.</strong> <KeepTogether>{step}</KeepTogether>
            </li>
          ))}
        </ol>
        {scenario.tone !== "urgent" ? (
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={site.phoneHref} className="btn btn-sunset btn-sm">
              <Phone className="size-4" aria-hidden="true" />
              Call <span className="max-sm:hidden">Roseville office: </span>
              <span className="whitespace-nowrap">{site.phone}</span>
            </a>
            <Link href="/dental-emergencies/" className="btn btn-outline btn-sm">
              Hours &amp; emergency page
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}

const treatmentGoals = [
  {
    id: "missing",
    label: "Replace a missing tooth",
    cards: [
      {
        title: "Dental Implant",
        href: "/roseville-dental-implants/",
        visits: "Multi-stage (plan, placement & healing, custom crown)",
        pros: "Replaces the tooth root and crown independently without reshaping neighboring teeth; helps support surrounding jawbone.",
        considerations:
          "Requires adequate bone support, healing time, and ongoing hygiene. Specialist coordination for placement is clarified upfront at your consultation.",
      },
      {
        title: "Dental Crown (for damaged tooth still present)",
        href: "/dental-crowns/",
        visits: "Two visits with a temporary crown",
        pros: "Saves and reinforces a natural tooth when the root is still healthy enough to restore.",
        considerations:
          "Only possible when the natural tooth can be preserved; Dr. Narodovich checks roots with digital X-rays first.",
      },
    ],
  },
  {
    id: "cracked",
    label: "Repair a cracked, worn, or heavily filled tooth",
    cards: [
      {
        title: "Two-Visit Lab-Made Crown",
        href: "/dental-crowns/",
        visits: "Two visits with a protective temporary crown",
        pros: "Full-coverage protection crafted by a dental laboratory to match your bite contours and shade.",
        considerations:
          "Waikiki Dental provides traditional two-visit lab-made crowns rather than single-visit milled crowns.",
      },
      {
        title: "Composite Filling",
        href: "/composite-fillings/",
        visits: "Typically one appointment",
        pros: "Conservative, enamel-matched repair for smaller cavities or minor localized chips.",
        considerations:
          "If too much tooth structure is missing, a filling cannot protect against deeper cracks—a crown is safer.",
      },
    ],
  },
  {
    id: "cosmetic",
    label: "Improve front-tooth color, chips, or shape",
    cards: [
      {
        title: "Porcelain Veneers",
        href: "/veneers/",
        visits: "Consultation, planning/prep, and final placement",
        pros: "Custom porcelain shells address uneven spacing, worn edges, chips, and stubborn discoloration conservatively.",
        considerations:
          "Requires careful bite planning; teeth whitening is often sequenced beforehand for uniform shade matching.",
      },
      {
        title: "Professional Teeth Whitening",
        href: "/teeth-whitening/",
        visits: "Exam + guided brightening plan",
        pros: "Non-invasive option when tooth shape is already healthy and your main goal is lifting surface or age stains.",
        considerations:
          "Does not lighten existing crowns, fillings, or veneers; sensitivity is evaluated before starting.",
      },
    ],
  },
  {
    id: "alignment",
    label: "Straighten crooked teeth or bite crowding",
    cards: [
      {
        title: "Invisalign Clear Aligners",
        href: "/roseville-invisalign/",
        visits: "Consultation + periodic aligner checks",
        pros: "Discreet removable trays make meals, brushing, and flossing simple for teens and adults.",
        considerations:
          "Depends on consistent daily wear and retainers after treatment to hold alignment.",
      },
      {
        title: "Traditional Braces",
        href: "/traditional-braces/",
        visits: "Consultation + scheduled adjustment visits",
        pros: "Fixed brackets and wires deliver dependable control for complex rotations, deeper crowding, and bite correction.",
        considerations:
          "Requires diligent brushing around brackets and retainers after completion.",
      },
    ],
  },
] as const;

function TreatmentComparisonWidget() {
  const [goalId, setGoalId] = useState<(typeof treatmentGoals)[number]["id"]>("missing");
  const goal = treatmentGoals.find((g) => g.id === goalId) ?? treatmentGoals[0];

  return (
    <div className="rounded-3xl border border-line bg-cream p-6 shadow-soft sm:p-8">
      <p className="eyebrow text-ocean-600">Interactive comparison</p>
      <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
        What are you hoping to address?
      </h2>
      <div role="group" aria-label="Dental treatment goals" className="mt-5 flex flex-wrap gap-2">
        {treatmentGoals.map((item) => {
          const active = item.id === goalId;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setGoalId(item.id)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition max-lg:min-h-11 max-sm:w-full max-sm:rounded-2xl max-sm:text-left max-sm:text-balance ${
                active
                  ? "border-ocean-600 bg-ocean-600 text-cream"
                  : "border-line bg-background text-ink-muted hover:border-ocean-300 hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {goal.cards.map((card) => (
          <article key={card.title} className="rounded-2xl border border-line bg-background p-6">
            <h3 className="font-serif text-2xl font-medium text-ink">{card.title}</h3>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-ocean-700">
              {card.visits}
            </p>
            <p className="mt-3 text-sm leading-7 text-ink-muted">
              <strong className="text-ink">Strengths:</strong> {card.pros}
            </p>
            <p className="mt-2 text-sm leading-7 text-ink-muted">
              <strong className="text-ink">What to consider:</strong> <KeepTogether>{card.considerations}</KeepTogether>
            </p>
            <Link
              href={card.href}
              className="mt-4 inline-block text-balance text-sm font-semibold text-ocean-700 underline underline-offset-4 hover:text-ocean-900 max-lg:py-2"
            >
              Explore {card.title}&#8288;<ArrowRight className="ml-1.5 inline size-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

function ReturningPatientPlannerWidget() {
  const [gap, setGap] = useState<"2-4" | "5-9" | "10+">("5-9");
  const [priority, setPriority] = useState<"checkup" | "pain" | "broken">("checkup");
  const [comfort, setComfort] = useState<"pacing" | "oral" | "iv">("iv");

  const firstStep =
    comfort === "iv" || comfort === "oral"
      ? `Call or text our Roseville front desk at ${site.phone} and ask for a calm sedation consultation. We send paperless forms ahead of time so you skip waiting-room paperwork.`
      : "Request a routine new-patient visit online at /request-appointment/ and let us know how long it has been when we contact you to confirm. We send paperless intake forms ahead of time so arrival feels easy.";

  const visitOne =
    priority === "pain"
      ? "Focus first on the tooth that hurts: targeted low-dose digital X-rays, plain-language explanation of the cause, and immediate options for comfort."
      : priority === "broken"
        ? "Examine damaged or missing teeth with digital imaging, review conservative repair options (fillings, two-visit lab crowns, or implants), and organize treatment into manageable phases."
        : "Unhurried conversation, gentle exam, digital X-rays only when clinically helpful, and a realistic written estimate prioritized around what matters most.";

  const comfortStep =
    comfort === "iv"
      ? "Dr. Narodovich (CA Moderate Sedation Permit #44) reviews your medical history and medications to confirm whether monitored IV sedation fits your treatment visits."
      : comfort === "oral"
        ? "Dr. Narodovich (CA Adult Oral Conscious Sedation Certificate #1628) explains pill-based conscious sedation alongside unhurried local numbing."
        : "We pace appointments gently, explain each step before starting, and check in frequently so you stay in control.";

  return (
    <div className="rounded-3xl border border-line bg-cream p-6 shadow-soft sm:p-8">
      <p className="eyebrow text-ocean-600">Customize your visit preview</p>
      <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
        Build a calm step-by-step roadmap
      </h2>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <fieldset className="rounded-2xl border border-line bg-background p-4">
          <legend className="float-left w-full text-xs font-semibold uppercase tracking-[0.14em] text-ocean-700">
            1. Time since last visit
          </legend>
          <div className="clear-both grid gap-2 pt-3">
            {(
              [
                ["2-4", "2 to 4 years"],
                ["5-9", "5 to 9 years"],
                ["10+", "10+ years"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                aria-pressed={gap === val}
                onClick={() => setGap(val)}
                className={`rounded-xl border px-3 py-2 text-left text-sm max-lg:min-h-11 font-semibold transition ${
                  gap === val
                    ? "border-ocean-600 bg-ocean-600 text-cream"
                    : "border-line bg-cream text-ink-muted hover:border-ocean-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-line bg-background p-4">
          <legend className="float-left w-full text-xs font-semibold uppercase tracking-[0.14em] text-ocean-700">
            2. Main priority
          </legend>
          <div className="clear-both grid gap-2 pt-3">
            {(
              [
                ["checkup", "Fresh start & checkup"],
                ["pain", "Tooth pain or sensitivity"],
                ["broken", "Broken or missing teeth"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                aria-pressed={priority === val}
                onClick={() => setPriority(val)}
                className={`rounded-xl border px-3 py-2 text-left text-sm max-lg:min-h-11 font-semibold transition ${
                  priority === val
                    ? "border-ocean-600 bg-ocean-600 text-cream"
                    : "border-line bg-cream text-ink-muted hover:border-ocean-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-line bg-background p-4">
          <legend className="float-left w-full text-xs font-semibold uppercase tracking-[0.14em] text-ocean-700">
            3. Comfort preference
          </legend>
          <div className="clear-both grid gap-2 pt-3">
            {(
              [
                ["pacing", "Gentle pacing only"],
                ["oral", "Interested in oral sedation"],
                ["iv", "Interested in IV sedation"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                aria-pressed={comfort === val}
                onClick={() => setComfort(val)}
                className={`rounded-xl border px-3 py-2 text-left text-sm max-lg:min-h-11 font-semibold transition ${
                  comfort === val
                    ? "border-ocean-600 bg-ocean-600 text-cream"
                    : "border-line bg-cream text-ink-muted hover:border-ocean-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div aria-live="polite" className="mt-6 rounded-2xl border border-ocean-200 bg-ocean-50/70 p-6">
        <p className="flex items-start gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ocean-800">
          <CheckCircle2 className="size-4 text-ocean-600" aria-hidden="true" />
          Your personalized Roseville roadmap ({gap === "10+" ? "10+ years away" : `${gap} years away`})
        </p>
        <ol className="mt-4 grid gap-3 text-sm leading-7 text-ink-muted">
          <li>
            <strong className="text-ink">Step 1 — Starting smoothly:</strong> <KeepTogether>{firstStep}</KeepTogether>
          </li>
          <li>
            <strong className="text-ink">Step 2 — First appointment:</strong> <KeepTogether>{visitOne}</KeepTogether>
          </li>
          <li>
            <strong className="text-ink">Step 3 — Your comfort plan:</strong> <KeepTogether>{comfortStep}</KeepTogether>
          </li>
        </ol>
        <div className="mt-5 flex flex-wrap gap-3">
          {comfort === "pacing" ? (
            <Link href={scheduleHref} className="btn btn-sunset btn-sm">
              Request Appointment
            </Link>
          ) : (
            <a href={sedationConsultHref} className="btn btn-sunset btn-sm">
              Consultation contacts
            </a>
          )}
          <a href={site.phoneHref} className="btn btn-outline btn-sm">
            <Phone className="size-4" aria-hidden="true" />
            Call <span className="max-sm:hidden">or text </span><span className="whitespace-nowrap">{site.phone}</span>
          </a>
        </div>
        <p className="mt-4 flex items-start gap-1.5 text-xs text-ink-soft">
          <BadgeCheck className="mt-0.5 size-3.5 shrink-0 text-ocean-600" aria-hidden="true" />
          No judgment, clear written estimates before care begins, and CareCredit available (Medi-Cal is not accepted).
        </p>
      </div>
    </div>
  );
}

export function PatientToolWidget({ slug }: { slug: ToolSlug }) {
  switch (slug) {
    case "dental-anxiety-quiz":
      return <DentalAnxietyQuizWidget />;
    case "california-sedation-permit-guide":
      return <CaliforniaPermitGuideWidget />;
    case "dental-emergency-checker":
      return <EmergencyTriageWidget />;
    case "treatment-comparison":
      return <TreatmentComparisonWidget />;
    case "returning-patient-planner":
      return <ReturningPatientPlannerWidget />;
  }
}
