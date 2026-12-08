export type PatientGuide = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  readingTime: string;
  publishedOn: string;
  updatedOn: string;
  summary: string;
  intro: string;
  sections: { heading: string; body: string }[];
  questions: { question: string; answer: string }[];
  relatedLinks: { href: string; label: string }[];
  source: { href: string; label: string };
  professionalRecord?: { href: string; label: string; checked: string };
  isSedationTopic?: boolean;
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
    updatedOn: "2026-12-07",
    summary:
      "Understand how monitored IV sedation compares with oral conscious sedation, who each option fits best, and what Dr. Narodovich reviews before recommending sedation.",
    intro:
      "Patients across Roseville, Granite Bay, Rocklin, and Lincoln often know they want extra comfort at the dentist, but are unsure whether monitored IV sedation or oral conscious sedation fits their needs. Both are forms of conscious sedation designed to calm dental anxiety while local anesthesia keeps the treatment area numb.",
    sections: [
      {
        heading: "How monitored IV sedation works",
        body: "With monitored IV sedation, calming medication is delivered intravenously while your vital signs are continuously watched. Because the clinician can adjust the level smoothly throughout treatment, IV sedation is often discussed for severe dental anxiety, strong gag reflexes, or longer restorative visits such as dental implants or multiple crowns. Many patients remember very little afterward, though clinically it is moderate conscious sedation rather than general anesthesia.",
      },
      {
        heading: "How adult oral conscious sedation works",
        body: "Oral conscious sedation uses prescribed medication taken by mouth before your dental visit so you arrive deeply relaxed and calm in the chair. Patients remain awake and able to respond to instructions while feeling less tense about sights, sounds, or time passing. Dr. Michael Narodovich holds active Dental Board of California Adult Oral Conscious Sedation Certificate #1628 in addition to Moderate Sedation Permit #44.",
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
          "Call or text our Roseville front desk at (916) 772-6248 and ask for a sedation consultation. Our front desk arranges sedation consultations directly; the online scheduler is for routine visits.",
      },
    ],
    relatedLinks: [
      { href: "/iv-sedation/", label: "IV sedation dentistry in Roseville" },
      { href: "/oral-sedation/", label: "Oral conscious sedation in Roseville" },
      { href: "/michael-narodovich-dmd/", label: "Verify Dr. Narodovich’s California permits" },
      { href: "/new-patients/", label: "Insurance, CareCredit, and new-patient details" },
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
    updatedOn: "2026-12-07",
    summary:
      "Walk through every step of monitored IV sedation dentistry in Roseville so there are no surprises from your initial call through getting a ride home.",
    intro:
      "For many anxious adults, fear of the unknown is the hardest part of calling a dentist. Knowing exactly what happens before, during, and after a monitored IV sedation appointment in Roseville makes taking the first step much easier.",
    sections: [
      {
        heading: "Step 1: Call or text our Roseville front desk",
        body: "IV sedation consultations are arranged directly by our front desk at (916) 772-6248 rather than through the routine online booking calendar. Let our team know you are interested in sedation dentistry, ask whether there is a consultation fee and what it covers, and tell us anything that makes dental visits stressful for you.",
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
      { href: "/oral-sedation/", label: "Learn about oral conscious sedation" },
      { href: "/waikiki-dental-roseville/", label: "Tour our Pleasant Grove Blvd office" },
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
    updatedOn: "2026-12-07",
    summary:
      "A practical, zero-judgment walkthrough for Roseville, Granite Bay, Rocklin, and Lincoln adults ready to come back to dental care at their own pace.",
    intro:
      "Thousands of adults delay dental appointments for five, ten, or even fifteen years because of a difficult childhood visit, fear of lectures, or worry about what a dentist might find. At Waikiki Dental in Roseville, Dr. Michael Narodovich built the practice specifically so returning patients feel respected, heard, and never judged.",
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
      { href: "/iv-sedation/", label: "Monitored IV sedation in Roseville" },
      { href: "/oral-sedation/", label: "Oral conscious sedation options" },
      { href: "/cleanings-exams/", label: "Unhurried exams and cleanings" },
      { href: "/new-patients/", label: "New-patient forms, insurance, and CareCredit" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/dental-care-concerns/questions-about-going-to-the-dentist",
      label: "American Dental Association: questions about going to the dentist",
    },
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
    updatedOn: "2026-12-07",
    summary:
      "Compare two-visit lab-crafted crowns with single-visit milled crowns so you know exactly how Waikiki Dental restores cracked or weakened teeth in Roseville.",
    intro:
      "Patients comparing dental crowns in Roseville often ask whether Waikiki Dental offers same-day CEREC crowns. The clear answer is no: our practice provides traditional lab-made crowns over two visits, protected by a temporary crown in between.",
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
      { href: "/roseville-dental-implants/", label: "Dental implants in Roseville" },
      { href: "/composite-fillings/", label: "Tooth-colored composite fillings" },
      { href: "/veneers/", label: "Porcelain veneers vs. crowns" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/crowns",
      label: "American Dental Association: crowns",
    },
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
    updatedOn: "2026-12-07",
    summary:
      "See how dental implant treatment unfolds step by step in Roseville, how provider roles are clarified upfront, and how monitored IV sedation helps anxious patients.",
    intro:
      "Missing one or more teeth affects chewing comfort, speech, and confidence—yet fear of surgery stops many adults from asking about dental implants. At Waikiki Dental in Roseville, we pair transparent, stage-by-stage implant planning with monitored IV sedation options so you know every detail before you decide.",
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
      { href: "/iv-sedation/", label: "Monitored IV sedation dentistry" },
      { href: "/dental-crowns/", label: "Custom lab-made dental crowns" },
      { href: "/michael-narodovich-dmd/", label: "Meet Dr. Michael Narodovich, DMD" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/all-topics-a-z/implants",
      label: "American Dental Association: dental implants",
    },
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
    updatedOn: "2026-12-07",
    summary:
      "A transparent breakdown of the components inside a written dental implant or IV sedation estimate at Waikiki Dental—plus insurance, CareCredit, and Medi-Cal policies.",
    intro:
      "Patients researching IV sedation or dental implants in Roseville naturally want to understand costs before stepping into an office. Because every mouth, health history, and treatment plan differs, Waikiki Dental does not quote generic online prices—instead, we walk through every cost factor openly and put your personalized estimate in writing before treatment begins.",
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
      { href: "/contact-waikiki-dental/", label: "Contact our Roseville front desk" },
    ],
    source: {
      href: "https://www.mouthhealthy.org/dental-care-concerns/questions-about-going-to-the-dentist",
      label: "American Dental Association: questions about going to the dentist",
    },
  },
];

export function findPatientGuide(slug: string): PatientGuide | undefined {
  return patientGuides.find((guide) => guide.slug === slug);
}

export const guideRoutes = patientGuides.map((guide) => `guides/${guide.slug}`);
