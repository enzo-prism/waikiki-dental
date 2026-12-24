import { OfficeContactLinks } from "@/components/office-contact-links";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, ShieldCheck, Star } from "lucide-react";
import { AmbientVideo } from "@/components/ambient-video";
import {
  DoctorSpotlight,
  FlagshipServices,
  HomeReviewProof,
  TeamWelcome,
  VisitPanel,
} from "@/components/sections";
import { JsonLd } from "@/components/page-templates";
import {
  ChristmasHeroScene,
  HeroShoreline,
  HeroSky,
  PhoneHeroCanopy,
  SeasonGreetingChip,
} from "@/components/seasonal";
import { SeasonAmbience, SeasonPauseButton, SeasonPokes } from "@/components/seasonal-client";
import { FaqJsonLd, FaqList } from "@/components/faq";
import { WaveUnderline } from "@/components/waves";
import {
  artwork,
  brandAssets,
  doctor,
  doctorAvatar,
  heroFacts,
  homeQuestions,
  ownership,
  reviewStats,
  scheduleHref,
} from "@/lib/site";

export default function Home() {
  return (
    <>
      <JsonLd />

      <section className="wd-hero-night relative overflow-hidden bg-background">
        <HeroSky />
        <HeroShoreline />
        <SeasonAmbience depth="back" />
        <PhoneHeroCanopy />
        <SeasonPokes />
        <div className="wrap-wide relative grid items-center gap-12 pb-20 pt-14 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <SeasonGreetingChip>
              <SeasonPauseButton className="absolute bottom-[calc(100%+0.75rem)] left-0 z-[2]" />
            </SeasonGreetingChip>
            <span className="inline-flex max-w-full flex-nowrap items-center gap-2.5 font-sans text-[10px] font-semibold uppercase leading-[1.45] tracking-[0.12em] text-ocean-600 season:text-gold-soft sm:text-[11px] sm:tracking-[0.24em]">
              <Image
                src={brandAssets.icon}
                alt=""
                width={75}
                height={73}
                aria-hidden="true"
                sizes="24px"
                className="h-auto w-6 shrink-0"
              />
              <span className="min-w-0 text-balance">
                Roseville, CA Dentist · IV Sedation &amp; Dental Implants
              </span>
            </span>
            <h1 className="mt-6 text-balance font-serif text-[2.7rem] font-medium leading-[1.04] tracking-tight text-ink season:text-cream sm:text-6xl lg:text-[4.25rem]">
              Roseville dental care that lets you{" "}
              <span className="relative inline-block italic text-ocean-700 season:text-gold-soft">
                breathe easy.
                <WaveUnderline className="wd-hero-wave pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full text-sunset-500 sm:-bottom-3 sm:h-3" />
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-8 text-ink-muted season:text-cream/80">
              Roseville dentist Dr. Narodovich built our practice for
              people who dread the dental chair. From monitored IV sedation
              dentistry to dental implants, lab-made crowns, and family care,
              every visit moves at your pace with clear answers and zero
              judgment.
            </p>
            <p
              data-wd-ownership-trust
              className="mt-5 max-w-xl text-pretty text-base leading-7 text-ink-muted season:text-cream/80"
            >
              <span className="inline-flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-1 size-4 shrink-0 text-ocean-600 season:text-gold-soft"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-ink season:text-cream">
                    {ownership.trustLead}
                  </strong>{" "}
                  {ownership.trustSupport}
                </span>
              </span>
            </p>
            <div className="mt-9 hidden flex-wrap items-center gap-3 lg:flex">
              <Link href={scheduleHref} className="btn btn-sunset">
                <CalendarCheck className="size-4" aria-hidden="true" />
                Request Appointment
              </Link>
              <OfficeContactLinks className="season:border-cream/40 season:text-cream season:hover:border-cream season:hover:bg-cream/10" />
            </div>

            <ul className="mt-10 flex flex-col gap-2 text-sm text-ink-muted season:text-cream/75 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {heroFacts.map((fact) => (
                <li key={fact} className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-sunset-500 season:bg-gold-soft" aria-hidden="true" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[640px] pb-10 season:pb-28 sm:pb-8 sm:season:pb-8 lg:max-w-none lg:pb-0 lg:season:pb-0">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-deep shadow-soft-lg season:hidden sm:aspect-[4/3] lg:aspect-square">
              <AmbientVideo
                artwork={artwork.tide}
                sizes="(max-width: 1024px) 100vw, 46vw"
                preload
                controlClassName="right-4 top-4"
              />
            </div>
            <ChristmasHeroScene />

            <Link
              href="/dr-narodovich/"
              className="group absolute inset-x-0 bottom-0 flex items-center gap-3.5 rounded-2xl border border-line bg-cream/95 p-3 pr-4 shadow-soft-lg backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5 sm:inset-x-auto sm:gap-4 sm:left-6 sm:w-[24.5rem] lg:-bottom-8 lg:-left-8"
            >
              <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-ocean-50">
                <Image
                  src={doctorAvatar}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-serif text-base leading-6 text-ink sm:truncate sm:text-lg">
                  {doctor.name}
                </span>
                <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-ocean-600">
                  Your Roseville dentist
                </span>
                <span className="mt-1.5 flex items-center gap-1.5 text-xs text-ink-muted">
                  <Star className="size-3.5 fill-gold text-gold" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-ink">{reviewStats.rating}</strong>{" "}
                    on {reviewStats.source} ·{" "}
                    <span className="inline-block">{reviewStats.verifiedOn}</span>
                  </span>
                </span>
              </span>
              <ArrowUpRight
                className="size-4 shrink-0 max-[339px]:hidden text-ink-soft transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ocean-600"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
        <SeasonAmbience depth="front" />
      </section>

      <HomeReviewProof />
      <TeamWelcome />
      <FlagshipServices />
      <DoctorSpotlight />
      <section className="bg-background py-16 sm:py-20" aria-labelledby="home-questions">
        <FaqJsonLd path="/" questions={homeQuestions} />
        <div className="wrap max-w-4xl">
          <h2 id="home-questions" className="font-serif text-3xl font-medium text-ink sm:text-4xl">
            Questions about our Roseville dental office
          </h2>
          <div className="mt-6">
            <FaqList questions={homeQuestions} />
          </div>
        </div>
      </section>
      <VisitPanel showForm={false} />
    </>
  );
}
