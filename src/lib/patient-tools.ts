export type MedicalEntityRef = {
  "@type": "Thing";
  name: string;
  sameAs: string;
};

const TOOL_ENTITIES = {
  dentistry: {
    "@type": "Thing" as const,
    name: "Dentistry",
    sameAs: "https://www.wikidata.org/wiki/Q12128",
  },
  sedation: {
    "@type": "Thing" as const,
    name: "Sedation",
    sameAs: "https://www.wikidata.org/wiki/Q574801",
  },
  dentalAnxiety: {
    "@type": "Thing" as const,
    name: "Dental fear",
    sameAs: "https://www.wikidata.org/wiki/Q143472",
  },
  dentalImplant: {
    "@type": "Thing" as const,
    name: "Dental implant",
    sameAs: "https://www.wikidata.org/wiki/Q143680",
  },
  dentalCrown: {
    "@type": "Thing" as const,
    name: "Crown (dental restoration)",
    sameAs: "https://www.wikidata.org/wiki/Q143720",
  },
  dentalRestoration: {
    "@type": "Thing" as const,
    name: "Dental restoration",
    sameAs: "https://www.wikidata.org/wiki/Q907359",
  },
  dentalEmergency: {
    "@type": "Thing" as const,
    name: "Dental emergency",
    sameAs: "https://www.wikidata.org/wiki/Q5259417",
  },
  veneer: {
    "@type": "Thing" as const,
    name: "Veneer (dentistry)",
    sameAs: "https://www.wikidata.org/wiki/Q1686140",
  },
};

export type ToolSlug =
  | "dental-anxiety-quiz"
  | "california-sedation-permit-guide"
  | "dental-emergency-checker"
  | "treatment-comparison"
  | "returning-patient-planner";

export type ComparisonTable = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export type PatientTool = {
  slug: ToolSlug;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  eyebrow: string;
  updatedOn: string;
  summary: string;
  quickAnswer: string;
  intro: string;
  table: ComparisonTable;
  questions: { question: string; answer: string }[];
  relatedLinks: { href: string; label: string }[];
  source: { href: string; label: string };
  about: MedicalEntityRef[];
  isQuietRoute?: boolean;
  isSedationCta?: boolean;
};

/**
 * Interactive privacy-safe patient tools. All calculations happen locally in
 * the visitor's browser with zero PHI transmitted or stored on servers.
 */
export const patientTools: PatientTool[] = [
  {
    slug: "dental-anxiety-quiz",
    title: "Dental Anxiety & Sedation Readiness Self-Assessment (MDAS)",
    shortTitle: "Dental Anxiety & Sedation Self-Assessment",
    seoTitle: "Dental Anxiety Quiz & Sedation Guide",
    seoDescription:
      "Take the private 5-question Modified Dental Anxiety Scale (MDAS) check to see which Roseville comfort or sedation options to discuss with Dr. Narodovich.",
    category: "Sedation & Anxiety",
    eyebrow: "Private browser-only assessment",
    updatedOn: "2026-12-09",
    summary:
      "A 5-question Modified Dental Anxiety Scale (MDAS) check that runs entirely in your browser and helps you articulate comfort preferences before calling a dentist.",
    quickAnswer:
      "The Modified Dental Anxiety Scale (MDAS) scores dental fear from 5 to 25 across five common visit moments. Scores of 11 to 18 reflect moderate-to-high dental anxiety, while scores of 19 or higher suggest strong dental phobia where discussing oral conscious sedation or monitored IV sedation during a calm consultation can help.",
    intro:
      "Answer five short questions based on the widely used Modified Dental Anxiety Scale (MDAS). Nothing you select is saved, sent to our office, or shared with analytics—it simply gives you plain-language next steps and a comfort checklist you can copy or print.",
    table: {
      caption: "How MDAS score ranges map to dental comfort conversations",
      headers: ["MDAS Score", "Typical Experience", "Comfort Topics to Discuss"],
      rows: [
        [
          "5 to 10",
          "Low to mild unease",
          "Unhurried pacing, clear explanations before each step, and agreed hand-raise pause signals.",
        ],
        [
          "11 to 14",
          "Moderate dental anxiety",
          "Quiet consultation first, extra appointment time, and discussing adult oral conscious sedation if needed.",
        ],
        [
          "15 to 18",
          "High dental anxiety",
          "Consultation-first visit without treatment pressure, oral conscious sedation (CA Certificate #1628), or monitored IV sedation (Permit #44).",
        ],
        [
          "19 to 25",
          "Severe dental anxiety or phobia",
          "Phone or text sedation consultation at (916) 772-6248 to evaluate monitored IV sedation and phased care at your pace.",
        ],
      ],
    },
    questions: [
      {
        question: "Are my quiz answers stored or sent to Waikiki Dental?",
        answer:
          "No. This self-assessment runs completely inside your browser. No answers, scores, or personal details are saved or transmitted.",
      },
      {
        question: "Does a high anxiety score automatically qualify me for IV sedation?",
        answer:
          "No. A self-assessment is a conversation starter, not a clinical diagnosis. Dr. Michael Narodovich reviews your medical history, medications, and planned procedures during a Roseville consultation before recommending oral conscious sedation or monitored IV sedation.",
      },
      {
        question: "How do I schedule a sedation consultation if my score is high?",
        answer:
          "Call or text our Roseville front desk at (916) 772-6248 and ask for a sedation consultation. You do not need to undergo dental treatment on consultation day.",
      },
    ],
    relatedLinks: [
      { href: "/iv-sedation/", label: "Monitored IV sedation in Roseville" },
      { href: "/oral-sedation/", label: "Adult oral conscious sedation" },
      { href: "/guides/iv-sedation-vs-oral-sedation-roseville/", label: "IV vs. oral sedation compared" },
      { href: "/guides/returning-to-the-dentist-after-years-away/", label: "Returning after years away" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/anesthesia-and-sedation",
      label: "American Dental Association: anesthesia and sedation",
    },
    about: [TOOL_ENTITIES.dentalAnxiety, TOOL_ENTITIES.sedation],
    isQuietRoute: true,
    isSedationCta: true,
  },
  {
    slug: "california-sedation-permit-guide",
    title: "California Dental Sedation Permit Verifier & Pre-Visit Checklist",
    shortTitle: "CA Sedation Permit Verifier & Checklist",
    seoTitle: "Verify a California Sedation Permit",
    seoDescription:
      "Learn how to verify a California dentist's active license, Moderate Sedation Permit, and Oral Conscious Sedation Certificate on DCA plus prep steps.",
    category: "Safety & Credentials",
    eyebrow: "California patient safety tool",
    updatedOn: "2026-12-09",
    summary:
      "Verify any California dentist's state sedation credentials on search.dca.ca.gov and prepare for a monitored sedation appointment with an interactive checklist.",
    quickAnswer:
      "In California, dentists administering adult oral conscious sedation or moderate IV sedation must hold separate active Dental Board of California credentials in addition to their DDS or DMD license. Any patient can confirm active status and expiration dates on search.dca.ca.gov before scheduling.",
    intro:
      "Before choosing a sedation dentist anywhere in California, verify both the dentist's license and the exact sedation permit required for the level of care discussed. Use the credential selector and interactive preparation checklist below to prepare for your consultation.",
    table: {
      caption: "California Dental Board credentials relevant to adult sedation dentistry",
      headers: ["Credential Type", "What It Covers", "Dr. Narodovich Verified Record"],
      rows: [
        [
          "Dentist License (DDS/DMD)",
          "Required active California license to practice dentistry.",
          "License #57101 (checked Nov 6, 2026, active)",
        ],
        [
          "Moderate Sedation Permit (MS)",
          "Authorizes monitored moderate parenteral (IV) sedation in compliance with Dental Board rules.",
          "Moderate Sedation Permit #44 (checked Nov 6, 2026, active)",
        ],
        [
          "Adult Oral Conscious Sedation Certificate (OCS)",
          "Authorizes adult oral conscious sedation protocols for eligible patients.",
          "Certificate #1628 (checked Nov 6, 2026, active)",
        ],
      ],
    },
    questions: [
      {
        question: "How do I check a California dentist's sedation permit online?",
        answer:
          "Visit the official California Department of Consumer Affairs search portal at search.dca.ca.gov, select Dental Board of California, and search by the dentist's name or permit number to confirm current-active status.",
      },
      {
        question: "Why should I ask who administers and monitors sedation on appointment day?",
        answer:
          "Asking during your consultation confirms whether the treating dentist or another qualified anesthesia provider will administer and monitor sedation for your specific appointment and what vitals are tracked.",
      },
      {
        question: "Can I use a rideshare service after California moderate or oral sedation?",
        answer:
          "No. Because sedation medications affect alertness and coordination afterward, a responsible adult you know must drive you home and stay with you during recovery.",
      },
    ],
    relatedLinks: [
      { href: "/michael-narodovich-dmd/", label: "View Dr. Narodovich's live CA DCA links" },
      { href: "/iv-sedation/", label: "Monitored IV sedation in Roseville" },
      { href: "/oral-sedation/", label: "Oral conscious sedation in Roseville" },
      { href: "/guides/what-to-expect-iv-sedation-dentist/", label: "What to expect at an IV sedation visit" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/anesthesia-and-sedation",
      label: "American Dental Association: anesthesia and sedation",
    },
    about: [TOOL_ENTITIES.sedation, TOOL_ENTITIES.dentistry],
    isQuietRoute: true,
    isSedationCta: true,
  },
  {
    slug: "dental-emergency-checker",
    title: "Dental Emergency Triage Checker: Urgent Warning Signs & Next Steps",
    shortTitle: "Dental Emergency Triage Checker",
    seoTitle: "Dental Emergency Triage Guide Roseville",
    seoDescription:
      "Not sure if tooth pain, facial swelling, a knocked-out tooth, or a loose crown needs immediate care? Use our ADA-grounded symptom guide for next steps.",
    category: "Urgent Care",
    eyebrow: "Symptom triage & first-aid guide",
    updatedOn: "2026-12-09",
    summary:
      "Select what happened to see calm, ADA-grounded next steps, medical emergency red flags that belong in an ER, and when to call our Roseville office.",
    quickAnswer:
      "Go to an emergency room or call 911 immediately for trouble breathing or swallowing, uncontrolled bleeding, jaw trauma, or spreading facial swelling with fever. For severe toothaches, knocked-out or cracked teeth, or lost crowns without systemic red flags, call a Roseville dentist promptly at (916) 772-6248 Monday through Friday.",
    intro:
      "Dental pain and broken teeth rarely happen at convenient times. Choose the symptom that matches your situation below for immediate, practical guidance based on American Dental Association patient instructions.",
    table: {
      caption: "Quick dental emergency urgency guide",
      headers: ["Symptom", "Urgency Level", "Immediate Practical Step"],
      rows: [
        [
          "Trouble breathing/swallowing, jaw injury, or uncontrolled bleeding",
          "Medical Emergency (Call 911 / ER)",
          "Seek immediate emergency medical care; do not wait for a dental office.",
        ],
        [
          "Knocked-out permanent tooth",
          "Immediate Dental Emergency (Within 60 min)",
          "Hold by the crown only, gently rinse if dirty, keep moist in milk or back in socket, call immediately.",
        ],
        [
          "Severe throbbing pain or localized gum swelling",
          "Prompt Weekday Dental Care",
          "Rinse gently with warm saltwater, use a cold compress outside the cheek, and call (916) 772-6248.",
        ],
        [
          "Lost temporary crown or broken filling without severe pain",
          "Prompt Dental Visit",
          "Save the crown, chew on the opposite side, avoid sticky or hard foods, and call for prompt placement.",
        ],
      ],
    },
    questions: [
      {
        question: "Does this triage tool diagnose my tooth problem?",
        answer:
          "No. It provides general first-aid and urgency guidance aligned with ADA MouthHealthy patient education. Only an in-person clinical exam and X-ray can diagnose the cause of dental pain.",
      },
      {
        question: "When is Waikiki Dental open for urgent calls in Roseville?",
        answer:
          "Our Roseville office answers calls Monday 9:00 AM - 5:00 PM, Tuesday 9:00 AM - 6:00 PM, Wednesday 8:00 AM - 5:00 PM, Thursday 9:00 AM - 6:00 PM, and Friday 8:00 AM - 4:00 PM at (916) 772-6248.",
      },
      {
        question: "Should I put aspirin directly on an aching tooth or gum?",
        answer:
          "No. Placing aspirin directly against the gum or tooth can burn oral tissue. Use a cold compress outside the cheek and call a dentist for evaluation.",
      },
    ],
    relatedLinks: [
      { href: "/dental-emergencies/", label: "Emergency dentist in Roseville" },
      { href: "/dental-crowns/", label: "Two-visit lab-made dental crowns" },
      { href: "/guides/throbbing-toothache-at-night-what-to-do/", label: "Throbbing toothache at night guide" },
      { href: "/guides/temporary-crown-fell-off-what-to-do/", label: "Temporary crown fell off guide" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/dental-care-concerns/dental-emergencies",
      label: "American Dental Association: dental emergencies",
    },
    about: [TOOL_ENTITIES.dentalEmergency, TOOL_ENTITIES.dentistry],
    isQuietRoute: true,
  },
  {
    slug: "treatment-comparison",
    title: "Tooth Repair & Replacement Comparison Matrix",
    shortTitle: "Treatment Comparison Matrix",
    seoTitle: "Compare Crowns, Implants, Veneers & More",
    seoDescription:
      "Compare composite fillings, two-visit lab-made crowns, porcelain veneers, dental implants, Invisalign, and braces by goal, visits, and care needs.",
    category: "Restorative & Cosmetic",
    eyebrow: "Interactive option comparison",
    updatedOn: "2026-12-09",
    summary:
      "Filter by your dental goal to compare how Waikiki Dental's restorative, cosmetic, and orthodontic options differ in tooth preparation, visits, and long-term maintenance.",
    quickAnswer:
      "Conservative decay or minor chips are commonly repaired with tooth-colored composite fillings, weakened or cracked teeth with two-visit lab-made crowns, front-tooth shape or deep stain refinements with porcelain veneers, missing teeth with dental implants, and bite or crowding issues with Invisalign or traditional braces.",
    intro:
      "Not sure whether your tooth needs a filling, a two-visit lab-made crown, a porcelain veneer, or a dental implant? Choose your primary goal below to compare the verified clinical options available at Waikiki Dental in Roseville.",
    table: {
      caption: "Side-by-side overview of common restorative, cosmetic, and orthodontic options",
      headers: ["Option", "Primary Purpose", "Typical Visit Structure", "Key Consideration"],
      rows: [
        [
          "Composite Filling",
          "Repair cavities or small enamel chips",
          "Usually one visit",
          "Preserves natural tooth structure; not designed for major structural fractures.",
        ],
        [
          "Two-Visit Lab-Made Crown",
          "Reinforce cracked, heavily filled, or weakened teeth",
          "Two visits with a temporary crown",
          "Lab-crafted for bite and shade fit; Waikiki Dental does not offer CEREC crowns.",
        ],
        [
          "Porcelain Veneer",
          "Refine shape, spacing, worn edges, or deep stains on front teeth",
          "Planning, preparation, and final placement visits",
          "Planned conservatively around natural enamel and bite forces.",
        ],
        [
          "Dental Implant",
          "Replace one or more missing teeth and root support",
          "Multi-stage: plan, place & heal, then restore crown",
          "Supports jawbone stability; requires ongoing hygiene and routine exams.",
        ],
        [
          "Invisalign / Braces",
          "Straighten crowding, spacing, and bite alignment",
          "Periodic progress checks over months",
          "Retainers are essential afterward to maintain tooth alignment.",
        ],
      ],
    },
    questions: [
      {
        question: "How does Dr. Narodovich choose between a filling, veneer, and crown?",
        answer:
          "After an exam and digital X-rays, Dr. Narodovich evaluates how much healthy enamel remains, your bite forces, and your appearance goals to recommend the most conservative durable option.",
      },
      {
        question: "Does Waikiki Dental offer single-visit milled crowns?",
        answer:
          "No. Waikiki Dental provides traditional lab-made crowns placed over two visits with a protective temporary crown in between.",
      },
      {
        question: "How do I find out which option fits my budget?",
        answer:
          "After an exam and any needed digital X-rays, we give you a clear written estimate comparing viable options, check what your dental plan covers, and review CareCredit financing. We do not accept Medi-Cal.",
      },
    ],
    relatedLinks: [
      { href: "/dental-crowns/", label: "Two-visit lab-made crowns" },
      { href: "/roseville-dental-implants/", label: "Dental implants in Roseville" },
      { href: "/veneers/", label: "Porcelain veneers in Roseville" },
      { href: "/roseville-invisalign/", label: "Invisalign clear aligners" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/crowns",
      label: "American Dental Association: crowns and tooth restoration",
    },
    about: [
      TOOL_ENTITIES.dentalCrown,
      TOOL_ENTITIES.dentalImplant,
      TOOL_ENTITIES.veneer,
      TOOL_ENTITIES.dentalRestoration,
    ],
  },
  {
    slug: "returning-patient-planner",
    title: "Back to the Dentist Visit Planner (After 5+ Years Away)",
    shortTitle: "Returning-Patient Visit Planner",
    seoTitle: "Returning to the Dentist Visit Planner",
    seoDescription:
      "Avoided the dentist for years? Build a calm, step-by-step visit roadmap covering paperless forms, consultation-only starts, phased estimates, and sedation.",
    category: "Dental Anxiety",
    eyebrow: "Zero-judgment visit roadmap",
    updatedOn: "2026-12-09",
    summary:
      "Select how long it has been, your top concern, and your comfort preference to preview a realistic, phased visit roadmap at Waikiki Dental in Roseville.",
    quickAnswer:
      "Returning to the dentist after 5, 10, or 15 years starts with a low-pressure exam, digital X-rays only when clinically helpful, and a written priority plan—not a lecture. Urgent pain or decay is addressed first, while restorative work or implants can be phased calmly with optional oral or monitored IV sedation.",
    intro:
      "Stepping through the door after years away is the hardest part. Pick three quick preferences below to see how our Roseville team structures your first appointment, your written estimate, and any follow-up phases.",
    table: {
      caption: "How Waikiki Dental paces care for patients returning after years away",
      headers: ["Phase", "Primary Focus", "What You Can Expect"],
      rows: [
        [
          "Before Visit 1",
          "Private preparation at home",
          "Paperless registration forms sent by email or text so you skip waiting-room clipboards.",
        ],
        [
          "Visit 1: Listen & Map",
          "Conversation, gentle exam & digital imaging",
          "Plain-language review of what is healthy, what needs care, and a written phased estimate.",
        ],
        [
          "Phase 2: Stabilize",
          "Urgent relief & foundational health",
          "Address any active pain, deep decay, gum care, or weakened teeth at your preferred comfort level.",
        ],
        [
          "Phase 3: Long-Term Goals",
          "Tooth replacement, alignment & maintenance",
          "Optional dental implants, lab-made crowns, Invisalign, or veneers scheduled around your calendar.",
        ],
      ],
    },
    questions: [
      {
        question: "Will I have to complete everything in one overwhelming appointment?",
        answer:
          "No. We organize your written treatment plan into clear phases so you can handle urgent items first and space out restorative or cosmetic goals around your comfort and budget.",
      },
      {
        question: "Can my first appointment be just a consultation if I am anxious?",
        answer:
          "Yes. Call or text (916) 772-6248 if you would like to start with an unhurried sedation consultation before scheduling treatment.",
      },
      {
        question: "Do I have to fill out forms in the waiting room?",
        answer:
          "No. We send secure paperless registration forms by email or text before your visit so you can complete them privately at home.",
      },
    ],
    relatedLinks: [
      { href: "/guides/returning-to-the-dentist-after-years-away/", label: "Full guide: returning after years away" },
      { href: "/iv-sedation/", label: "Monitored IV sedation dentistry" },
      { href: "/new-patients/", label: "Insurance, CareCredit & paperless forms" },
      { href: "/patient-testimonials/", label: "Read verified Roseville reviews" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/dental-care-concerns/questions-about-going-to-the-dentist",
      label: "American Dental Association: questions about going to the dentist",
    },
    about: [TOOL_ENTITIES.dentalAnxiety, TOOL_ENTITIES.sedation],
    isQuietRoute: true,
    isSedationCta: true,
  },
];

export function findPatientTool(slug: string): PatientTool | undefined {
  return patientTools.find((tool) => tool.slug === slug);
}

export const toolRoutes = patientTools.map((tool) => `tools/${tool.slug}`);
