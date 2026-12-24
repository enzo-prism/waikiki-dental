import { OfficeContactLinks } from "@/components/office-contact-links";
import { KeepTogether } from "@/components/keep-together";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  doctor,
  featuredServices,
  formPrivacy,
  hours,
  paymentOptions,
  reviewExcerpts,
  reviewStats,
  reviewTopics,
  scheduleHref,
  site,
  teamStory,
  type Service,
} from "@/lib/site";
import { ContactForm } from "./contact-form";
import { DoctorPortrait, Hibiscus } from "./brand";
import { TeamGarland } from "./seasonal";

export function Eyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function SectionHeader({
  eyebrow,
  title,
  body,
  headingLevel = "h2",
  align = "left",
  tone = "light",
  className = "",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  headingLevel?: "h1" | "h2";
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  const Heading = headingLevel;
  const titleColor = tone === "dark" ? "text-cream" : "text-ink";
  const bodyColor = tone === "dark" ? "text-cream/75" : "text-ink-muted";
  const eyebrowTone = tone === "dark" ? "text-gold-soft" : "text-ocean-600";

  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      <Eyebrow className={eyebrowTone}>{eyebrow}</Eyebrow>
      <Heading
        className={`mt-4 text-balance font-serif text-[2.1rem] font-medium leading-[1.12] tracking-tight sm:text-[2.9rem] sm:leading-[1.08] ${titleColor}`}
      >
        {title}
      </Heading>
      {body ? (
        <p className={`mt-5 text-pretty text-lg leading-8 ${bodyColor}`}>{body}</p>
      ) : null}
    </div>
  );
}

function StarRow({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`flex gap-1 text-gold ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className="size-4 fill-current" />
      ))}
    </div>
  );
}

/** Honest aggregate rating — stars and a count only when verified. */
export function AggregateRating({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const onDark = tone === "dark";
  const hasRating = Boolean(reviewStats.rating);
  const hasCount = Boolean(reviewStats.count);

  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${className}`}>
      {hasRating ? <StarRow /> : null}
      {hasRating ? (
        <span className={`font-serif text-lg ${onDark ? "text-cream" : "text-ink"}`}>
          {reviewStats.rating!.toFixed(1)}
        </span>
      ) : null}
      <a
        href={reviewStats.href}
        target="_blank"
        rel="noreferrer"
        className={`text-sm transition ${
          onDark ? "text-cream/75 hover:text-cream" : "text-ink-muted hover:text-ink"
        }`}
      >
        {hasCount
          ? `${reviewStats.count} ${reviewStats.source} reviews as of ${reviewStats.verifiedOn}`
          : `Read our ${reviewStats.source} reviews`}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}

function ServiceCard({
  service,
  featured = false,
}: {
  service: Service;
  featured?: boolean;
}) {
  const Icon = service.icon;
  const isSedation = service.category === "sedation";

  if (isSedation || featured) {
    return (
      <Link
        href={`/${service.slug}/`}
        className="group relative flex w-full flex-col justify-between overflow-hidden rounded-3xl bg-deep p-8 text-cream transition hover:bg-deep-800 sm:p-10"
      >
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
            <Hibiscus size={16} className="text-sunset-400" />
            {service.eyebrow}
          </span>
          <h3 className="mt-4 font-serif text-3xl font-medium tracking-tight text-cream sm:text-4xl">
            {service.title}
          </h3>
          <p className="mt-4 max-w-xl text-pretty leading-8 text-cream/75">
            {service.summary}
          </p>
        </div>
        <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-sunset-300">
          Learn more
          <ArrowRight
            className="size-4 transition group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={`/${service.slug}/`}
      className="group card flex flex-col p-7 transition hover:border-ocean-300"
    >
      <span className="grid size-11 place-items-center rounded-full bg-ocean-50 text-ocean-600">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <p className="eyebrow mt-5 text-sunset-600">{service.eyebrow}</p>
      <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink">
        {service.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-ink-muted">{service.summary}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ocean-700">
        Learn more
        <ArrowRight
          className="size-4 transition group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

export function ServicesGrid({ items = featuredServices }: { items?: Service[] }) {
  const featured = items.filter((service) => service.category === "sedation");
  const rest = items.filter((service) => service.category !== "sedation");
  const restCols =
    rest.length <= 1
      ? ""
      : rest.length === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3 sm:max-lg:[&>:last-child:nth-child(odd)]:col-span-2";

  return (
    <div className="grid gap-5">
      {featured.map((service) => (
        <ServiceCard key={service.slug} service={service} featured />
      ))}
      {rest.length > 0 ? (
        <div className={`grid gap-5 ${restCols}`}>
          {rest.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function FlagshipServices() {
  const [sedation, ...rest] = featuredServices;

  return (
    <section className="reveal bg-background py-20 sm:py-24">
      <div className="wrap">
        <SectionHeader
          eyebrow="What we are known for"
          title="IV sedation dentistry and dental implants in Roseville."
          body="Calm, carefully planned care for anxious patients and lasting tooth replacement, backed by full restorative, cosmetic, orthodontic, and family dentistry under one roof."
        />
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted max-lg:gap-y-0 max-lg:[&_a]:inline-flex max-lg:[&_a]:min-h-11 max-lg:[&_a]:items-center">
          <Link
            href="/roseville-dental-care/"
            className="inline-flex items-center gap-1.5 font-semibold text-ocean-700 transition hover:text-ocean-800"
          >
            Explore all Roseville services
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <span className="text-line-strong max-lg:hidden" aria-hidden="true">·</span>
          <Link href="/dental-crowns/" className="underline decoration-ocean-200 underline-offset-4 transition hover:text-ocean-700">
            Lab-made crowns
          </Link>
          <Link href="/oral-sedation/" className="underline decoration-ocean-200 underline-offset-4 transition hover:text-ocean-700">
            Oral sedation
          </Link>
          <Link href="/roseville-invisalign/" className="underline decoration-ocean-200 underline-offset-4 transition hover:text-ocean-700">
            Invisalign
          </Link>
          <Link href="/orthodontics/" className="underline decoration-ocean-200 underline-offset-4 transition hover:text-ocean-700">
            Orthodontics
          </Link>
          <Link href="/veneers/" className="underline decoration-ocean-200 underline-offset-4 transition hover:text-ocean-700">
            Porcelain veneers
          </Link>
          <Link href="/teeth-whitening/" className="underline decoration-ocean-200 underline-offset-4 transition hover:text-ocean-700">
            Teeth whitening
          </Link>
          <Link href="/cleanings-exams/" className="underline decoration-ocean-200 underline-offset-4 transition hover:text-ocean-700">
            Cleanings and exams
          </Link>
          <Link href="/dental-emergencies/" className="underline decoration-ocean-200 underline-offset-4 transition hover:text-ocean-700">
            Emergency dentist
          </Link>
          <Link href="/guides/" className="underline decoration-ocean-200 underline-offset-4 transition hover:text-ocean-700">
            Patient guides
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {sedation ? <ServiceCard service={sedation} featured /> : null}
          <div className="grid gap-5">
            {rest.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PaymentStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
        <ShieldCheck className="mt-0.5 size-4 self-start text-ocean-600" aria-hidden="true" />
        <span className="text-pretty">{paymentOptions.insuranceNote}</span>
      </span>
      <div className="flex flex-wrap gap-2">
        {paymentOptions.items.map((item) => (
          <span key={item} className="chip">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function HomeReviewProof() {
  const quote = reviewExcerpts[1] ?? reviewExcerpts[0];
  const featuredTopics = reviewTopics.slice(0, 3);

  return (
    <section className="bg-deep text-cream">
      <div className="wrap grid gap-10 py-14 sm:py-16 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-16">
        <div className="rounded-3xl border border-cream/15 bg-cream/[0.055] p-6 sm:p-8">
          <p className="eyebrow text-gold-soft">Verified Google reviews</p>
          <div className="mt-4 flex items-end gap-3">
            <span className="font-serif text-6xl font-medium leading-none text-cream sm:text-7xl">
              {reviewStats.rating.toFixed(1)}
            </span>
            <div className="pb-1.5">
              <StarRow className="mb-1.5" />
              <p className="text-sm text-cream/70">
                {reviewStats.count} patient reviews
              </p>
            </div>
          </div>
          <p className="mt-5 border-t border-cream/15 pt-4 text-xs leading-5 text-cream/55">
            {reviewStats.fiveStarCount} five-star reviews · verified {reviewStats.verifiedOn}
          </p>
        </div>

        <div>
          <p className="eyebrow text-gold-soft">Why patients stay</p>
          <h2 className="mt-4 max-w-2xl text-balance font-serif text-3xl font-medium leading-tight tracking-tight text-cream sm:text-4xl">
            A warm team, clear answers, and visits that feel genuinely calm.
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {featuredTopics.map((topic) => (
              <span
                key={topic.label}
                className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/[0.06] px-3.5 py-2 text-sm text-cream/80"
              >
                <strong className="font-semibold text-cream">{topic.mentions}</strong>
                mentions of “{topic.label}”
              </span>
            ))}
          </div>

          <blockquote className="mt-7 border-l border-sunset-400 pl-5 text-lg leading-8 text-cream/85">
            <Quote className="mb-3 size-5 text-sunset-300" aria-hidden="true" />
            “{quote.quote}”
            <footer className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
              {quote.name} · Google review
            </footer>
          </blockquote>

          <Link
            href="/patient-testimonials/"
            className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-cream max-lg:mt-4 max-lg:min-h-11 underline-offset-4 hover:underline"
          >
            Read all patient reviews
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function TeamWelcome() {
  return (
    <section className="bg-surface-alt py-20 sm:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
        <div className="relative mx-auto w-full max-w-[620px] lg:mx-0">
          <TeamGarland />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-cream shadow-soft-lg sm:aspect-[7/8]">
            <Image
              src={teamStory.groupImage}
              alt={teamStory.groupImageAlt}
              fill
              sizes="(max-width: 1024px) min(100vw, 620px), 620px"
              className="object-cover object-center"
            />
          </div>
          <p className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-deep/90 px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-cream shadow-soft backdrop-blur-sm sm:inset-x-auto sm:left-5 sm:px-5">
            Our Roseville team · Waikiki Dental
          </p>
        </div>

        <div>
          <Eyebrow>Before your first visit</Eyebrow>
          <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-[2.9rem]">
            Walk in already knowing the people who will greet you.
          </h2>
          <p className="mt-6 text-pretty text-lg leading-8 text-ink-muted">
            Stepping into a new dental office feels easier when the faces are
            already familiar. Meet two of the Roseville team members who help
            every visit feel organized, unhurried, and genuinely welcoming.
          </p>

          <div className="mt-8 grid gap-3">
            {teamStory.members.map((member) => (
              <article
                key={member.name}
                className="grid grid-cols-[76px_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-line bg-cream p-3.5 shadow-[0_12px_32px_-26px_rgb(11_33_64/0.4)] sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-5 sm:p-4"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ocean-50">
                  <Image
                    src={member.image}
                    alt={member.alt}
                    fill
                    sizes="88px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <h3 className="font-serif text-xl font-medium text-ink">
                      {member.name}
                    </h3>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ocean-600">
                      {member.role}
                    </p>
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                    {member.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href={scheduleHref} className="btn btn-sunset">
              <CalendarCheck className="size-4" aria-hidden="true" />
              Request Appointment
            </Link>
            <a
              href={teamStory.socialHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Follow our team on Facebook
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DoctorSpotlight() {
  return (
    <section className="reveal bg-surface-alt py-20 sm:py-24">
      <div className="wrap grid gap-12 md:grid-cols-[0.6fr_1.4fr] md:items-center lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative mx-auto w-full max-w-[275px] md:mx-0">
          <div className="relative aspect-[275/412] overflow-hidden rounded-3xl border border-line shadow-soft">
            <DoctorPortrait priority={false} />
          </div>
          <p className="mt-4 font-serif text-lg text-ink">{doctor.name}</p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ocean-600">
            {doctor.role}
          </p>
        </div>

        <div>
          <Eyebrow>Meet Dr. Narodovich</Eyebrow>
          <h2 className="mt-4 text-balance font-serif text-4xl font-medium tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.08]">
            The Roseville sedation dentist nervous patients recommend.
          </h2>
          <div className="mt-6 grid gap-4 text-lg leading-8 text-ink-muted">
            {doctor.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/dr-narodovich/" className="btn btn-outline">
              Meet Dr. Narodovich
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {doctor.credentials.map((credential) => (
              <span key={credential} className="chip">
                <BadgeCheck className="size-3.5 text-ocean-600" aria-hidden="true" />
                {credential}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function VisitPanel({
  headingLevel = "h2",
  showForm = true,
}: {
  headingLevel?: "h1" | "h2";
  showForm?: boolean;
} = {}) {
  const FormHeading = headingLevel === "h1" ? "h2" : "h3";
  const officeHours = (
    <div className="mt-6 rounded-2xl border border-line bg-cream p-5">
      <p className="eyebrow mb-3">Office hours</p>
      <dl className="grid gap-2" aria-label="Office hours">
        {hours.map(([day, time]) => {
          const closed = time === "Closed";
          return (
            <div
              key={day}
              className="flex justify-between gap-4 border-b border-line/70 pb-2 text-sm last:border-0 last:pb-0"
            >
              <dt className="text-ink-muted">{day}</dt>
              <dd className={closed ? "text-ink-soft" : "font-semibold text-ink"}>
                {time}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );

  return (
    <section className="reveal bg-background py-20 sm:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionHeader
            eyebrow="Visit our Roseville office"
            title="Starting is simpler than you think."
            body={
              showForm
                ? "Request a visit online, call or text our front desk, or send a quick note below. You will find us on Pleasant Grove Boulevard in Roseville, serving Granite Bay, Rocklin, and Lincoln."
                : "Request a visit online, or call or text our front desk directly. You will find us on Pleasant Grove Boulevard in Roseville, minutes from Granite Bay, Rocklin, and Lincoln."
            }
            headingLevel={headingLevel}
          />

          <div className="mt-8 grid gap-3">
            <a
              href={site.mapsHref}
              className="group flex gap-4 rounded-2xl border border-line bg-cream p-5 transition hover:border-ocean-300"
            >
              <MapPin
                className="mt-0.5 size-5 shrink-0 text-ocean-600"
                aria-hidden="true"
              />
              <span>
                <span className="block font-serif text-lg text-ink">
                  <KeepTogether>{site.address}</KeepTogether>
                </span>
                <span className="mt-1 block text-sm text-ink-muted">
                  Get directions in Google Maps
                </span>
              </span>
            </a>
            <div className="flex items-start gap-4 rounded-2xl border border-line bg-cream p-5">
              <Phone className="mt-0.5 size-5 shrink-0 text-sunset-600" aria-hidden="true" />
              <div>
                <a href={site.phoneHref} className="block font-serif text-lg text-ink hover:underline">Call {site.phone}</a>
                <a href={site.smsHref} className="mt-1 inline-block py-1 text-sm text-ocean-700 underline underline-offset-4">Text our Roseville front desk</a>
              </div>
            </div>
          </div>

          {showForm ? officeHours : null}

          <PaymentStrip className="mt-6" />

          <p className="mt-5 text-sm leading-7 text-ink-muted">
            Serving Roseville and nearby communities:{" "}
            <Link href="/granite-bay-dentist/" className="font-semibold text-ocean-700 underline decoration-ocean-200 underline-offset-4 hover:text-ocean-900">
              Granite Bay
            </Link>
            ,{" "}
            <Link href="/rocklin-dentist/" className="font-semibold text-ocean-700 underline decoration-ocean-200 underline-offset-4 hover:text-ocean-900">
              Rocklin
            </Link>
            , and{" "}
            <Link href="/lincoln-dentist/" className="font-semibold text-ocean-700 underline decoration-ocean-200 underline-offset-4 hover:text-ocean-900">
              Lincoln
            </Link>
            .
          </p>

          {showForm ? (
            <p className="mt-6 text-sm text-ink-muted">
              Ready for a visit?{" "}
              <Link
                href={scheduleHref}
                className="font-semibold text-ocean-700 underline-offset-4 hover:underline"
              >
                Request an appointment
              </Link>
              .
            </p>
          ) : null}
        </div>

        {showForm ? (
          <div className="rounded-[1.75rem] border border-line bg-cream p-7 shadow-soft sm:p-9">
            <FormHeading className="font-serif text-2xl text-ink">
              Send us a note
            </FormHeading>
            <p className="mt-2 text-sm leading-7 text-ink-muted">
              {formPrivacy.contactLead}
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        ) : (
          <div>
            <div className="rounded-[1.75rem] bg-deep p-8 text-cream sm:p-10">
              <div>
                <p className="eyebrow text-gold-soft">Schedule your visit</p>
                <h3 className="mt-4 font-serif text-3xl font-medium tracking-tight text-cream">
                  Start with a simple conversation.
                </h3>
                <p className="mt-4 max-w-md text-pretty leading-8 text-cream/75">
                  Send a request anytime, or call or text our Roseville office
                  directly. Our team will confirm your appointment and answer any
                  questions ahead of your visit.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <Link href={scheduleHref} className="btn btn-sunset">
                  <CalendarCheck className="size-4" aria-hidden="true" />
                  Request Appointment
                </Link>
                <OfficeContactLinks className="border-cream/40 text-cream hover:border-cream hover:bg-cream/10" />
              </div>
            </div>
            {officeHours}
          </div>
        )}
      </div>
    </section>
  );
}

/** Quiet closer — one clear on-site scheduling action plus a phone fallback. */
export function BookStrip() {
  return (
    <section className="border-t border-line bg-cream">
      <div className="wrap flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink">
            Whenever you are ready.
          </h2>
          <p className="mt-2 max-w-xl text-ink-muted">
            Send a request anytime, or call or text our Roseville front desk.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link href={scheduleHref} className="btn btn-sunset">
            <CalendarCheck className="size-4" aria-hidden="true" />
            Request Appointment
          </Link>
          <OfficeContactLinks />
        </div>
      </div>
    </section>
  );
}
