export type GuideTable = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export type GuideEntityRef = {
  "@type": "Thing";
  name: string;
  sameAs: string;
};

const GUIDE_ENTITIES = {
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
  clearAligner: {
    "@type": "Thing" as const,
    name: "Clear aligner",
    sameAs: "https://www.wikidata.org/wiki/Q593903",
  },
  orthodontics: {
    "@type": "Thing" as const,
    name: "Orthodontics",
    sameAs: "https://www.wikidata.org/wiki/Q118301",
  },
  veneer: {
    "@type": "Thing" as const,
    name: "Dental veneer",
    sameAs: "https://www.wikidata.org/wiki/Q1686140",
  },
  toothWhitening: {
    "@type": "Thing" as const,
    name: "Tooth whitening",
    sameAs: "https://www.wikidata.org/wiki/Q143458",
  },
  dentalEmergency: {
    "@type": "Thing" as const,
    name: "Dental emergency",
    sameAs: "https://www.wikidata.org/wiki/Q5259417",
  },
};

export type PatientGuide = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  readingTime: string;
  publishedOn: string;
  updatedOn: string;
  /**
   * Date Dr. Narodovich last reviewed the guide. Leave it out until he has:
   * the page then credits the practice and makes no review claim. Editing a
   * guide changes `updatedOn` only.
   */
  reviewedOn?: string;
  summary: string;
  quickAnswer: string;
  intro: string;
  table: GuideTable;
  sections: { heading: string; body: string }[];
  questions: { question: string; answer: string }[];
  relatedLinks: { href: string; label: string }[];
  source: { href: string; label: string };
  secondSource?: { href: string; label: string };
  professionalRecord?: { href: string; label: string; checked: string };
  about: GuideEntityRef[];
  isSedationTopic?: boolean;
  /** Shows the office phone line right under the quick answer. */
  isUrgentTopic?: boolean;
};

/**
 * Editorial patient guides written around Waikiki Dental's verified Roseville
 * clinical facts and ADA MouthHealthy education. No invented fees, medications,
 * sedation depths, or unverified outcomes.
 */
export const patientGuides: PatientGuide[] = [
  {
    slug: "iv-sedation-vs-oral-sedation-roseville",
    title: "IV Sedation vs. Oral Conscious Sedation in Roseville",
    seoTitle: "IV Sedation vs Oral Sedation in Roseville",
    seoDescription:
      "Compare monitored IV sedation and oral conscious sedation for dental anxiety in Roseville, CA, including active state permits and consultation steps.",
    category: "Sedation & Anxiety",
    readingTime: "4 min read",
    publishedOn: "2026-12-07",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Understand how monitored IV sedation compares with oral conscious sedation, who each option fits best, and what Dr. Narodovich reviews before recommending sedation.",
    quickAnswer:
      "Monitored IV sedation delivers calming medication intravenously so the clinician can adjust relaxation smoothly during longer or higher-anxiety visits, while oral conscious sedation uses prescribed medication taken by mouth beforehand. Both are conscious sedation paired with local numbing, both require an adult driver home, and Dr. Narodovich holds active California credentials for both.",
    intro:
      "Patients across Roseville, Granite Bay, Rocklin, and Lincoln often know they want extra comfort at the dentist, but are unsure whether monitored IV sedation or oral conscious sedation fits their needs. Both are forms of conscious sedation designed to calm dental anxiety while local anesthesia keeps the treatment area numb.",
    table: {
      caption: "Monitored IV sedation vs. adult oral conscious sedation",
      headers: ["Factor", "Monitored IV Sedation", "Adult Oral Conscious Sedation"],
      rows: [
        [
          "How it is given",
          "Delivered intravenously with continuous vital-sign monitoring",
          "Prescribed medication taken by mouth before the visit",
        ],
        [
          "Adjustability",
          "Can be adjusted smoothly in real time during treatment",
          "Fixed dose taken ahead of appointment time",
        ],
        [
          "Common fit",
          "Severe dental anxiety, strong gag reflex, longer restorative visits",
          "Mild-to-moderate dental fear or hesitation about an IV line",
        ],
        [
          "California credential",
          "Moderate Sedation Permit #44 (active, checked Nov 6, 2026)",
          "Adult Oral Conscious Sedation Certificate #1628 (active)",
        ],
        [
          "Ride home required",
          "Yes — responsible adult escort required (no rideshare)",
          "Yes — responsible adult escort required (no rideshare)",
        ],
      ],
    },
    sections: [
      {
        heading: "How monitored IV sedation works",
        body: "With monitored IV sedation, calming medication is delivered intravenously while your vital signs are continuously watched. Because the clinician can adjust the level smoothly throughout treatment, IV sedation is often discussed for severe dental anxiety, strong gag reflexes, or longer restorative visits such as dental implants or multiple crowns. Many patients remember very little afterward, though clinically it is moderate conscious sedation rather than general anesthesia.",
      },
      {
        heading: "How adult oral conscious sedation works",
        body: "Oral conscious sedation uses prescribed medication taken by mouth before your dental visit so you arrive deeply relaxed and calm in the chair. Patients remain awake and able to respond to instructions while feeling less tense about sights, sounds, or time passing. Dr. Narodovich holds active Dental Board of California Adult Oral Conscious Sedation Certificate #1628 in addition to Moderate Sedation Permit #44.",
      },
      {
        heading: "How Dr. Narodovich helps you decide safely",
        body: "Not every patient is a candidate for every sedation method. During a Roseville sedation consultation, Dr. Narodovich reviews your medical history, current medications, allergies, prior experiences with anesthesia, and the dental procedures you need. You can also ask who will administer and monitor sedation for your specific appointment before anything is scheduled.",
      },
      {
        heading: "Planning a safe ride home and recovery",
        body: "Both monitored IV sedation and oral conscious sedation affect alertness and coordination afterward. You will need a responsible adult to drive you home from our Pleasant Grove Boulevard office and stay with you as medication wears off. Our team gives you clear written preparation and recovery instructions before appointment day.",
      },
    ],
    questions: [
      {
        question: "Is IV sedation deeper than oral conscious sedation?",
        answer:
          "IV sedation allows real-time adjustment during your visit and is often considered for higher anxiety or longer restorative procedures, while oral conscious sedation uses medication taken by mouth. Dr. Narodovich explains the intended level of awareness for your specific plan at your consultation.",
      },
      {
        question: "Does Dr. Narodovich hold California permits for both IV and oral sedation?",
        answer:
          "Yes. Dental Board of California records checked November 6, 2026 showed current-active status for California dentist license #57101, Moderate Sedation Permit #44, and Adult Oral Conscious Sedation Certificate #1628.",
      },
      {
        question: "How do I schedule a sedation consultation in Roseville?",
        answer:
          "Call or text our Roseville front desk at (916) 772-6248 and ask for a sedation consultation. Our front desk arranges sedation consultations directly.",
      },
    ],
    relatedLinks: [
      { href: "/iv-sedation/", label: "IV sedation dentistry in Roseville" },
      { href: "/oral-sedation/", label: "Oral conscious sedation in Roseville" },
      { href: "/tools/dental-anxiety-quiz/", label: "Take the private dental anxiety quiz" },
      { href: "/tools/california-sedation-permit-guide/", label: "Verify California sedation permits" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/anesthesia-and-sedation",
      label: "American Dental Association: anesthesia and sedation",
    },
    professionalRecord: {
      href: "https://search.dca.ca.gov/profile/440/4417/44/MS",
      label: "Dr. Narodovich’s Moderate Sedation Permit #44",
      checked: "November 6, 2026",
    },
    about: [GUIDE_ENTITIES.sedation, GUIDE_ENTITIES.dentalAnxiety],
    isSedationTopic: true,
  },
  {
    slug: "what-to-expect-iv-sedation-dentist",
    title: "What to Expect at an IV Sedation Dental Visit in Roseville",
    seoTitle: "What to Expect at an IV Sedation Visit",
    seoDescription:
      "Step-by-step guide to preparing for monitored IV sedation at Waikiki Dental in Roseville, from your first phone call and consultation to recovery at home.",
    category: "Sedation & Anxiety",
    readingTime: "4 min read",
    publishedOn: "2026-12-07",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Walk through every step of monitored IV sedation dentistry in Roseville so there are no surprises from your initial call through getting a ride home.",
    quickAnswer:
      "An IV sedation visit at Waikiki Dental starts with a consultation-only appointment arranged by phone or text at (916) 772-6248. After Dr. Narodovich reviews your medical history, imaging, and written estimate, treatment day includes continuous vital-sign monitoring, local numbing, and a ride home with your responsible adult escort.",
    intro:
      "For many anxious adults, fear of the unknown is the hardest part of calling a dentist. Knowing exactly what happens before, during, and after a monitored IV sedation appointment in Roseville makes taking the first step much easier.",
    table: {
      caption: "Step-by-step IV sedation appointment overview",
      headers: ["Stage", "Where It Happens", "What You Can Expect"],
      rows: [
        [
          "1. Phone or text scheduling",
          "Roseville front desk (916) 772-6248",
          "Arrange a calm sedation consultation and receive paperless forms ahead of arrival.",
        ],
        [
          "2. Consultation & written plan",
          "1271 Pleasant Grove Blvd. Suite #100",
          "Medical review, targeted digital imaging, eligibility confirmation, and itemized written estimate.",
        ],
        [
          "3. Preparation & escort",
          "At home before appointment day",
          "Follow written eating/drinking rules and confirm the responsible adult driving you home.",
        ],
        [
          "4. Monitored treatment & rest",
          "Waikiki Dental Roseville",
          "Continuous monitoring, local numbing, unhurried recovery, and written aftercare guidance.",
        ],
      ],
    },
    sections: [
      {
        heading: "Step 1: Call or text our Roseville front desk",
        body: "IV sedation consultations are arranged directly by our front desk at (916) 772-6248. Let our team know you are interested in sedation dentistry, ask whether there is a consultation fee and what it covers, and tell us anything that makes dental visits stressful for you.",
      },
      {
        heading: "Step 2: An unhurried consultation with zero pressure",
        body: "Your first visit is about listening and gathering accurate information, not rushing into treatment. Dr. Narodovich reviews your medical history, medications, allergies, and dental goals, takes digital X-rays only when clinically helpful, and explains your options in plain language alongside a written estimate separating sedation and dental fees.",
      },
      {
        heading: "Step 3: Preparing for your sedation appointment",
        body: "Once you confirm your plan and who will administer and monitor sedation for your procedure, our Roseville team provides written preparation instructions tailored to your health history. You will also confirm the responsible adult who will drive you home from 1271 Pleasant Grove Blvd. Suite #100 and stay with you afterward.",
      },
      {
        heading: "Step 4: Calm, monitored care and quiet recovery",
        body: "During your appointment, monitoring equipment tracks your comfort and vital signs continuously while local anesthesia numbs the teeth being treated. Afterward, you rest until you are ready to leave with your escort, and we send home clear written recovery instructions and our direct phone number if questions come up.",
      },
    ],
    questions: [
      {
        question: "Will dental treatment happen during my initial sedation consultation?",
        answer:
          "Your consultation focuses on reviewing your medical history, examining your teeth, confirming sedation eligibility, and providing a written estimate so you can decide comfortably before scheduling your treatment visit.",
      },
      {
        question: "Will I remember my IV sedation appointment?",
        answer:
          "Many patients feel deeply relaxed and remember very little of their procedure afterward, though clinically IV sedation is moderate conscious sedation rather than general anesthesia.",
      },
      {
        question: "Can I take a rideshare home after IV sedation?",
        answer:
          "No. Because sedation medication affects alertness and coordination, a responsible adult you know must drive you home and help monitor your recovery.",
      },
    ],
    relatedLinks: [
      { href: "/iv-sedation/", label: "Explore IV sedation dentistry in Roseville" },
      { href: "/guides/iv-sedation-dental-recovery-timeline/", label: "Hour-by-hour IV sedation recovery timeline" },
      { href: "/tools/california-sedation-permit-guide/", label: "Pre-sedation checklist & permit lookup" },
      { href: "/patient-testimonials/", label: "Read verified Roseville patient reviews" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/anesthesia-and-sedation",
      label: "American Dental Association: anesthesia and sedation",
    },
    professionalRecord: {
      href: "https://search.dca.ca.gov/profile/440/4417/44/MS",
      label: "Dr. Narodovich’s Moderate Sedation Permit #44",
      checked: "November 6, 2026",
    },
    about: [GUIDE_ENTITIES.sedation, GUIDE_ENTITIES.dentalAnxiety],
    isSedationTopic: true,
  },
  {
    slug: "returning-to-the-dentist-after-years-away",
    title: "Haven’t Been to the Dentist in Years? What a Calm First Visit Looks Like",
    seoTitle: "Returning to the Dentist After Years Away",
    seoDescription:
      "Avoided the dentist for years out of fear or embarrassment? Learn how Waikiki Dental in Roseville plans zero-judgment exams, phased care, and sedation.",
    category: "Dental Anxiety",
    readingTime: "4 min read",
    publishedOn: "2026-12-07",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "A practical, zero-judgment walkthrough for Roseville, Granite Bay, Rocklin, and Lincoln adults ready to come back to dental care at their own pace.",
    quickAnswer:
      "Coming back to the dentist after 5, 10, or 20 years starts with a calm conversation, low-dose digital imaging only when helpful, and a written priority roadmap—never a lecture. At Waikiki Dental in Roseville, urgent concerns are stabilized first and restorative work can be phased gently with oral or monitored IV sedation.",
    intro:
      "Thousands of adults delay dental appointments for five, ten, or even fifteen years because of a difficult childhood visit, fear of lectures, or worry about what a dentist might find. At Waikiki Dental in Roseville, Dr. Narodovich built the practice specifically so returning patients feel respected, heard, and never judged.",
    table: {
      caption: "How returning-patient care is phased at Waikiki Dental",
      headers: ["Stage", "Goal", "How We Keep It Comfortable"],
      rows: [
        [
          "Paperless intake",
          "Skip waiting-room clipboards",
          "Secure registration forms sent by email or text to finish privately at home.",
        ],
        [
          "First conversation & exam",
          "Understand what is healthy and what needs attention",
          "Dr. Narodovich listens first and reviews digital X-rays in plain language.",
        ],
        [
          "Priority written plan",
          "Avoid feeling overwhelmed",
          "Care organized into urgent, stabilizing, and long-term phases with CareCredit options.",
        ],
        [
          "Comfort choices",
          "Match your anxiety level",
          "Gentle pacing, oral conscious sedation (#1628), or monitored IV sedation (#44).",
        ],
      ],
    },
    sections: [
      {
        heading: "You will never get a lecture at Waikiki Dental",
        body: "Whether it has been two years or twenty since your last cleaning, our Roseville team focuses strictly on where you are today and where you want to be. We send paperless registration forms ahead of time so you can complete paperwork privately at home rather than feeling tense in a waiting room.",
      },
      {
        heading: "Starting with a conversation and clear visuals",
        body: "Before picking up an instrument, Dr. Narodovich sits down to hear what brought you in and what has made past dental care uncomfortable. Low-dose digital X-rays and a gentle exam show what is healthy and what needs attention, and he reviews every image with you in plain language.",
      },
      {
        heading: "Prioritizing care in realistic, comfortable phases",
        body: "You do not have to solve every dental issue all at once. We organize your written estimate into clear priorities: relieving any urgent pain or active decay first, stabilizing weakened teeth with composite fillings or two-visit lab-made crowns, and pacing longer-term goals like dental implants or cosmetic refinements around your budget and calendar.",
      },
      {
        heading: "Comfort options including monitored IV sedation",
        body: "If anxiety or a strong gag reflex still makes the idea of sitting in the chair feel overwhelming, ask about monitored IV sedation or oral conscious sedation. In many cases, compatible restorative treatments can be grouped safely into fewer visits once Dr. Narodovich confirms your medical eligibility.",
      },
    ],
    questions: [
      {
        question: "What if I am embarrassed about the condition of my teeth?",
        answer:
          "You are in the right place. Our team works every week with returning patients who avoided the dentist for years, and our only focus is helping you feel comfortable and move forward without judgment.",
      },
      {
        question: "Will I know the cost before any treatment starts?",
        answer:
          "Yes. After your exam, we provide a written estimate broken down by priority, check what your dental insurance plan covers, and review CareCredit financing options. We do not accept Medi-Cal.",
      },
      {
        question: "Can I start with just an exam and conversation?",
        answer:
          "Yes. Routine exams can be requested online at /request-appointment/, or you can call or text (916) 772-6248 if you would like to start with an IV sedation consultation.",
      },
    ],
    relatedLinks: [
      { href: "/tools/returning-patient-planner/", label: "Build your returning-patient visit roadmap" },
      { href: "/tools/dental-anxiety-quiz/", label: "Take the private dental anxiety self-check" },
      { href: "/iv-sedation/", label: "Monitored IV sedation in Roseville" },
      { href: "/new-patients/", label: "New-patient forms, insurance, and CareCredit" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/dental-care-concerns/questions-about-going-to-the-dentist",
      label: "American Dental Association: questions about going to the dentist",
    },
    about: [GUIDE_ENTITIES.dentalAnxiety, GUIDE_ENTITIES.sedation],
    isSedationTopic: true,
  },
  {
    slug: "lab-made-crowns-vs-same-day-crowns",
    title: "Two-Visit Lab-Made Dental Crowns vs. Same-Day Crowns",
    seoTitle: "Lab-Made vs Same-Day Crowns in Roseville",
    seoDescription:
      "Learn why Waikiki Dental in Roseville provides two-visit lab-made dental crowns instead of same-day CEREC crowns, and what happens at each visit.",
    category: "Restorative Care",
    readingTime: "4 min read",
    publishedOn: "2026-12-07",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Compare two-visit lab-crafted crowns with single-visit milled crowns so you know exactly how Waikiki Dental restores cracked or weakened teeth in Roseville.",
    quickAnswer:
      "No: Waikiki Dental does not offer same-day CEREC crowns. We provide traditional two-visit lab-made dental crowns crafted by skilled dental laboratory technicians for tailored shade, bite contacts, and marginal fit, protected by a temporary crown between your two Roseville appointments.",
    intro:
      "Patients comparing dental crowns in Roseville often ask whether Waikiki Dental offers same-day CEREC crowns. The clear answer is no: our practice provides traditional lab-made crowns over two visits, protected by a temporary crown in between.",
    table: {
      caption: "Traditional two-visit lab-made crowns vs. single-visit milled crowns",
      headers: ["Attribute", "Two-Visit Lab-Made Crown (Offered)", "Same-Day Milled Crown (Not Offered)"],
      rows: [
        [
          "Offered at Waikiki Dental",
          "Yes — standard crown workflow",
          "No — not offered at Waikiki Dental",
        ],
        [
          "How the crown is crafted",
          "Fabricated by a dental laboratory from detailed tooth records",
          "Milled in-office from a single ceramic block during one visit",
        ],
        [
          "Appointment structure",
          "Visit 1: prepare & temporary crown; Visit 2: try-in & cement",
          "One extended appointment",
        ],
        [
          "Customization focus",
          "Detailed shade characterization, contour, and bite refinement",
          "Limited to chairside block materials and milling speed",
        ],
      ],
    },
    sections: [
      {
        heading: "How traditional two-visit lab crowns work",
        body: "During your first visit at our Pleasant Grove Boulevard office, Dr. Narodovich thoroughly numbs the tooth, shapes it conservatively, captures precise records for our dental laboratory, and fits a protective temporary crown. Between visits, skilled lab technicians craft your finished crown to match your tooth contours, shade, and bite before you return for final try-in and cementation.",
      },
      {
        heading: "How lab-made crowns differ from same-day milled crowns",
        body: "Same-day systems mill a crown in-office from a single ceramic block during one longer appointment. Traditional two-visit crowns take a second short visit so a dedicated dental lab can customize fit, marginal seal, shading, and bite contacts carefully across a broader range of restorative situations.",
      },
      {
        heading: "Caring for your temporary crown between visits",
        body: "Your temporary crown protects the prepared tooth while the lab finishes your restoration. Chewing on the opposite side when possible, skipping sticky or very hard foods, and brushing and flossing gently around the area keep it secure. If a temporary crown ever feels loose or comes off, call our Roseville office at (916) 772-6248.",
      },
      {
        heading: "Clear estimates and comfort for crown appointments",
        body: "Before preparing any tooth, we walk you through whether a crown, composite filling, or porcelain veneer is the smartest fit and give you a written estimate covering the crown and any needed imaging or buildup. If restorative appointments make you anxious, ask about monitored IV sedation or oral conscious sedation.",
      },
    ],
    questions: [
      {
        question: "Does Waikiki Dental offer CEREC or same-day crowns?",
        answer:
          "No. Waikiki Dental provides traditional lab-made crowns over two visits with a temporary crown between appointments.",
      },
      {
        question: "How long is the second visit to place my final lab-made crown?",
        answer:
          "Your second visit is typically shorter than the preparation visit: we remove the temporary crown, check the fit, bite, and shade of your lab-crafted crown, and cement it securely.",
      },
      {
        question: "Can a lab-made crown restore a dental implant?",
        answer:
          "Yes. Custom lab-made crowns are used both to reinforce natural cracked or weakened teeth and to complete single or multiple dental implant restorations.",
      },
    ],
    relatedLinks: [
      { href: "/dental-crowns/", label: "Dental crowns in Roseville" },
      { href: "/guides/temporary-crown-fell-off-what-to-do/", label: "Temporary crown fell off guide" },
      { href: "/guides/tooth-pain-after-dental-crown/", label: "Tooth sensitivity after a crown" },
      { href: "/tools/treatment-comparison/", label: "Compare crowns, fillings, and implants" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/crowns",
      label: "American Dental Association: crowns",
    },
    about: [GUIDE_ENTITIES.dentalCrown, GUIDE_ENTITIES.dentalRestoration],
  },
  {
    slug: "dental-implants-with-iv-sedation",
    title: "Dental Implants with IV Sedation: Stages & Planning in Roseville",
    seoTitle: "Dental Implants with IV Sedation Guide",
    seoDescription:
      "Learn how Roseville patients combine dental implant planning and restoration with monitored IV sedation, clear treatment stages, and written estimates.",
    category: "Implants & Sedation",
    readingTime: "5 min read",
    publishedOn: "2026-12-07",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "See how dental implant treatment unfolds step by step in Roseville, how provider roles are clarified upfront, and how monitored IV sedation helps anxious patients.",
    quickAnswer:
      "Every dental implant plan at Waikiki Dental starts with a Roseville exam and digital imaging to map out stages, provider roles, and a written estimate. Anxious patients can discuss monitored IV sedation (CA Permit #44) at consultation, and any surgical specialist coordination is clarified upfront before you commit.",
    intro:
      "Missing one or more teeth affects chewing comfort, speech, and confidence—yet fear of surgery stops many adults from asking about dental implants. At Waikiki Dental in Roseville, we pair transparent, stage-by-stage implant planning with monitored IV sedation options so you know every detail before you decide.",
    table: {
      caption: "Dental implant stages and comfort planning in Roseville",
      headers: ["Stage", "Clinical Focus", "Clarity Confirmed Upfront"],
      rows: [
        [
          "1. Consultation & imaging",
          "Evaluate space, gum health, bite, and jawbone support",
          "Compare implants vs. bridges honestly and review a written stage-by-stage estimate.",
        ],
        [
          "2. Placement & healing",
          "Titanium implant post stabilizes within surrounding bone",
          "Exact clinician and location confirmed ahead of scheduling, including any specialist referral.",
        ],
        [
          "3. Abutment & lab crown",
          "Connector abutment and custom-shaded crown fitted to your bite",
          "Restorative visits and sedation comfort options confirmed around your medical history.",
        ],
        [
          "4. Ongoing care",
          "Daily home hygiene and routine Roseville maintenance",
          "Long-term tooth replacement backed by regular exams and professional cleanings.",
        ],
      ],
    },
    sections: [
      {
        heading: "Starting with a Roseville implant consultation",
        body: "Every implant plan begins at our office on Pleasant Grove Boulevard. Dr. Narodovich examines the gap, surrounding teeth, gum health, and jawbone support with digital imaging, compares implants honestly against dental bridges and removable options, and explains each stage clearly.",
      },
      {
        heading: "Clarifying who handles placement and restoration",
        body: "Dental implants proceed in distinct stages: placing the titanium implant post, allowing healing time for the surrounding jawbone to stabilize around it, and attaching the connector abutment and custom crown. Depending on your clinical plan, surgical placement may involve a specialist referral. Before you schedule surgery, our team spells out exactly who will place the implant, where each visit takes place, and when you return to Waikiki Dental for the final crown.",
      },
      {
        heading: "Pairing dental implant care with monitored IV sedation",
        body: "If dental anxiety, sensitivity, or a strong gag reflex makes the idea of implant appointments stressful, let us know when you call or text (916) 772-6248. Dr. Narodovich holds California Moderate Sedation Permit #44 and reviews your medical history to confirm whether monitored IV sedation fits the visits handled at our Roseville office.",
      },
      {
        heading: "Caring for your implant over the long term",
        body: "Dental implants are designed for long-term tooth replacement with ongoing routine care rather than a set-and-forget fix. Daily brushing, interdental cleaning around the implant crown, and routine exams and cleanings at our Roseville office protect the surrounding gums and supporting bone for years to come.",
      },
    ],
    questions: [
      {
        question: "Do all dental implant stages happen in one office?",
        answer:
          "Your consultation takes place at Waikiki Dental in Roseville. The clinician and location for surgical placement depend on your treatment plan; we explain any specialist involvement and when you return to Waikiki Dental for your final crown before you commit.",
      },
      {
        question: "Can anxious patients use IV sedation for dental implant visits?",
        answer:
          "You can discuss monitored IV sedation during your consultation. Dr. Narodovich evaluates your medical history, medications, and planned visits first to confirm eligibility and who will administer and monitor sedation.",
      },
      {
        question: "How does Waikiki Dental structure dental implant estimates?",
        answer:
          "After your exam, we provide a written estimate breaking out the implant post, abutment, and custom crown separately alongside any imaging, bone grafting, temporary tooth, or sedation needed for your case.",
      },
    ],
    relatedLinks: [
      { href: "/roseville-dental-implants/", label: "Dental implants in Roseville" },
      { href: "/guides/dental-implant-timeline-month-by-month/", label: "Dental implant timeline step-by-step" },
      { href: "/guides/dental-implant-vs-bridge-vs-denture/", label: "Implant vs. bridge vs. partial denture" },
      { href: "/iv-sedation/", label: "Monitored IV sedation dentistry" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/implants",
      label: "American Dental Association: dental implants",
    },
    about: [GUIDE_ENTITIES.dentalImplant, GUIDE_ENTITIES.sedation],
    isSedationTopic: true,
  },
  {
    slug: "dental-implant-and-sedation-cost-guide-roseville",
    title: "How Dental Implant and IV Sedation Estimates Work in Roseville",
    seoTitle: "Implant & IV Sedation Cost Guide Roseville",
    seoDescription:
      "Understand what shapes dental implant and IV sedation estimates in Roseville, CA, how dental insurance and CareCredit work, and what to ask before booking.",
    category: "Estimates & Financing",
    readingTime: "4 min read",
    publishedOn: "2026-12-07",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "A transparent breakdown of the components inside a written dental implant or IV sedation estimate at Waikiki Dental—plus insurance, CareCredit, and Medi-Cal policies.",
    quickAnswer:
      "Waikiki Dental provides personalized written estimates after an exam rather than generic online prices. Sedation estimates separate sedation fees from dental treatment fees, implant estimates itemize the post, abutment, custom crown, and imaging, and we check dental insurance plans plus accept CareCredit financing (Medi-Cal is not accepted).",
    intro:
      "Patients researching IV sedation or dental implants in Roseville naturally want to understand costs before stepping into an office. Because every mouth, health history, and treatment plan differs, Waikiki Dental does not quote generic online prices—instead, we walk through every cost factor openly and put your personalized estimate in writing before treatment begins.",
    table: {
      caption: "Line items commonly itemized in written implant and sedation estimates",
      headers: ["Estimate Category", "Components Broken Out in Writing", "Payment & Coverage Check"],
      rows: [
        [
          "IV or Oral Sedation",
          "Consultation fee (if any), sedation administration/monitoring fee, separate from dental work",
          "Front desk verifies plan benefits before treatment; CareCredit available.",
        ],
        [
          "Dental Implant",
          "Diagnostic imaging, titanium implant post, abutment, custom lab-made crown, any grafting or temporary tooth",
          "Itemized by stage so you can pace visits and compare against bridges.",
        ],
        [
          "Payment Methods",
          "Cash, checks, debit, major credit cards, and CareCredit monthly financing",
          "Medi-Cal is not accepted; call (916) 772-6248 to check other dental plans.",
        ],
      ],
    },
    sections: [
      {
        heading: "What shapes an IV sedation dentistry estimate",
        body: "Every sedation estimate has two distinct parts: the dental procedures you need and the sedation planned for those appointments. During your Roseville consultation, our team separates the sedation fee from the dental treatment fees, lists any needed digital imaging or follow-up visits, and checks what your dental insurance covers so you know your expected out-of-pocket cost upfront.",
      },
      {
        heading: "What shapes a dental implant estimate in Roseville",
        body: "Replacing a missing tooth with a dental implant involves multiple clinical components: the titanium implant post, the connector abutment, and the custom lab-made crown, plus any diagnostic imaging, bone grafting, temporary restoration, or sedation required. Breaking each stage out in writing makes it easy to compare an implant against a bridge or removable alternative and understand any specialist fees if a surgeon participates in placement.",
      },
      {
        heading: "Dental insurance, CareCredit financing, and payment methods",
        body: "Before your visit, call (916) 772-6248 or email office@waikikidental.com so our front desk can check what your specific dental plan covers for exams, restorative care, crowns, or implants. We accept cash, checks, debit, major credit cards, and CareCredit financing so you can spread out-of-pocket costs into manageable monthly payments. We do not accept Medi-Cal.",
      },
      {
        heading: "Smart questions to ask before booking your consultation",
        body: "When you call or text our Roseville front desk about a sedation or implant consultation, ask our team directly whether there is a consultation fee and what it covers, what dental insurance information to share ahead of time, and whether care can be phased across appointments to fit your budget.",
      },
    ],
    questions: [
      {
        question: "Why does Waikiki Dental provide written estimates after an exam instead of flat prices online?",
        answer:
          "Treatment scope varies widely based on tooth health, bone support, imaging needs, appointment length, and insurance benefits. An exam ensures your written estimate reflects your actual care rather than a rough guess.",
      },
      {
        question: "Does Waikiki Dental accept CareCredit for IV sedation and dental implants?",
        answer:
          "Yes. CareCredit financing is available to help spread out-of-pocket costs into monthly payments alongside cash, checks, debit, and major credit cards.",
      },
      {
        question: "Does Waikiki Dental accept Medi-Cal?",
        answer:
          "No. We do not accept Medi-Cal. If you carry another dental insurance plan, call (916) 772-6248 or email office@waikikidental.com before your appointment so our front desk can check your coverage.",
      },
    ],
    relatedLinks: [
      { href: "/iv-sedation/", label: "IV sedation dentistry in Roseville" },
      { href: "/roseville-dental-implants/", label: "Dental implants in Roseville" },
      { href: "/new-patients/", label: "New-patient payment and insurance details" },
      { href: "/tools/treatment-comparison/", label: "Compare dental treatment options" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/dental-care-concerns/questions-about-going-to-the-dentist",
      label: "American Dental Association: questions about going to the dentist",
    },
    about: [GUIDE_ENTITIES.dentalImplant, GUIDE_ENTITIES.sedation],
  },
  /* ------------------------------------------------------------------ *
   * 14 High-AEO Clinical Guides (Added December 9, 2026)
   * ------------------------------------------------------------------ */
  {
    slug: "iv-sedation-vs-general-anesthesia-dentist",
    title: "IV Sedation vs. General Anesthesia at the Dentist: Key Differences",
    seoTitle: "IV Sedation vs General Anesthesia Dentist",
    seoDescription:
      "Compare moderate IV conscious sedation with general anesthesia for dental care: breathing, awareness, safety monitoring, and California permits.",
    category: "Sedation & Anxiety",
    readingTime: "4 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Clarify the clinical difference between moderate IV conscious sedation and hospital-level general anesthesia so you know what to expect at a dental office.",
    quickAnswer:
      "Moderate IV sedation keeps you breathing independently and able to respond to gentle prompts while feeling deeply calm and remembering very little afterward. General anesthesia renders you completely unconscious and typically requires airway support in a hospital or surgical facility. Waikiki Dental offers monitored moderate IV sedation under California Permit #44.",
    intro:
      "Many anxious patients search for \"sleep dentistry\" when they actually want to understand the difference between monitored moderate IV sedation and full general anesthesia. Knowing how each works clinically makes your consultation conversation much clearer.",
    table: {
      caption: "Moderate IV conscious sedation vs. general anesthesia",
      headers: ["Clinical Dimension", "Monitored Moderate IV Sedation", "General Anesthesia"],
      rows: [
        [
          "Consciousness level",
          "Deeply relaxed conscious state; responsive to purposeful cues",
          "Complete unconsciousness",
        ],
        [
          "Breathing",
          "Patient breathes independently without airway intubation",
          "Often requires active airway support",
        ],
        [
          "Memory of visit",
          "Many patients remember very little afterward",
          "No awareness or memory during anesthesia",
        ],
        [
          "Typical setting",
          "Permitted dental office (CA Moderate Sedation Permit)",
          "Hospital, surgery center, or dedicated general-anesthesia setup",
        ],
      ],
    },
    sections: [
      {
        heading: "What moderate IV sedation actually feels like",
        body: "Clinically, moderate IV sedation is conscious sedation rather than full unconsciousness. You breathe on your own while vital signs are monitored continuously and local anesthesia numbs the teeth being treated. Most anxious adults describe feeling calm, heavy, and unbothered by time passing, with minimal memory of the appointment afterward.",
      },
      {
        heading: "When general anesthesia is typically reserved",
        body: "General anesthesia places a patient into full unconsciousness and carries different airway and medical requirements. It is most often reserved for major maxillofacial surgery, hospital-based cases, or complex medical circumstances managed by an anesthesiology team rather than routine office restorative dentistry.",
      },
      {
        heading: "How California regulates office sedation permits",
        body: "In California, a dentist must hold separate active Dental Board of California authorization beyond a DDS/DMD license to administer moderate sedation or oral conscious sedation. Dr. Narodovich holds verified active California license #57101, Moderate Sedation Permit #44, and Adult Oral Conscious Sedation Certificate #1628.",
      },
      {
        heading: "Confirming the safest plan at your Roseville consultation",
        body: "Before scheduling any sedation procedure, Dr. Narodovich reviews your health history, current medications, sleep apnea or breathing history, and dental treatment goals. Call or text (916) 772-6248 to arrange a calm consultation in Roseville and confirm exactly who will administer and monitor your care.",
      },
    ],
    questions: [
      {
        question: "Does Waikiki Dental offer general anesthesia?",
        answer:
          "Waikiki Dental provides monitored moderate IV sedation (California Moderate Sedation Permit #44) and adult oral conscious sedation (Certificate #1628), not hospital general anesthesia.",
      },
      {
        question: "Do I breathe on my own during moderate IV sedation?",
        answer:
          "Yes. During moderate conscious sedation, patients maintain their own breathing while vital signs are continuously monitored.",
      },
      {
        question: "How do I check if moderate IV sedation is safe for my health history?",
        answer:
          "Call or text (916) 772-6248 to book a Roseville consultation. Dr. Narodovich reviews your medical history, prescriptions, and planned dental work before recommending any sedation option.",
      },
    ],
    relatedLinks: [
      { href: "/iv-sedation/", label: "Monitored IV sedation in Roseville" },
      { href: "/guides/iv-sedation-vs-oral-sedation-roseville/", label: "IV sedation vs. oral conscious sedation" },
      { href: "/tools/california-sedation-permit-guide/", label: "Verify California sedation permits" },
      { href: "/dr-narodovich/", label: "View Dr. Narodovich's active DCA licenses" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/anesthesia-and-sedation",
      label: "American Dental Association: anesthesia and sedation",
    },
    professionalRecord: {
      href: "https://search.dca.ca.gov/profile/440/4417/44/MS",
      label: "Dr. Narodovich’s Moderate Sedation Permit #44",
      checked: "November 6, 2026",
    },
    about: [GUIDE_ENTITIES.sedation, GUIDE_ENTITIES.dentalAnxiety],
    isSedationTopic: true,
  },
  {
    slug: "iv-sedation-dental-recovery-timeline",
    title: "IV Sedation Dental Recovery Timeline: Hour-by-Hour Aftercare",
    seoTitle: "IV Sedation Recovery Timeline & Aftercare",
    seoDescription:
      "Know what to expect hour by hour after monitored IV dental sedation: escort pickup, drowsiness, soft foods, driving restrictions, and returning to work.",
    category: "Sedation & Anxiety",
    readingTime: "4 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Plan your ride home, rest window, meals, and next-day schedule with a clear hour-by-hour recovery timeline after monitored IV sedation dentistry.",
    quickAnswer:
      "After monitored IV sedation, expect drowsiness and slowed reaction times for the rest of the day. A responsible adult must drive you home and stay with you while sedation and local numbing wear off. Plan to rest, hydrate, eat soft foods once numbness fades, and avoid driving, alcohol, or major decisions for 24 hours.",
    intro:
      "Planning work, childcare, and transportation is one of the easiest ways to feel calm before an IV sedation visit. While every patient clears medication at a slightly different pace, most recoveries follow a predictable rest-first rhythm.",
    table: {
      caption: "Typical recovery milestones after monitored IV dental sedation",
      headers: ["Timeframe", "What You May Feel", "Practical Safety Guidance"],
      rows: [
        [
          "First 30–60 minutes",
          "Groggy, calm, mouth still numb from local anesthetic",
          "Rest in the office until cleared for discharge to your responsible adult escort.",
        ],
        [
          "Hours 1–6 at home",
          "Sleepy; lingering numbness slowly fading",
          "Sip cool water, rest with head elevated, avoid chewing until numbness wears off completely.",
        ],
        [
          "Remainder of Day 1",
          "Alertness returning gradually; mild fatigue",
          "Soft cool or lukewarm foods, no driving, no alcohol, no signing legal or financial documents.",
        ],
        [
          "After 24 hours",
          "Most patients feel back to baseline alertness",
          "Follow any procedure-specific aftercare instructions from Dr. Narodovich before resuming normal routine.",
        ],
      ],
    },
    sections: [
      {
        heading: "Immediate discharge and your escort home",
        body: "After treatment finishes, you rest quietly while our team checks your alertness and reviews written aftercare instructions with both you and your accompanying adult. Because judgment and coordination remain slowed, you cannot drive yourself or ride alone in a taxi or rideshare.",
      },
      {
        heading: "Protecting numb lips and cheeks during the first hours",
        body: "Local anesthesia keeps treated teeth numb during your visit and continues working for a few hours afterward. Stick to small sips of water at first and avoid hot drinks or chewing until full feeling returns to your tongue, lips, and cheeks so you do not accidentally bite yourself.",
      },
      {
        heading: "Rest, hydration, and gentle meals",
        body: "Plan a quiet afternoon on the couch or in bed with your escort nearby. Once numbness fades, choose soft, gentle options such as yogurt, smoothies eaten with a spoon, scrambled eggs, or lukewarm broth, following any procedure-specific rules if you had an extraction or implant stage.",
      },
      {
        heading: "When to call our Roseville office during recovery",
        body: "Mild drowsiness and grogginess are expected on appointment day, but severe worsening pain, unexpected bleeding, fever, or allergic symptoms are never something to ignore. Keep our direct Roseville office number (916) 772-6248 nearby, and seek immediate emergency medical care if breathing or swallowing trouble ever occurs.",
      },
    ],
    questions: [
      {
        question: "Can I go back to work the afternoon of my IV sedation visit?",
        answer:
          "No. Plan to take the full day off to rest at home, and avoid driving, operating machinery, or making important work decisions for 24 hours.",
      },
      {
        question: "How long should my escort stay with me after IV sedation?",
        answer:
          "Arrange for a responsible adult to drive you home and remain with you while the medication wears off on appointment day, following the written discharge instructions given at our office.",
      },
      {
        question: "Will I remember the drive home?",
        answer:
          "Some patients feel hazy about parts of the afternoon even after they seem awake, which is why written instructions and an attentive escort are essential.",
      },
    ],
    relatedLinks: [
      { href: "/guides/what-to-eat-before-and-after-iv-sedation/", label: "What to eat before and after IV sedation" },
      { href: "/guides/what-to-expect-iv-sedation-dentist/", label: "What to expect at an IV sedation visit" },
      { href: "/iv-sedation/", label: "Monitored IV sedation in Roseville" },
      { href: "/tools/california-sedation-permit-guide/", label: "Pre-sedation preparation checklist" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/anesthesia-and-sedation",
      label: "American Dental Association: anesthesia and sedation",
    },
    about: [GUIDE_ENTITIES.sedation],
    isSedationTopic: true,
  },
  {
    slug: "can-you-feel-pain-during-iv-sedation",
    title: "Can You Feel Pain or Wake Up During IV Dental Sedation?",
    seoTitle: "Do You Feel Pain During IV Sedation?",
    seoDescription:
      "Learn how local anesthesia pairs with monitored IV conscious sedation to keep dental care comfortable, calm, and continuously adjusted around you.",
    category: "Sedation & Anxiety",
    readingTime: "4 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Understand why local numbing works alongside IV sedation, what awareness actually feels like, and how continuous monitoring protects your comfort.",
    quickAnswer:
      "Monitored IV sedation relieves anxiety and relaxes you deeply, while local dental anesthesia blocks pain signals in the teeth being treated. Because IV sedation is conscious sedation rather than general anesthesia, you do not \"wake up\" mid-procedure in distress—you stay relaxed and continuously monitored, and comfort can be adjusted immediately.",
    intro:
      "The two biggest fears anxious patients share before a sedation consultation are \"What if I feel everything?\" and \"What if I wake up halfway through?\" Understanding how sedation and local anesthesia work together clears up both worries.",
    table: {
      caption: "How comfort is layered during an IV sedation dental visit",
      headers: ["Comfort Layer", "What It Does", "Why Both Matter"],
      rows: [
        [
          "Monitored IV sedation",
          "Calms anxiety, slows stress response, and dulls awareness of sights and sounds",
          "Helps fearful patients sit calmly and often leaves minimal memory afterward.",
        ],
        [
          "Local anesthesia",
          "Numbs nerves directly around the teeth being treated",
          "Blocks pain signals completely once you are already relaxed.",
        ],
        [
          "Continuous monitoring",
          "Tracks vital signs and comfort cues throughout the visit",
          "Allows smooth real-time adjustment if extra comfort is needed.",
        ],
      ],
    },
    sections: [
      {
        heading: "Why local numbing is always paired with IV sedation",
        body: "Sedation medication calms your nervous system and anxiety, while local anesthesia blocks pain receptors around the specific teeth being treated. Using both together means you receive numbing once you are already relaxed, keeping the appointment comfortable without needing hospital-level general anesthesia.",
      },
      {
        heading: "Why you do not suddenly \"wake up\" in panic",
        body: "Because monitored IV sedation is moderate conscious sedation rather than deep unconsciousness, you remain gently responsive to calm verbal cues throughout your visit. If you ever feel pressure or need a moment, the clinician sees your cues right away and adjusts both numbing and sedation smoothly.",
      },
      {
        heading: "What if local numbing has worn off quickly for you in the past?",
        body: "Tell Dr. Narodovich during your consultation if you have ever struggled to get fully numb in the past, had a hot toothache, or felt rushed before numbing took full effect. Allowing unhurried time for local anesthesia to settle—paired with calm sedation—makes a dramatic difference.",
      },
      {
        heading: "Starting with a zero-pressure conversation in Roseville",
        body: "You never have to guess how a visit will feel. Call or text our Roseville front desk at (916) 772-6248 to schedule a consultation where Dr. Narodovich explains every comfort step and confirms who will administer and monitor sedation for your appointment.",
      },
    ],
    questions: [
      {
        question: "Will I feel the numbing shot if I choose IV sedation?",
        answer:
          "Local anesthesia is placed after you are already deeply relaxed under IV sedation, and many patients remember very little of the appointment afterward.",
      },
      {
        question: "Can the clinician adjust my sedation if the appointment takes longer?",
        answer:
          "Yes. A core benefit of monitored IV sedation compared with pill-based oral sedation is that the clinician can adjust relaxation smoothly throughout your appointment while monitoring vital signs.",
      },
      {
        question: "What if I am anxious about needles or an IV line?",
        answer:
          "Tell our team openly at your consultation. We can talk through gentle IV placement steps as well as adult oral conscious sedation (California Certificate #1628) so you choose what feels safest.",
      },
    ],
    relatedLinks: [
      { href: "/iv-sedation/", label: "Monitored IV sedation in Roseville" },
      { href: "/oral-sedation/", label: "Adult oral conscious sedation" },
      { href: "/tools/dental-anxiety-quiz/", label: "Private dental anxiety self-assessment" },
      { href: "/guides/iv-sedation-vs-general-anesthesia-dentist/", label: "IV sedation vs. general anesthesia" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/anesthesia-and-sedation",
      label: "American Dental Association: anesthesia and sedation",
    },
    about: [GUIDE_ENTITIES.sedation, GUIDE_ENTITIES.dentalAnxiety],
    isSedationTopic: true,
  },
  {
    slug: "what-to-eat-before-and-after-iv-sedation",
    title: "What to Eat & Drink Before and After IV Dental Sedation",
    seoTitle: "Eating Before & After IV Dental Sedation",
    seoDescription:
      "Practical meal, fasting, and hydration guidelines before and after IV dental sedation so your Roseville appointment stays safe and comfortable.",
    category: "Sedation & Anxiety",
    readingTime: "4 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Follow safe pre-visit fasting instructions and plan gentle, soft post-sedation foods for a smooth dental sedation day in Roseville.",
    quickAnswer:
      "Before IV dental sedation, always follow the exact written fasting window your dentist gives you—typically avoiding solid food and limiting liquids ahead of your visit to protect your airway. Afterward, start with cool water, wait until local numbness wears off before chewing, and choose soft, lukewarm foods for the rest of the day.",
    intro:
      "Simple preparation at home helps your sedation visit run safely and smoothly. Always follow the personalized written instructions given at your Waikiki Dental consultation, especially if you take morning prescriptions or manage diabetes.",
    table: {
      caption: "General food & drink planning around an IV sedation dental visit",
      headers: ["Window", "Recommended Approach", "What to Avoid"],
      rows: [
        [
          "Night before appointment",
          "Balanced dinner and normal hydration; confirm your morning fasting cutoff",
          "Alcohol or unapproved sedatives",
        ],
        [
          "Morning of sedation",
          "Follow your exact written fasting and medication-sip instructions",
          "Heavy meals, dairy, juices with pulp, or caffeine outside written rules",
        ],
        [
          "First 2–4 hours after visit",
          "Small sips of cool water while numbness fades",
          "Hot coffee/soup (burn risk while numb) and chewy foods",
        ],
        [
          "Evening after sedation",
          "Soft foods: yogurt, mashed potatoes, scrambled eggs, oatmeal, smoothies by spoon",
          "Crunchy, spicy, very hot, or sticky foods—and skip straws after extractions",
        ],
      ],
    },
    sections: [
      {
        heading: "Why fasting rules before IV sedation matter",
        body: "Having an empty stomach during monitored IV sedation is a core medical safety safeguard that lowers the risk of nausea or aspiration while reflexes are relaxed. During your Roseville consultation, our team hands you exact written cutoff times tailored to your appointment hour and medical history.",
      },
      {
        heading: "Handling daily prescription medications on appointment morning",
        body: "Never stop heart, blood-pressure, thyroid, or other essential prescriptions on your own. Bring a complete list of every prescription and supplement to your consultation so Dr. Narodovich can specify which medications should be taken with a small sip of water and whether any require physician coordination.",
      },
      {
        heading: "Stocking your kitchen for an easy recovery afternoon",
        body: "Set out soft, gentle foods the evening before your appointment so neither you nor your escort has to cook afterward. Smoothies eaten with a spoon, applesauce, Greek yogurt, soft scrambled eggs, lukewarm blended soups, and mashed avocado are comfortable once local anesthesia wears off.",
      },
      {
        heading: "Why straws, alcohol, and hot drinks wait",
        body: "Hot beverages can burn numb lips or cheeks before you feel the heat, alcohol interacts unpredictably with residual sedation medications, and suction from drinking straws can disturb healing if your visit includes an extraction or surgical site. Wait until numbness resolves and follow your written discharge sheet.",
      },
    ],
    questions: [
      {
        question: "Can I drink coffee the morning of IV dental sedation?",
        answer:
          "Follow the exact written preparation instructions provided at your consultation. Solid foods, creamer, and unapproved liquids are typically paused ahead of monitored IV sedation.",
      },
      {
        question: "What if I have diabetes and need to fast before sedation?",
        answer:
          "Share your diabetes management routine during your consultation so we can schedule an appropriate morning time and coordinate safe blood-sugar and medication guidance.",
      },
      {
        question: "When can I eat solid food again after IV sedation?",
        answer:
          "Wait until local numbing wears off completely so you do not bite your lip or cheek, start with soft lukewarm foods that evening, and follow any tooth-specific chewing guidance from Dr. Narodovich.",
      },
    ],
    relatedLinks: [
      { href: "/guides/iv-sedation-dental-recovery-timeline/", label: "Hour-by-hour IV sedation recovery timeline" },
      { href: "/tools/california-sedation-permit-guide/", label: "Pre-sedation preparation checklist" },
      { href: "/iv-sedation/", label: "Monitored IV sedation in Roseville" },
      { href: "/guides/what-to-expect-iv-sedation-dentist/", label: "What to expect at an IV sedation visit" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/anesthesia-and-sedation",
      label: "American Dental Association: anesthesia and sedation",
    },
    about: [GUIDE_ENTITIES.sedation],
    isSedationTopic: true,
  },
  {
    slug: "dental-sedation-for-strong-gag-reflex",
    title: "Severe Gag Reflex at the Dentist: Practical Ways to Stay Calm",
    seoTitle: "Strong Gag Reflex at the Dentist Help",
    seoDescription:
      "Struggle with a strong gag reflex during dental X-rays, cleanings, or crowns? Learn chairside comfort techniques and Roseville sedation options.",
    category: "Sedation & Anxiety",
    readingTime: "4 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "See how unhurried pacing, digital imaging, and verified oral or IV sedation help Roseville patients with strong gag reflexes complete care comfortably.",
    quickAnswer:
      "A sensitive gag reflex is a normal protective nerve response—not something to feel embarrassed about. Chairside techniques like nasal breathing, upright positioning, compact digital X-ray sensors, and agreed pause signals help many patients, while oral conscious sedation or monitored IV sedation can calm severe gagging during restorative care.",
    intro:
      "Many adults avoid cleanings, X-rays, or crown impressions not out of fear of pain, but because a strong gag reflex makes them feel panicked or embarrassed in the chair. Our Roseville team works with sensitive gaggers regularly and adapts appointments around your comfort.",
    table: {
      caption: "Comfort strategies for a sensitive dental gag reflex",
      headers: ["Level of Gag Reflex", "Chairside & Clinical Adjustments", "When Sedation Is Discussed"],
      rows: [
        [
          "Mild (X-rays or back molars)",
          "Upright chair angle, calm nasal breathing, low-profile digital sensors, short breaks",
          "Often managed comfortably with unhurried pacing alone",
        ],
        [
          "Moderate (cleanings or fillings)",
          "Hand-raise stop signal, gentle suction placement, phased shorter appointments",
          "Adult oral conscious sedation (#1628) can reduce tension for eligible patients",
        ],
        [
          "Severe (avoiding care for years)",
          "Consultation-first visit without triggering impressions on day one",
          "Monitored IV sedation (#44) helps calm both anxiety and gag triggers during restorative visits",
        ],
      ],
    },
    sections: [
      {
        heading: "Why gag reflexes often flare worse when you feel anxious",
        body: "Your gag reflex has both physical triggers (touch near the back of the tongue or palate) and nervous-system triggers. When you brace for discomfort or feel rushed, tension amplifies the reflex. Slowing down, explaining every step ahead of time, and letting you control breaks immediately lowers that tension.",
      },
      {
        heading: "Chairside adjustments that help right away",
        body: "Simple adjustments—keeping the chair slightly more upright, focusing on steady nose breathing, using compact digital X-ray sensors only when clinically helpful, and working in short intervals—help many Roseville patients get through routine exams and cleanings far more easily than they expected.",
      },
      {
        heading: "When oral or monitored IV sedation makes restorative care possible",
        body: "If a severe gag reflex makes crowns, fillings, or dental implants feel impossible even with gentle chairside pacing, Dr. Narodovich can evaluate adult oral conscious sedation (California Certificate #1628) or monitored IV sedation (Moderate Sedation Permit #44) after reviewing your medical history.",
      },
      {
        heading: "Tell our Roseville team before you arrive",
        body: "You never have to apologize for gagging. Mention it when you call (916) 772-6248 so our team prepares extra time and starts with an easy conversation before putting anything near your teeth.",
      },
    ],
    questions: [
      {
        question: "Does IV sedation help stop a strong gag reflex during dental work?",
        answer:
          "Because monitored IV sedation calms nervous-system tension and relaxes reflex sensitivity while keeping you breathing independently, many patients with severe gag reflexes find restorative appointments far easier once medical eligibility is confirmed.",
      },
      {
        question: "Can I tell the team about my gag reflex before my first appointment?",
        answer:
          "Yes. Let us know when you call or text (916) 772-6248 or during your consultation so we adjust chair position, pacing, and imaging from the very first minute.",
      },
      {
        question: "Do I have to take messy impressions on day one?",
        answer:
          "No. Your first visit focuses on listening, a gentle exam, and targeted imaging only when clinically helpful so you never feel ambushed.",
      },
    ],
    relatedLinks: [
      { href: "/guides/returning-to-the-dentist-after-years-away/", label: "Returning to the dentist after years away" },
      { href: "/iv-sedation/", label: "Monitored IV sedation in Roseville" },
      { href: "/oral-sedation/", label: "Adult oral conscious sedation" },
      { href: "/tools/dental-anxiety-quiz/", label: "Dental anxiety & comfort self-check" },
      { href: "/cleanings-exams/", label: "Unhurried exams and cleanings" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/dental-care-concerns/questions-about-going-to-the-dentist",
      label: "American Dental Association: questions about going to the dentist",
    },
    about: [GUIDE_ENTITIES.dentalAnxiety, GUIDE_ENTITIES.sedation],
    isSedationTopic: true,
  },
  {
    slug: "dental-implant-timeline-month-by-month",
    title: "Dental Implant Timeline: What Happens From Consultation to Crown",
    seoTitle: "Dental Implant Timeline Step by Step",
    seoDescription:
      "See the full dental implant timeline from Roseville consultation and healing to your final lab-made crown, plus what affects total treatment length.",
    category: "Implants & Sedation",
    readingTime: "5 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Walk through every phase of single or multiple dental implant treatment so you understand healing windows, temporary tooth options, and final crown placement.",
    quickAnswer:
      "A dental implant unfolds in three main stages: consultation and imaging, titanium post placement with a bone-integration healing period (often several months), and placement of the connector abutment and custom lab-made crown. Total time depends on whether an extraction or bone graft is needed first.",
    intro:
      "Unlike a simple filling, a dental implant replaces both the missing root and the visible tooth. Understanding each phase—and why biological healing time protects your long-term result—helps you plan confidently around work, travel, and family events.",
    table: {
      caption: "Typical dental implant sequence from evaluation to final crown",
      headers: ["Stage", "What Happens Clinically", "Key Variables Confirmed at Exam"],
      rows: [
        [
          "Phase 1: Consultation & imaging",
          "Exam, bite check, digital X-rays, and honest comparison with bridges",
          "Written estimate plus clear confirmation of provider roles for placement and restoration.",
        ],
        [
          "Phase 2: Prep (if needed)",
          "Removal of a non-restorable tooth or bone grafting for support",
          "Adds healing time when jawbone volume needs strengthening first.",
        ],
        [
          "Phase 3: Post placement & healing",
          "Titanium implant post placed; bone stabilizes around the post",
          "Healing window varies by jaw location and bone density; temporary tooth options discussed.",
        ],
        [
          "Phase 4: Abutment & custom crown",
          "Records sent to dental lab; final crown fitted and secured",
          "Custom-shaded to match neighboring teeth and balanced to your bite.",
        ],
      ],
    },
    sections: [
      {
        heading: "Why bone healing cannot be rushed",
        body: "After the titanium implant post is placed, the surrounding jawbone gradually bonds closely around it—a biological process called osseointegration. Giving that foundation proper healing time before loading full chewing forces onto the final crown is what supports long-term stability.",
      },
      {
        heading: "What if a visible front tooth is missing during healing?",
        body: "Patients naturally worry about going about daily life with an obvious gap. During your Roseville consultation, Dr. Narodovich walks through realistic temporary tooth options so you know how your smile will look at every stage before treatment begins.",
      },
      {
        heading: "Who handles each stage of your implant plan",
        body: "Your initial evaluation, bite planning, and custom implant crown restoration center around Waikiki Dental in Roseville. Depending on your clinical anatomy, surgical placement or grafting may involve a specialist referral—we clarify every clinician, office location, and written fee upfront.",
      },
      {
        heading: "Protecting your completed implant for decades",
        body: "Once your custom lab-made crown is secured, daily brushing, interdental cleaning around the implant, and regular exams and cleanings at our Roseville office protect the surrounding gums and bone over the long term.",
      },
    ],
    questions: [
      {
        question: "Why do some dental implants take longer than others?",
        answer:
          "Treatment length depends on whether an existing damaged tooth must be removed first, whether bone grafting is needed, and how quickly bone stabilizes around the implant post in your upper or lower jaw.",
      },
      {
        question: "Can I use IV sedation for implant appointments if I am anxious?",
        answer:
          "Yes, when medically eligible. Discuss monitored IV sedation at your consultation so Dr. Narodovich can confirm eligibility and coordinate comfort across the visits handled at our Roseville office.",
      },
      {
        question: "Will I see a written estimate for every stage before starting?",
        answer:
          "Yes. Our written estimate itemizes imaging, post, abutment, custom crown, and any grafting, temporary tooth, or sedation involved in your plan.",
      },
    ],
    relatedLinks: [
      { href: "/roseville-dental-implants/", label: "Dental implants in Roseville" },
      { href: "/guides/dental-implants-with-iv-sedation/", label: "Dental implants with IV sedation" },
      { href: "/guides/dental-implant-vs-bridge-vs-denture/", label: "Implant vs. bridge vs. partial denture" },
      { href: "/guides/dental-implant-and-sedation-cost-guide-roseville/", label: "How implant estimates work" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/implants",
      label: "American Dental Association: dental implants",
    },
    about: [GUIDE_ENTITIES.dentalImplant, GUIDE_ENTITIES.dentalCrown],
  },
  {
    slug: "dental-implant-vs-bridge-vs-denture",
    title: "Dental Implant vs. Bridge vs. Partial Denture: Comparing Options",
    seoTitle: "Implant vs Bridge vs Partial Denture",
    seoDescription:
      "Compare single dental implants, fixed dental bridges, and removable partial dentures by neighboring teeth, bone support, cleaning, and longevity.",
    category: "Restorative Care",
    readingTime: "5 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "An honest side-by-side comparison of the three primary ways to replace a missing tooth so you can ask focused questions at your Roseville exam.",
    quickAnswer:
      "A dental implant replaces a missing tooth independently without reshaping neighboring teeth and helps support jawbone stability. A fixed bridge finishes faster but relies on crowning adjacent teeth, while a removable partial denture is non-surgical and removable for cleaning. The smartest choice depends on bone health, adjacent teeth, and budget.",
    intro:
      "There is rarely just one way to replace a missing tooth. At Waikiki Dental in Roseville, Dr. Narodovich compares dental implants, bridges, and removable alternatives candidly around your bone health, neighboring teeth, and goals before you choose.",
    table: {
      caption: "Comparing missing-tooth replacement options",
      headers: ["Comparison Point", "Dental Implant", "Fixed Dental Bridge", "Removable Partial Denture"],
      rows: [
        [
          "Impact on adjacent teeth",
          "Stands independently; healthy neighbors stay untouched",
          "Requires shaping neighboring teeth to anchor bridge crowns",
          "Rests on gums and clasps around nearby teeth",
        ],
        [
          "Jawbone support",
          "Titanium post helps stimulate surrounding jawbone",
          "Replaces visible tooth above the gumline only",
          "Replaces visible teeth above the gumline only",
        ],
        [
          "Daily routine",
          "Brush and floss like a natural tooth plus routine exams",
          "Fixed in place; floss underneath bridge with a threader",
          "Removed daily for cleaning and overnight rest",
        ],
        [
          "Timeline",
          "Multi-stage with healing window",
          "Typically completed over two visits with lab fabrication",
          "Non-surgical; multi-visit impressions and try-in",
        ],
      ],
    },
    sections: [
      {
        heading: "When a dental implant is often the strongest match",
        body: "When the teeth next to a missing space are healthy and without large crowns, a single dental implant avoids altering those neighboring teeth while giving you independent chewing strength and bone support. Adequate jawbone and healthy gums are evaluated first with digital imaging.",
      },
      {
        heading: "When a fixed dental bridge still makes good clinical sense",
        body: "If the neighboring teeth on both sides of a gap already need crowns due to large fillings or cracks, or if medical factors make implant surgery less desirable, a traditional lab-made bridge can restore chewing function efficiently without a surgical healing stage.",
      },
      {
        heading: "When a removable partial denture fits best",
        body: "When multiple teeth are missing across an arch or you want a non-surgical, budget-conscious starting option—including as a transitional step while planning future implants—a removable partial denture can restore appearance and basic chewing.",
      },
      {
        heading: "Comparing written estimates side by side in Roseville",
        body: "During your exam at our Pleasant Grove Boulevard office, we lay out written estimates for every viable option, check what your dental plan covers, and explain CareCredit financing so you can weigh upfront cost against long-term care honestly.",
      },
    ],
    questions: [
      {
        question: "Can a dental implant replace more than one missing tooth?",
        answer:
          "Yes. Implants can support a single crown, multiple individual teeth, or an implant-supported bridge depending on bone support and your bite.",
      },
      {
        question: "Do I have to decide between an implant and a bridge before my exam?",
        answer:
          "No. Your exam and digital X-rays show the health of surrounding bone and adjacent teeth so Dr. Narodovich can give you clear pros, cons, and written estimates for each option.",
      },
      {
        question: "What happens if I leave a missing back tooth unreplaced?",
        answer:
          "Over time, neighboring teeth can drift or tilt into the open space, opposing teeth can over-erupt, and bone in the empty site gradually resorbs—making bite balance harder later.",
      },
    ],
    relatedLinks: [
      { href: "/roseville-dental-implants/", label: "Dental implants in Roseville" },
      { href: "/tools/treatment-comparison/", label: "Interactive treatment comparison matrix" },
      { href: "/guides/dental-implant-timeline-month-by-month/", label: "Dental implant timeline" },
      { href: "/dental-crowns/", label: "Two-visit lab-made dental crowns" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/implants",
      label: "American Dental Association: dental implants and tooth replacement",
    },
    about: [GUIDE_ENTITIES.dentalImplant, GUIDE_ENTITIES.dentalRestoration],
  },
  {
    slug: "temporary-crown-fell-off-what-to-do",
    title: "Temporary Crown Fell Off? Exact Steps to Protect Your Tooth",
    seoTitle: "Temporary Crown Fell Off: What to Do",
    seoDescription:
      "Did your temporary crown come off? See how to protect the tooth, whether you can put it back on, what never to use as glue, and when to call a dentist.",
    category: "Restorative Care",
    readingTime: "3 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-22",
    reviewedOn: "2026-12-09",
    summary:
      "Stay calm if a temporary crown loosens between crown visits: learn how to protect the prepared tooth, what never to use, and when to call Roseville.",
    quickAnswer:
      "If a temporary crown comes off, save it in a clean container, avoid chewing on that side, brush gently around the exposed tooth, and call your dentist promptly—at Waikiki Dental in Roseville, call (916) 772-6248 Monday through Friday. Never use superglue or household adhesive on a dental crown.",
    intro:
      "Temporary crowns are intentionally cemented with lighter cement so Dr. Narodovich can remove them cleanly when your lab-made crown arrives. If one loosens while flossing or chewing, quick, calm care protects the tooth until we re-cement it.",
    table: {
      caption: "Do and do-not checklist if a temporary crown comes loose",
      headers: ["Do This Right Away", "Avoid Doing This"],
      rows: [
        [
          "Rinse the crown gently and keep it safe in a small clean case",
          "Never use superglue, nail glue, or household adhesives",
        ],
        [
          "Chew on the opposite side and skip sticky or crunchy foods",
          "Do not leave the crown out for weeks (neighboring teeth can shift)",
        ],
        [
          "Keep the area clean with gentle brushing and warm saltwater rinses",
          "Do not force a damaged or bent crown back onto the tooth",
        ],
        [
          "Call (916) 772-6248 Monday–Friday for prompt re-cementation",
          "Do not sleep with a loose crown that could slip off in your mouth",
        ],
      ],
    },
    sections: [
      {
        heading: "Why a temporary crown needs prompt re-placement",
        body: "Your temporary crown shields the prepared tooth from temperature sensitivity and holds the exact spacing against neighboring and opposing teeth while our dental lab crafts your permanent crown. Leaving it off for too long lets adjacent teeth drift slightly, which can affect the final fit.",
      },
      {
        heading: "What if the tooth feels sensitive to air or cold water?",
        body: "Mild sensitivity to cold air or drinks is common when a temporary crown slips off because the inner tooth layer is exposed. Stick to lukewarm drinks, avoid very sweet or cold foods on that side, and ask your dentist whether an over-the-counter temporary dental cement from a pharmacy is safe as a short-term bridge until your visit.",
      },
      {
        heading: "Never use household glue or force a loose cap",
        body: "Household adhesives are toxic to oral tissue and can permanently ruin both the tooth surface and the crown. Also avoid sleeping with a wobbly temporary crown in place, since a loose cap can become a choking or swallowing hazard.",
      },
      {
        heading: "How our Roseville office helps",
        body: "Call Waikiki Dental at (916) 772-6248 Monday through Friday and let our front desk know your temporary or permanent crown came off. Bring the crown with you so Dr. Narodovich can inspect the tooth and re-seat it safely.",
      },
    ],
    questions: [
      {
        question: "Can I put my temporary crown back on myself?",
        answer:
          "Call your dentist first. They may say it is fine to use temporary dental cement from a pharmacy until your visit. Do not use superglue or any household adhesive, and do not force a crown that does not slide on easily.",
      },
      {
        question: "What if my temporary crown falls off on a weekend?",
        answer:
          "Keep the crown in a clean container, chew on the other side, and brush the tooth gently. Waikiki Dental is closed on weekends, so call (916) 772-6248 when we reopen. Go to an emergency room if swelling is spreading or you have trouble breathing or swallowing.",
      },
      {
        question: "Is a fallen temporary crown an emergency room issue?",
        answer:
          "Usually no, unless there is severe facial swelling, fever, or trouble swallowing. Keep the crown safe, protect the tooth by chewing on the opposite side, and call our Roseville office promptly during weekday hours.",
      },
      {
        question: "Can I use toothpaste to hold a temporary crown on overnight?",
        answer:
          "Do not sleep with an unsecure crown that could come loose while lying down. Keep it in a safe container overnight and call (916) 772-6248 the next business morning.",
      },
      {
        question: "Why did my temporary crown come off while flossing?",
        answer:
          "Pulling floss straight upward can catch the edge of a temporary crown. Around temporary crowns, slide floss gently out through the side instead of snapping it upward.",
      },
    ],
    relatedLinks: [
      { href: "/dental-crowns/", label: "Two-visit lab-made dental crowns" },
      { href: "/dental-emergencies/", label: "Emergency dentist in Roseville" },
      { href: "/tools/dental-emergency-checker/", label: "Dental emergency triage checker" },
      { href: "/guides/dental-crown-fell-off-what-to-do/", label: "If it was a permanent crown" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/crowns",
      label: "American Dental Association: dental crowns",
    },
    about: [GUIDE_ENTITIES.dentalCrown, GUIDE_ENTITIES.dentalEmergency],
    isUrgentTopic: true,
  },
  {
    slug: "tooth-pain-after-dental-crown",
    title: "Tooth Sensitivity or Pain After a Dental Crown: Normal vs. Call",
    seoTitle: "Tooth Pain After a Dental Crown Guide",
    seoDescription:
      "Experiencing mild sensitivity or bite tenderness after a dental crown? Learn what settles normally, when a quick bite adjustment helps, and when to call.",
    category: "Restorative Care",
    readingTime: "4 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-22",
    reviewedOn: "2026-12-09",
    summary:
      "Distinguish normal short-term sensitivity after a crown appointment from a slightly high bite or deeper nerve irritation that needs an exam.",
    quickAnswer:
      "Brief sensitivity to cold or tender gums around a newly placed crown often settles over several days to a couple of weeks. Sharp pain when biting down frequently signals a tiny high spot in your bite that your dentist can adjust smoothly in minutes, while lingering throbbing or swelling calls for prompt evaluation.",
    intro:
      "Getting a dental crown protects a weakened tooth, but the tooth and surrounding gumline still need a short window to calm down afterward. Knowing which sensations are normal—and which warrant a quick check—gives you peace of mind.",
    table: {
      caption: "Common post-crown sensations and what they usually indicate",
      headers: ["Symptom Pattern", "Common Cause", "Smart Next Step"],
      rows: [
        [
          "Brief zing to cold water that fades in seconds",
          "Normal settling after tooth preparation and cementation",
          "Use desensitizing toothpaste and lukewarm drinks; monitor for steady improvement.",
        ],
        [
          "Sharp twinge only when biting down on that tooth",
          "Slightly high bite contact on the new crown",
          "Call (916) 772-6248 for a quick, gentle bite adjustment.",
        ],
        [
          "Tender gums around the crown edge for 2–3 days",
          "Minor gum irritation from fitting and cleaning cement",
          "Gentle warm saltwater rinses and soft brushing.",
        ],
        [
          "Spontaneous throbbing, waking at night, or gum swelling",
          "Irritated tooth nerve or deeper underlying crack/infection",
          "Call (916) 772-6248 promptly for an exam and digital X-ray.",
        ],
      ],
    },
    sections: [
      {
        heading: "Normal post-crown settling during the first week",
        body: "When a cracked or deeply decayed tooth is shaped for a crown, the nerve inside can feel temporarily reactive to cold drinks and gums around the margin may feel mildly tender for a few days. Gradual improvement day by day is the reassuring sign that the tooth is settling normally.",
      },
      {
        heading: "Why a tiny high spot in your bite causes big soreness",
        body: "Because your mouth is numb during fitting, it is easy for a crown to sit a fraction of a millimeter tall when normal chewing returns. Hitting that tooth first every time you bite bruises the ligament underneath. Fortunately, smoothing that tiny contact takes only minutes once you let us check it.",
      },
      {
        heading: "Signs of deeper nerve inflammation that should not wait",
        body: "If pain lingers for minutes after hot or cold drinks, throbs without being touched, wakes you at night, or comes with gum or cheek swelling, the nerve inside the tooth may be inflamed. Prompt evaluation lets Dr. Narodovich take a targeted digital X-ray and explain clear next steps.",
      },
      {
        heading: "Caring for your crown comfortably at home",
        body: "Brush twice daily with a soft brush and gentle fluoride toothpaste, floss daily around the crown margin, and avoid chewing ice or hard kernels. Call our Roseville office at (916) 772-6248 anytime your bite feels uneven.",
      },
    ],
    questions: [
      {
        question: "Why does my crowned tooth hurt when I bite down?",
        answer:
          "A common reason is that the crown sits slightly high, so that tooth hits first. A dentist can check and adjust it. Pain when biting can also come from a crack or an irritated nerve, so call if it does not improve.",
      },
      {
        question: "Can a tooth hurt years after getting a crown?",
        answer:
          "Yes. The tooth under a crown can still get decay, a crack, gum problems, or an infection. New pain in an older crowned tooth needs an exam and usually an X-ray to find the cause.",
      },
      {
        question: "How long does normal cold sensitivity last after a crown?",
        answer:
          "Mild sensitivity to cold often eases over several days to two weeks. If it worsens instead of fading, call your dentist for a quick check.",
      },
      {
        question: "Does a high-bite adjustment hurt or require numbing?",
        answer:
          "Bite adjustments polish only the outer surface of the crown and are typically quick and comfortable without numbing.",
      },
      {
        question: "When should I call Waikiki Dental about crown pain?",
        answer:
          "Call (916) 772-6248 Monday through Friday if biting feels uneven, if pain lingers after hot/cold drinks, or if you notice throbbing or swelling.",
      },
    ],
    relatedLinks: [
      { href: "/dental-crowns/", label: "Two-visit lab-made dental crowns" },
      { href: "/guides/cracked-tooth-filling-vs-crown/", label: "Cracked tooth: filling vs. crown" },
      { href: "/dental-emergencies/", label: "Emergency dentist in Roseville" },
      { href: "/digital-x-ray/", label: "Low-dose digital X-rays" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/crowns",
      label: "American Dental Association: dental crowns",
    },
    about: [GUIDE_ENTITIES.dentalCrown, GUIDE_ENTITIES.dentalRestoration],
    isUrgentTopic: true,
  },
  {
    slug: "cracked-tooth-filling-vs-crown",
    title: "Cracked or Chipped Tooth: When a Filling vs. a Crown Fits",
    seoTitle: "Cracked Tooth: Filling vs Crown Guide",
    seoDescription:
      "Not sure whether a chipped or cracked tooth needs a composite filling or a two-visit lab-made crown? Learn how dentists evaluate strength and cracks.",
    category: "Restorative Care",
    readingTime: "4 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Learn how Dr. Narodovich evaluates enamel chips, fractured cusps, and hairline cracks to choose conservatively between a composite filling and a lab-made crown.",
    quickAnswer:
      "Small enamel chips or localized cavities with strong surrounding walls are typically repaired conservatively with a tooth-colored composite filling. Deeper cracks, broken chewing cusps, or teeth weakened by large old fillings generally need a two-visit lab-made crown to wrap and stabilize the tooth against splitting.",
    intro:
      "A sudden twinge when biting something crisp—or feeling a sharp corner with your tongue—raises an immediate question: can this be fixed with a simple filling, or does it need a full crown? The answer comes down to how much healthy structure remains.",
    table: {
      caption: "How cracked or chipped teeth are typically evaluated",
      headers: ["Finding on Exam", "Typical Conservative Option", "Clinical Reason"],
      rows: [
        [
          "Minor surface chip or small cavity",
          "Tooth-colored composite filling",
          "Preserves maximum natural enamel when surrounding walls are strong.",
        ],
        [
          "Broken molar cusp or large failing old filling",
          "Two-visit lab-made dental crown",
          "Wraps the entire tooth to absorb chewing forces and prevent deeper fracture.",
        ],
        [
          "Front-tooth worn edge or cosmetic chip",
          "Composite filling or porcelain veneer",
          "Evaluated around bite clearance and natural enamel aesthetics.",
        ],
        [
          "Deep vertical split extending below the gum",
          "Evaluation for root health or tooth replacement",
          "Digital imaging confirms whether the tooth can be saved or needs an implant plan.",
        ],
      ],
    },
    sections: [
      {
        heading: "Why a filling cannot always rescue a cracked molar",
        body: "Composite fillings bond into a prepared space, which works wonderfully for small-to-moderate cavities. However, when a crack runs across a molar or an older filling already occupies most of the tooth, placing another filling inside weakened walls acts like a wedge under chewing pressure. A crown covers and holds the tooth together from the outside.",
      },
      {
        heading: "How digital X-rays and bite tests guide conservative care",
        body: "At Waikiki Dental in Roseville, Dr. Narodovich inspects cracks under magnification, checks bite contact gently, and takes low-dose digital X-rays only when clinically helpful so he recommends the most conservative option that will actually hold up.",
      },
      {
        heading: "Why waiting on a hairline crack risks bigger treatment",
        body: "Hairline cracks often hurt intermittently—especially when releasing a bite—so it is tempting to chew on the other side and wait. Catching a fracture while it is still above the nerve often means a straightforward lab-made crown instead of losing the tooth later.",
      },
      {
        heading: "Clear written estimates and comfort choices",
        body: "Before touching the tooth, we explain every finding visually and give you a written estimate. If dental work makes you tense, ask about adult oral conscious sedation or monitored IV sedation.",
      },
    ],
    questions: [
      {
        question: "Why does a cracked tooth hurt when I release my bite?",
        answer:
          "Biting pressure flexes the cracked segments slightly apart; when you let go, they snap back together and irritate fluid inside microscopic tooth tubules, creating a sharp release zing.",
      },
      {
        question: "What conservative options repair a chipped front tooth?",
        answer:
          "Dr. Narodovich evaluates tooth-colored composite fillings, custom porcelain veneers, or two-visit lab-made crowns based on remaining tooth strength and bite forces.",
      },
      {
        question: "What should I do tonight if I just chipped a tooth?",
        answer:
          "Rinse gently with warm water, avoid chewing on that side, save any large broken fragment, and call our Roseville office at (916) 772-6248 Monday through Friday.",
      },
    ],
    relatedLinks: [
      { href: "/dental-crowns/", label: "Two-visit lab-made crowns in Roseville" },
      { href: "/composite-fillings/", label: "Tooth-colored composite fillings" },
      { href: "/tools/treatment-comparison/", label: "Compare fillings, crowns, and veneers" },
      { href: "/dental-emergencies/", label: "Emergency dentist in Roseville" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/cracked-teeth",
      label: "American Dental Association: cracked teeth",
    },
    about: [GUIDE_ENTITIES.dentalCrown, GUIDE_ENTITIES.dentalRestoration],
  },
  {
    slug: "throbbing-toothache-at-night-what-to-do",
    title: "Throbbing Toothache at Night: Safe Temporary Relief & Next Steps",
    seoTitle: "Throbbing Toothache at Night: What to Do",
    seoDescription:
      "Woken up by a throbbing toothache? Follow safe ADA-grounded temporary relief steps overnight, spot ER warning signs, and call our Roseville dentist.",
    category: "Urgent Care",
    readingTime: "4 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Understand why toothaches feel worse lying flat, what helps safely until morning, and which warning signs need immediate emergency care.",
    quickAnswer:
      "Toothaches often throb harder at night because lying flat increases blood pressure around inflamed tooth nerves. Prop your head up with an extra pillow, rinse gently with warm saltwater, floss out trapped food, and use a cold compress outside your cheek. Never place aspirin on the gum—and call (916) 772-6248 weekday mornings, or go to an ER immediately for breathing/swallowing trouble or spreading feverish swelling.",
    intro:
      "Few things feel lonelier than a severe toothache flaring up at midnight. While only a dental exam can resolve the underlying cause, calm first-aid steps protect your tooth and help you make it safely to an appointment.",
    table: {
      caption: "Overnight toothache safety guide",
      headers: ["Situation", "Safe Overnight Step", "When to Escalate"],
      rows: [
        [
          "Localized throbbing toothache",
          "Elevate head on extra pillow, warm saltwater rinse, gentle flossing, cold compress outside cheek",
          "Call Waikiki Dental at (916) 772-6248 at weekday opening.",
        ],
        [
          "Pain worsened by hot/cold or sweets",
          "Stick to room-temperature water and avoid chewing on that side",
          "Schedule a prompt exam and digital X-ray to check decay or cracks.",
        ],
        [
          "Spreading cheek/jaw swelling, fever, or trouble swallowing",
          "Do not wait until morning",
          "Call 911 or visit the nearest hospital Emergency Room immediately.",
        ],
      ],
    },
    sections: [
      {
        heading: "Why dental pain intensifies as soon as you lie down",
        body: "When you lie flat to sleep, increased blood flow reaches your head and adds subtle pressure inside an already inflamed tooth chamber—turning a dull daytime ache into rhythmic throbbing. Propping your upper body up with an extra pillow often eases that pulsing sensation noticeably.",
      },
      {
        heading: "Safe, simple overnight first aid",
        body: "Start by swishing gently with warm saltwater and flossing softly around the sore tooth in case wedged food is irritating the gum. Apply a cold pack wrapped in cloth against the outside of your cheek for 15-minute intervals. If you take an over-the-counter pain reliever, swallow it strictly per label directions and your physician's advice—never crush or press aspirin directly onto the tooth or gum, which causes painful chemical burns.",
      },
      {
        heading: "Common causes Dr. Narodovich checks with digital X-rays",
        body: "Sudden throbbing pain most commonly stems from deep decay reaching the inner nerve, a hidden hairline crack, an infection near the root tip, or a failing old restoration. Low-dose digital X-rays let us pinpoint the exact cause quickly so we fix the real problem instead of guessing.",
      },
      {
        heading: "Calling our Roseville office Monday through Friday",
        body: "Call Waikiki Dental at (916) 772-6248 during weekday hours (opening at 8:00 AM Wednesday and Friday; 9:00 AM Monday, Tuesday, and Thursday) so our Roseville team can guide your next step and make every effort to see you promptly.",
      },
    ],
    questions: [
      {
        question: "Should I put clove oil or aspirin directly on an aching gum?",
        answer:
          "Never place aspirin against your gum or tooth—it burns delicate oral tissue. Stick to warm saltwater rinses and a cold compress outside the cheek until a dentist examines the tooth.",
      },
      {
        question: "What if the toothache suddenly stops hurting in the morning?",
        answer:
          "Still get it checked promptly. Sometimes severe dental pain fades temporarily because the nerve inside the tooth has been damaged, while underlying decay or infection continues silently.",
      },
      {
        question: "When should a toothache go to the Emergency Room instead of a dentist?",
        answer:
          "Go to an ER or call 911 immediately if you have difficulty breathing or swallowing, rapidly spreading facial or neck swelling, high fever, or uncontrolled bleeding.",
      },
    ],
    relatedLinks: [
      { href: "/dental-emergencies/", label: "Emergency dentist in Roseville" },
      { href: "/tools/dental-emergency-checker/", label: "Interactive dental emergency checker" },
      { href: "/guides/swollen-gum-or-cheek-dental-warning-signs/", label: "Swollen cheek or gum warning signs" },
      { href: "/digital-x-ray/", label: "Low-dose digital dental X-rays" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/dental-care-concerns/dental-emergencies",
      label: "American Dental Association: dental emergencies",
    },
    about: [GUIDE_ENTITIES.dentalEmergency, GUIDE_ENTITIES.dentistry],
    isUrgentTopic: true,
  },
  {
    slug: "swollen-gum-or-cheek-dental-warning-signs",
    title: "Swollen Gum or Cheek: Urgent Dental vs. ER Warning Signs",
    seoTitle: "Swollen Gum or Cheek: Dental Warning Signs",
    seoDescription:
      "Notice a pimple on your gums or a swollen cheek? Learn urgent red flags that belong in an ER versus prompt weekday evaluation at our Roseville office.",
    category: "Urgent Care",
    readingTime: "4 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Recognize localized gum swelling versus dangerous spreading facial infection so you get the right level of care fast.",
    quickAnswer:
      "Swelling around a tooth or cheek often points to a dental infection that will not heal on its own. Go to an ER or call 911 immediately for trouble breathing or swallowing, eye-area swelling, fever, or rapidly spreading neck/jaw swelling. For localized gum swelling without systemic red flags, call our Roseville office promptly at (916) 772-6248.",
    intro:
      "Gum tenderness, a small raised bump near a tooth root, or puffiness along one side of the face is your body's clear warning sign of localized inflammation or infection. Knowing how to triage swelling safely protects both your tooth and your overall health.",
    table: {
      caption: "Triaging gum or facial swelling safely",
      headers: ["Symptom", "Recommended Action", "Why Timing Matters"],
      rows: [
        [
          "Trouble breathing/swallowing, neck swelling, fever, or eye swelling",
          "Call 911 or go to the nearest Emergency Room immediately",
          "Spreading head and neck infections require urgent medical airway and IV care.",
        ],
        [
          "Localized gum bump, tender chewing, or mild cheek puffiness",
          "Call (916) 772-6248 Monday–Friday for prompt dental evaluation",
          "Treating the source tooth stops infection from spreading deeper.",
        ],
        [
          "Do not pop or squeeze a gum bump at home",
          "Rinse gently with warm saltwater and use an external cold compress",
          "Squeezing can push bacteria deeper into surrounding tissue.",
        ],
      ],
    },
    sections: [
      {
        heading: "Why dental infections do not disappear permanently on their own",
        body: "Even if a small gum bump drains briefly and pressure eases, the source inside the tooth or gum pocket remains until a dentist treats it. Leaving infection unaddressed risks bone loss around the tooth and sudden painful flare-ups.",
      },
      {
        heading: "Medical red flags that require an Emergency Room right away",
        body: "Never wait for a dental appointment if swelling spreads toward your eye, underneath your tongue, or down into your neck, or if you develop a fever, chills, or difficulty opening your mouth, swallowing, or breathing. Seek hospital emergency care immediately.",
      },
      {
        heading: "Safe temporary comfort while waiting for your weekday dental visit",
        body: "Keep the area clean with gentle warm saltwater rinses, avoid hot compresses on the outside of your cheek (which can worsen swelling), apply a cool compress externally, and never attempt to lance a gum blister yourself.",
      },
      {
        heading: "Calm, zero-judgment urgent exams in Roseville",
        body: "If dental fear kept you putting off a sore tooth until swelling appeared, you will never get a lecture at Waikiki Dental. Call (916) 772-6248 Monday through Friday for prompt evaluation and clear options—including verified sedation choices when needed.",
      },
    ],
    questions: [
      {
        question: "Should I put a warm heating pad on a swollen cheek?",
        answer:
          "No. Use a cold compress on the outside of the cheek instead—external heat can increase swelling around an active infection.",
      },
      {
        question: "Will antibiotics alone cure an infected tooth?",
        answer:
          "Antibiotics may help control spreading bacteria when prescribed, but definitive dental treatment is still needed to remove the underlying source inside the tooth or gum.",
      },
      {
        question: "Can Waikiki Dental evaluate a swollen gum for non-existing patients?",
        answer:
          "Yes. We welcome new Roseville patients—call (916) 772-6248 Monday through Friday so our team can advise you on immediate next steps.",
      },
    ],
    relatedLinks: [
      { href: "/dental-emergencies/", label: "Emergency dentist in Roseville" },
      { href: "/tools/dental-emergency-checker/", label: "Dental emergency triage checker" },
      { href: "/guides/throbbing-toothache-at-night-what-to-do/", label: "Throbbing toothache at night guide" },
      { href: "/iv-sedation/", label: "Monitored IV sedation for anxious patients" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/dental-care-concerns/dental-emergencies",
      label: "American Dental Association: dental emergencies",
    },
    about: [GUIDE_ENTITIES.dentalEmergency, GUIDE_ENTITIES.dentistry],
    isUrgentTopic: true,
  },
  {
    slug: "knocked-out-tooth-first-aid-steps",
    title: "Knocked-Out Tooth First Aid: Minute-by-Minute Steps",
    seoTitle: "Knocked-Out Tooth First Aid Steps",
    seoDescription:
      "Knocked out an adult tooth? Follow ADA first-aid steps—handle only the crown, keep the root moist in milk, and seek dental care within 60 minutes.",
    category: "Urgent Care",
    readingTime: "3 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Fast, calm first aid during the first 30 to 60 minutes gives a knocked-out permanent adult tooth the strongest chance of being saved.",
    quickAnswer:
      "Pick up a knocked-out permanent tooth strictly by the white crown—never touch or scrub the root. Gently rinse off dirt with milk or water without soap, try placing it back in the socket while biting softly on gauze, or store it in cold milk, and see a dentist immediately (ideally within 60 minutes).",
    intro:
      "A sports collision or accidental fall that knocks out an adult tooth is one of the most time-sensitive dental emergencies. Keeping the delicate root cells alive and moist during the first hour makes all the difference.",
    table: {
      caption: "First-aid storage options for a knocked-out permanent adult tooth",
      headers: ["Storage Method", "Safety & Effectiveness", "Notes"],
      rows: [
        [
          "Gently reinserted in socket",
          "Best option if patient is alert and tooth fits easily",
          "Hold by crown only; bite softly on clean gauze to hold position.",
        ],
        [
          "ADA-approved tooth preservation kit or cold milk",
          "Strong alternative if reinsertion is not possible",
          "Keeps living root-surface cells hydrated during transport.",
        ],
        [
          "Plain tap water, dry tissue, or rubbing/scrubbing root",
          "Avoid — damages delicate root cells",
          "Never scrub off attached tissue fragments or let the tooth dry out.",
        ],
      ],
    },
    sections: [
      {
        heading: "Minute 1: Pick up the tooth by the crown only",
        body: "Find the tooth immediately and handle it only by the smooth white chewing crown—never grab the pointed root end. Microscopic ligament cells along the root are essential if the tooth is to reattach, and touching or scrubbing them damages their survival.",
      },
      {
        heading: "Minutes 2–5: Keep it clean and moist (never dry)",
        body: "If the tooth landed in dirt, rinse it very briefly and gently with milk or clean water without soap, chemicals, or scrubbing. For an alert adult or teen with a permanent tooth, gently guiding it back into the socket is ideal; if that feels uncomfortable or uncertain, submerge the tooth right away in cold milk. Note: never try to reinsert a knocked-out baby tooth, as that can injure the developing permanent tooth underneath.",
      },
      {
        heading: "Minutes 5–60: Reach emergency dental care immediately",
        body: "Call Waikiki Dental at (916) 772-6248 immediately during weekday office hours (Monday through Friday). If the injury happens on a weekend, evening, or involves head trauma, jaw fracture, or uncontrolled bleeding, go straight to an emergency room or urgent medical/dental facility.",
      },
      {
        heading: "Follow-up and long-term tooth replacement if a tooth cannot be saved",
        body: "Even if a severely fractured or avulsed tooth cannot be reimplanted, modern options—including single dental implants planned once the site heals—can restore a natural smile and chewing function cleanly.",
      },
    ],
    questions: [
      {
        question: "Should I reinsert a knocked-out baby tooth in a child?",
        answer:
          "No. Never push a knocked-out primary (baby) tooth back into the socket, as doing so can harm the developing adult tooth underneath. Call your dentist for an evaluation instead.",
      },
      {
        question: "Why is milk recommended over plain tap water?",
        answer:
          "Milk's balance of sugars, salts, and pH protects living root cells far better than plain water, which can cause root cells to swell and rupture.",
      },
      {
        question: "How fast do I need to reach a dentist for a knocked-out adult tooth?",
        answer:
          "Immediately—ideally within 30 to 60 minutes of the injury for the strongest chance of saving the tooth.",
      },
    ],
    relatedLinks: [
      { href: "/dental-emergencies/", label: "Emergency dentist in Roseville" },
      { href: "/tools/dental-emergency-checker/", label: "Interactive emergency triage checker" },
      { href: "/roseville-dental-implants/", label: "Dental implants for tooth replacement" },
      { href: "/early-dental-care/", label: "Kids' dental care in Roseville" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/dental-care-concerns/dental-emergencies",
      label: "American Dental Association: knocked-out tooth first aid",
    },
    about: [GUIDE_ENTITIES.dentalEmergency, GUIDE_ENTITIES.dentalImplant],
    isUrgentTopic: true,
  },
  {
    slug: "invisalign-vs-traditional-braces-adults",
    title: "Invisalign vs. Traditional Braces for Adults: Honest Comparison",
    seoTitle: "Invisalign vs Braces for Adults Roseville",
    seoDescription:
      "Compare Invisalign clear aligners and traditional braces for adults in Roseville: bite control, daily wear, oral hygiene, retainers, and estimates.",
    category: "Orthodontics & Cosmetics",
    readingTime: "4 min read",
    publishedOn: "2026-12-09",
    updatedOn: "2026-12-09",
    reviewedOn: "2026-12-09",
    summary:
      "Weigh Invisalign clear aligners against traditional bracket-and-wire braces around your bite complexity, daily habits, and long-term retainer needs.",
    quickAnswer:
      "Invisalign offers discreet, removable clear trays that simplify meals and flossing for mild-to-moderate crowding or spacing when worn consistently every day. Traditional braces stay fixed on teeth for dependable control over complex rotations and deeper bite corrections. Both options require retainers afterward to hold alignment.",
    intro:
      "More adults than ever straighten crowded teeth or fix shifting years after childhood braces. Because Waikiki Dental offers both Invisalign and traditional braces in Roseville, Dr. Narodovich compares them candidly around how your teeth actually need to move.",
    table: {
      caption: "Invisalign clear aligners vs. traditional braces for adults",
      headers: ["Comparison Factor", "Invisalign Clear Aligners", "Traditional Braces"],
      rows: [
        [
          "Appearance",
          "Discreet transparent removable trays",
          "Visible brackets and wires on teeth",
        ],
        [
          "Daily wear & discipline",
          "Removed for meals and brushing; relies on consistent daily wear",
          "Works continuously without remembering to reinsert trays",
        ],
        [
          "Best clinical fit",
          "Mild-to-moderate crowding, spacing, and orthodontic relapse",
          "Complex rotations, deeper crowding, and broader bite corrections",
        ],
        [
          "After treatment",
          "Custom retainers required to prevent relapse",
          "Custom retainers required to prevent relapse",
        ],
      ],
    },
    sections: [
      {
        heading: "When Invisalign fits adult life smoothly",
        body: "Clear aligners are popular with busy Roseville professionals and parents because you remove them for coffee, meals, brushing, and flossing—meaning no food-restriction list and easy home hygiene. Success depends on wearing the trays consistently as instructed and switching sets on schedule.",
      },
      {
        heading: "When traditional braces deliver better biomechanical control",
        body: "Certain tooth rotations, vertical movements, and complex bite imbalances respond more predictably to fixed brackets and wires. Because braces stay active around the clock, you never have to worry about misplacing a tray or falling behind on wear hours.",
      },
      {
        heading: "Why retainers matter equally for both options",
        body: "Teeth naturally remember where they used to sit and drift over time without retention. Every orthodontic estimate at Waikiki Dental accounts clearly for checkups and retainers so your finished alignment stays stable long after active treatment ends.",
      },
      {
        heading: "Getting an honest bite evaluation and written estimate in Roseville",
        body: "During your Roseville consultation, we check gum health and existing crowns or fillings first, compare clear aligners and braces honestly, check what your dental plan covers, and review CareCredit financing. Medi-Cal is not accepted.",
      },
    ],
    questions: [
      {
        question: "Can adults with dental crowns or fillings still consider Invisalign or braces?",
        answer:
          "Often yes, though existing restorations, gum health, and root support must be evaluated carefully during your exam before choosing clear aligners or brackets.",
      },
      {
        question: "Does Waikiki Dental include retainers in the orthodontic estimate?",
        answer:
          "Yes. During your consultation we provide a clear written estimate detailing checkups and retainers so there are no surprises at the end of treatment.",
      },
      {
        question: "Can I straighten my teeth before whitening or porcelain veneers?",
        answer:
          "Yes. Aligning teeth first often allows more conservative cosmetic whitening or veneers afterward with less enamel adjustment.",
      },
    ],
    relatedLinks: [
      { href: "/orthodontics/", label: "Orthodontics hub in Roseville" },
      { href: "/roseville-invisalign/", label: "Invisalign in Roseville" },
      { href: "/traditional-braces/", label: "Traditional braces in Roseville" },
      { href: "/tools/treatment-comparison/", label: "Interactive dental treatment comparison" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/orthodontics",
      label: "American Dental Association: orthodontics",
    },
    about: [GUIDE_ENTITIES.clearAligner, GUIDE_ENTITIES.orthodontics],
  },
  {
    slug: "dental-crown-fell-off-what-to-do",
    title: "Permanent Crown Fell Off? What to Do Before You See a Dentist",
    seoTitle: "Dental Crown Fell Off: What to Do Next",
    seoDescription:
      "Did a permanent dental crown come off? See what to do with the crown, how to protect the tooth, what not to use as glue, and when it needs urgent care.",
    category: "Restorative Care",
    readingTime: "4 min read",
    publishedOn: "2026-12-22",
    updatedOn: "2026-12-22",
    summary:
      "What to do when a permanent crown comes off: save it, protect the tooth, skip household glue, and know whether it can go back on.",
    quickAnswer:
      "If a permanent crown falls off, find the crown, rinse it, and keep it in a small container. Chew on the other side, keep the tooth clean, and call a dentist soon, even if nothing hurts. Do not use superglue. A dentist can sometimes re-cement the same crown if both the crown and the tooth are still sound.",
    intro:
      "A lost crown is usually not a middle-of-the-night emergency, but it should not wait for weeks. The tooth underneath has been shaped to fit the crown, so it can be weaker and more sensitive without it. Here is how to look after it until you are seen.",
    table: {
      caption: "Permanent crown came off: what you notice and what to do",
      headers: ["What you notice", "What it may mean", "What to do"],
      rows: [
        ["The crown is whole and the tooth feels fine", "The cement may have let go", "Save the crown and call soon to ask about re-cementing it."],
        ["Part of the tooth is inside the crown", "The tooth may have broken", "Bring the crown and all the pieces to your visit."],
        ["The tooth is sensitive to cold, air, or sweets", "The inner tooth layer is exposed", "Use lukewarm drinks and avoid chewing on that side."],
        ["There is throbbing pain, a pimple on the gum, or swelling", "The tooth or gum may be infected", "Call a dentist promptly."],
        ["Swelling is spreading, or it is hard to breathe or swallow", "A serious infection is possible", "Call 911 or go to an emergency room."],
      ],
    },
    sections: [
      {
        heading: "What to do first when a crown comes off",
        body: "Take the crown out of your mouth so you do not swallow it. Rinse it with water over a bowl or a closed drain, then store it in a clean container. Rinse your mouth with warm water, brush the tooth gently, and look for sharp edges. Then call your dentist and say whether you have pain or swelling.",
      },
      {
        heading: "Can you put the crown back on yourself?",
        body: "Do not use superglue or any household adhesive. It can harm your gums and damage the crown and the tooth. Pharmacies sell temporary dental cement, but ask a dentist before you use it, because a crown that sits in the wrong place can hurt your bite. Never sleep with a loose crown in your mouth.",
      },
      {
        heading: "Why permanent crowns come loose",
        body: "Cement can wear out over the years. New decay under the edge of the crown, grinding, very sticky foods, or a crack in the tooth can also loosen it. The cause matters, because putting the crown back without fixing the problem may mean it comes off again.",
      },
      {
        heading: "Will you need a new crown?",
        body: "It depends on the crown and the tooth. If both are in good shape and the crown still fits, a dentist may be able to clean it and cement it back. If there is decay, a crack, or a poor fit, the tooth may need a repair and a new crown. At Waikiki Dental, new crowns are made by a dental lab over two visits, and you get a written estimate first.",
      },
      {
        heading: "Getting help with a lost crown in Roseville, CA",
        body: "Call Waikiki Dental at (916) 772-6248 Monday to Friday and tell the front desk that a crown came off. Ask about the next opening and bring the crown with you. We are closed on weekends, so use an emergency room for spreading swelling or trouble breathing or swallowing.",
      },
    ],
    questions: [
      {
        question: "Is a crown falling off a dental emergency?",
        answer:
          "Usually it is urgent but not an emergency. Call a dentist soon and protect the tooth. Get emergency care if swelling is spreading or you have trouble breathing or swallowing.",
      },
      {
        question: "How long can a tooth go without its crown?",
        answer:
          "There is no safe number of days that fits every tooth. The tooth can chip, decay, or shift while it is uncovered, so call soon even if you feel no pain.",
      },
      {
        question: "What if I swallowed my crown?",
        answer:
          "If you are coughing, choking, or having trouble breathing, call 911. If you feel well, call your doctor for advice and tell your dentist, because the tooth still needs to be covered.",
      },
      {
        question: "Can the same crown be cemented back on?",
        answer:
          "Sometimes. A dentist needs to check that the crown is not damaged, that it still fits, and that the tooth has no new decay or cracks.",
      },
    ],
    relatedLinks: [
      { href: "/dental-crowns/", label: "Dental crowns in Roseville" },
      { href: "/dental-emergencies/", label: "Emergency dentist in Roseville" },
      { href: "/guides/temporary-crown-fell-off-what-to-do/", label: "If it was a temporary crown" },
      { href: "/tools/dental-emergency-checker/", label: "Dental emergency checker" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/crowns",
      label: "American Dental Association: dental crowns",
    },
    about: [GUIDE_ENTITIES.dentalCrown, GUIDE_ENTITIES.dentalEmergency],
    isUrgentTopic: true,
  },
  {
    slug: "broken-bracket-or-poking-wire",
    title: "Broken Bracket or Poking Wire? What to Do Until You Are Seen",
    seoTitle: "Broken Bracket or Poking Wire: What to Do",
    seoDescription:
      "A loose bracket or a wire poking your cheek is rarely an emergency. See how to use orthodontic wax, what not to cut, and when to get urgent care.",
    category: "Orthodontics & Cosmetics",
    readingTime: "4 min read",
    publishedOn: "2026-12-22",
    updatedOn: "2026-12-22",
    summary:
      "How to handle a loose bracket, a poking wire, or a lost aligner at home, and which braces problems need urgent care.",
    quickAnswer:
      "A broken bracket or poking wire is usually uncomfortable, not dangerous. Cover the sharp part with orthodontic wax, or gently push the wire flat with a clean pencil eraser. Then call the office that placed your braces. Get emergency care for trouble breathing or swallowing, a serious injury, or swelling that is spreading.",
    intro:
      "Brackets come loose and wires shift, often after something crunchy or sticky. Most of these problems can be made comfortable at home until the office can fix them. Here is what to do, and what to leave alone.",
    table: {
      caption: "Braces and aligner problems: what to do at home",
      headers: ["Problem", "What to do now", "How soon to call"],
      rows: [
        ["Loose bracket still on the wire", "Slide it gently to the middle of the tooth and hold it with wax", "Soon, during office hours"],
        ["Wire poking your cheek or gum", "Push it flat with a clean pencil eraser or cotton swab, then cover it with wax", "Soon, during office hours"],
        ["Lost or cracked clear aligner", "Keep your other trays and ask which one to wear", "Soon, during office hours"],
        ["Sore teeth after an adjustment", "Eat soft foods for a few days", "If it gets worse instead of better"],
        ["Injury to the face, or a tooth that is loose or knocked out", "Follow first aid steps and get care", "Right away"],
        ["Trouble breathing or swallowing, or spreading swelling", "Call 911 or go to an emergency room", "Immediately"],
      ],
    },
    sections: [
      {
        heading: "How to fix a poking wire at home",
        body: "Wash your hands and use a mirror with good light. Push the end of the wire flat against the tooth with a clean pencil eraser or a cotton swab. If it will not stay, dry the area, roll a small ball of orthodontic wax, and press it over the end. Do not pull on the wire or try to take it out.",
      },
      {
        heading: "How to handle a loose bracket",
        body: "If the bracket is still attached to the wire, slide it gently to the center of the tooth and cover it with wax. Skip hard, chewy, and sticky foods. If the bracket has come off completely, keep it and bring it with you. Tell the office before your next visit so they can plan time for the repair.",
      },
      {
        heading: "When a braces problem is a real emergency",
        body: "Most braces problems can wait for office hours. Get emergency care if you have trouble breathing or swallowing, a hard hit to the face or jaw, bleeding that will not stop, or swelling that is spreading. A knocked-out adult tooth also needs a dentist right away.",
      },
      {
        heading: "Who to call near Roseville, CA",
        body: "Start with the office that placed your braces, because they have your treatment plan and the right parts. If Waikiki Dental placed them, call (916) 772-6248 Monday to Friday. If another office treats you and you cannot reach them, you can call us and ask whether we can help. We are closed on weekends.",
      },
    ],
    questions: [
      {
        question: "Can I cut a poking wire myself?",
        answer:
          "Try wax or a pencil eraser first, and call the office before you cut anything. A small cut piece can be swallowed or breathed in, and cutting the wrong part can affect your treatment.",
      },
      {
        question: "What can I use if I do not have orthodontic wax?",
        answer:
          "Many pharmacies sell orthodontic wax. Until you can get some, try to push the wire flat with a clean pencil eraser or cotton swab, and call the office for advice.",
      },
      {
        question: "Will a broken bracket slow down my treatment?",
        answer:
          "It can, because a loose bracket is no longer guiding that tooth. Tell the office soon rather than waiting for your next visit.",
      },
      {
        question: "Is Waikiki Dental open on weekends for braces problems?",
        answer:
          "No. We are open Monday to Friday. Use wax to stay comfortable over the weekend, and go to an emergency room for a serious injury, spreading swelling, or trouble breathing or swallowing.",
      },
    ],
    relatedLinks: [
      { href: "/traditional-braces/", label: "Braces in Roseville" },
      { href: "/roseville-invisalign/", label: "Invisalign in Roseville" },
      { href: "/dental-emergencies/", label: "Emergency dentist in Roseville" },
      { href: "/guides/knocked-out-tooth-first-aid-steps/", label: "Knocked-out tooth first aid" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/orthodontics",
      label: "American Dental Association: orthodontics",
    },
    secondSource: {
      href: "https://aaoinfo.org/whats-trending/what-is-an-orthodontic-emergency/",
      label: "American Association of Orthodontists: orthodontic emergencies",
    },
    about: [GUIDE_ENTITIES.orthodontics, GUIDE_ENTITIES.dentalEmergency],
    isUrgentTopic: true,
  },
  {
    slug: "teeth-whitening-options-compared",
    title: "Teeth Whitening Options Compared: What Works on Which Stains",
    seoTitle: "Teeth Whitening Options Compared",
    seoDescription:
      "Compare whitening toothpaste, store-bought strips, custom trays, and in-office whitening. Learn which stains respond and what whitening cannot change.",
    category: "Orthodontics & Cosmetics",
    readingTime: "4 min read",
    publishedOn: "2026-12-22",
    updatedOn: "2026-12-22",
    summary:
      "How whitening toothpaste, strips, trays from a dentist, and in-office whitening differ, and which stains each one can change.",
    quickAnswer:
      "Whitening toothpaste removes only surface stains. Strips, trays, and in-office whitening use peroxide to lighten the tooth itself. In-office whitening is usually the fastest, while trays and strips work over days or weeks. Yellow stains respond best, brown stains less, and gray stains may not change. Crowns, veneers, and fillings do not whiten.",
    intro:
      "The best whitening method depends on the kind of stain, how sensitive your teeth are, and whether you have crowns or fillings that show. This guide compares the main options so you know what to ask before you spend money on one.",
    table: {
      caption: "Teeth whitening methods side by side",
      headers: ["Method", "How it works", "Typical pace", "Keep in mind"],
      rows: [
        ["Whitening toothpaste", "Mild polishing removes surface stains", "Gradual, with daily use", "Does not change the natural tooth color"],
        ["Store-bought strips or gels", "Lower-strength peroxide", "Days to weeks", "Look for the ADA Seal and follow the label"],
        ["Custom trays from a dentist", "Peroxide gel in trays made to fit your teeth", "A few days to a few weeks", "A dentist checks your teeth first"],
        ["In-office whitening", "Stronger peroxide applied by a dental team", "Often one visit", "Gums are protected; short-term sensitivity is common"],
      ],
    },
    sections: [
      {
        heading: "Which stains respond to whitening",
        body: "Yellowing from age, coffee, tea, or red wine usually lightens well. Brown stains may respond less, and gray tones may not lighten at all. Color changes from a medicine or a tooth injury often do not respond to whitening, so have a dentist look at a single dark tooth before you treat it.",
      },
      {
        heading: "What whitening cannot change",
        body: "Peroxide works on natural enamel. It does not change the color of crowns, veneers, or fillings. If you have dental work on your front teeth, whitening can leave it looking darker than the teeth around it. If you plan to have a front crown or veneer made, ask about whitening first so the new work can match.",
      },
      {
        heading: "Sensitivity and safety",
        body: "Short-term sensitivity is the most common side effect, and it usually passes. Using whitening products too often or for too long can harm enamel and gums. Cavities, exposed roots, or gum problems should be checked before you start. Tell your dentist if you are pregnant or your teeth are already sensitive.",
      },
      {
        heading: "Asking about whitening in Roseville, CA",
        body: "At Waikiki Dental, we check your teeth and gums, look for crowns or fillings that will not change color, and talk about a realistic shade. Ask which whitening method fits your teeth, how to manage sensitivity, and what it will cost. Call or text (916) 772-6248, or send an appointment request.",
      },
    ],
    questions: [
      {
        question: "What is the fastest way to whiten teeth?",
        answer:
          "In-office whitening is usually the fastest because it uses stronger peroxide under a dental team's care. The result still depends on the type of stain and your natural tooth color.",
      },
      {
        question: "Will whitening work on crowns or veneers?",
        answer:
          "No. Whitening does not change crowns, veneers, or fillings. If they show when you smile, ask a dentist how to keep the colors matched.",
      },
      {
        question: "How long does teeth whitening last?",
        answer:
          "It varies. Coffee, tea, red wine, and tobacco bring stains back sooner. Good home care and regular cleanings help the result last longer.",
      },
      {
        question: "Does teeth whitening damage enamel?",
        answer:
          "Peroxide whitening is considered safe for most people when it is used as directed. Overuse can damage enamel and gums, so follow the instructions and stop if you have strong pain.",
      },
    ],
    relatedLinks: [
      { href: "/teeth-whitening/", label: "Teeth whitening in Roseville" },
      { href: "/cleanings-exams/", label: "Cleanings and exams" },
      { href: "/veneers/", label: "Porcelain veneers in Roseville" },
      { href: "/smile-makeover/", label: "Smile makeover planning" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/whitening",
      label: "American Dental Association: teeth whitening",
    },
    about: [GUIDE_ENTITIES.toothWhitening, GUIDE_ENTITIES.dentistry],
  },
  {
    slug: "porcelain-veneers-vs-crowns",
    title: "Porcelain Veneers vs. Crowns: Which One Does Your Tooth Need?",
    seoTitle: "Porcelain Veneers vs Crowns Compared",
    seoDescription:
      "Veneers cover the front of a healthy tooth. Crowns cover and support a weak one. Compare enamel removal, insurance, repairs, and who each suits.",
    category: "Orthodontics & Cosmetics",
    readingTime: "4 min read",
    publishedOn: "2026-12-22",
    updatedOn: "2026-12-22",
    summary:
      "How veneers and crowns differ in what they cover, how much tooth is removed, what insurance may help with, and when each one makes sense.",
    quickAnswer:
      "A veneer is a thin shell that covers the front of a tooth to improve how it looks. A crown covers the whole tooth to restore strength as well as appearance. Veneers suit healthy front teeth with chips, stains, or uneven shape. Crowns suit teeth that are cracked, weak, or have large fillings. Neither one is reversible.",
    intro:
      "Veneers and crowns can look alike once they are in place, but they solve different problems. The right choice starts with how healthy the tooth is, not only how it looks.",
    table: {
      caption: "Porcelain veneers and dental crowns compared",
      headers: ["Question", "Porcelain veneer", "Dental crown"],
      rows: [
        ["What does it cover?", "The front of the tooth", "The whole tooth above the gumline"],
        ["What is the main purpose?", "Changing color, shape, or small gaps", "Protecting and rebuilding a weak or broken tooth"],
        ["How much tooth is removed?", "A thin layer of enamel", "More, on all sides of the tooth"],
        ["Is it reversible?", "No", "No"],
        ["Does insurance help?", "Usually not, because it is cosmetic", "Often partly, when the tooth needs it; check your plan"],
        ["Who may not be a good fit?", "People who grind, or teeth with decay or gum disease", "Healthy teeth that only need a color change"],
      ],
    },
    sections: [
      {
        heading: "When a veneer makes sense",
        body: "Veneers suit front teeth that are healthy but chipped, worn, stained, or uneven. Because they cover only the front, the tooth behind them needs to be sound. Decay and gum disease have to be treated first. Veneers can chip or come loose, so they may not suit people who clench or grind their teeth.",
      },
      {
        heading: "When a crown is the safer choice",
        body: "A crown covers and supports the whole tooth. Dentists often suggest one for a tooth that is cracked, badly worn, or held together by a large filling, and for the top of a dental implant. A veneer cannot add that kind of strength to a weak tooth.",
      },
      {
        heading: "When you may not need either one",
        body: "If the only concern is yellowing, whitening may help without removing any enamel. If healthy teeth are crooked, Invisalign or braces can move them instead of covering them. Ask about these options before you agree to treatment that cannot be undone.",
      },
      {
        heading: "Comparing veneers and crowns in Roseville, CA",
        body: "At Waikiki Dental, Dr. Narodovich checks the tooth, your gums, and your bite, then explains which option fits and why. Crowns are made by a dental lab over two visits. You get a written estimate before you decide. Call or text (916) 772-6248 to ask about a visit.",
      },
    ],
    questions: [
      {
        question: "Do veneers or crowns last longer?",
        answer:
          "Both can last many years, but neither lasts forever. It depends on your bite, grinding, home care, and the health of the tooth. A dentist can tell you what to expect for your own teeth.",
      },
      {
        question: "Can a tooth with a veneer get a cavity?",
        answer:
          "Yes. The tooth behind the veneer can still decay, especially near the edges. Brush, floss, and keep up with regular exams.",
      },
      {
        question: "Can I get veneers if I grind my teeth?",
        answer:
          "Grinding can chip or loosen veneers, so they may not be the best choice. Tell your dentist about grinding, clenching, or morning jaw pain before you decide.",
      },
      {
        question: "Does insurance cover veneers or crowns?",
        answer:
          "Plans usually do not cover veneers, because they are cosmetic. Many plans help with a crown when the tooth needs one. Our front desk can check your benefits. We do not accept Medi-Cal.",
      },
    ],
    relatedLinks: [
      { href: "/veneers/", label: "Porcelain veneers in Roseville" },
      { href: "/dental-crowns/", label: "Dental crowns in Roseville" },
      { href: "/teeth-whitening/", label: "Teeth whitening in Roseville" },
      { href: "/smile-makeover/", label: "Smile makeover planning" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/veneers",
      label: "American Dental Association: veneers",
    },
    about: [GUIDE_ENTITIES.veneer, GUIDE_ENTITIES.dentalCrown],
  },
];

export function findPatientGuide(slug: string): PatientGuide | undefined {
  return patientGuides.find((guide) => guide.slug === slug);
}

/**
 * The closest guides by topic, skipping any the guide already links to.
 * Ties go to the guides that come next in the list, so links spread across
 * the library instead of piling onto the first few guides.
 */
export function relatedPatientGuides(guide: PatientGuide, limit = 3): PatientGuide[] {
  const start = patientGuides.indexOf(guide);
  const linked = new Set(guide.relatedLinks.map(({ href }) => href));
  const topics = new Set(guide.about.map(({ sameAs }) => sameAs));
  const score = (item: PatientGuide) =>
    (item.category === guide.category ? 2 : 0) +
    item.about.filter(({ sameAs }) => topics.has(sameAs)).length;

  return [...patientGuides.slice(start + 1), ...patientGuides.slice(0, start)]
    .filter((item) => !linked.has(`/guides/${item.slug}/`))
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

export const guideRoutes = patientGuides.map((guide) => `guides/${guide.slug}`);
