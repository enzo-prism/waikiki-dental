import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { AppointmentRequestForm } from "@/components/appointment-request-form";
import { AppointmentOfficeContact } from "@/components/appointment-office-contact";
import { JsonLd } from "@/components/page-templates";
import { SeasonQuiet } from "@/components/seasonal";
import { SedationContactActions } from "@/components/sedation-contact-actions";
import { createPageMetadata } from "@/lib/metadata";
import { hours, sedationContactId, site } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Request a Dental Appointment",
  description: `Request a visit at Waikiki Dental in Roseville. Our front desk will call, text or email to confirm a time. For urgent needs, call ${site.phone}.`,
  path: "/request-appointment/",
});

export default function RequestAppointmentPage() {
  return (
    <>
      <JsonLd />
      <SeasonQuiet />
      <div className="bg-surface-alt">
        <section
          id={sedationContactId}
          tabIndex={-1}
          aria-labelledby="consultation-heading"
          className="wrap hidden scroll-mt-24 pt-8 target:block"
        >
          <div className="card p-5 sm:p-8">
            <h2
              id="consultation-heading"
              className="font-serif text-3xl text-ink"
            >
              Arrange an IV sedation consultation
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-ink-muted">
              Call or text our Roseville front desk to discuss available times,
              consultation fees and what to bring.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <SedationContactActions />
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ocean-700 underline underline-offset-4">
              <Link href="/iv-sedation/#first-visit">
                What to expect at your sedation consultation
              </Link>
              <a href="#routine-booking">Request a routine visit</a>
            </div>
          </div>
        </section>
        <div
          id="routine-booking"
          className="wrap grid scroll-mt-20 gap-4 py-4 sm:max-w-2xl sm:gap-7 sm:py-10 lg:max-w-6xl lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-16 lg:gap-y-8 lg:py-12"
        >
          <div className="min-w-0 lg:pt-2">
            <p className="eyebrow">Waikiki Dental · Roseville, CA</p>
            <h1 className="mt-2 text-balance font-serif text-[min(10vw,clamp(1.75rem,8.1vw,2rem))] leading-[1.06] tracking-tight text-ink sm:mt-4 sm:text-[min(3rem,9vw)] lg:text-[min(3.75rem,5.6vw)]">
              Request an appointment
            </h1>
            <p className="mt-2 max-w-lg text-pretty leading-6 text-ink-muted sm:mt-5 sm:text-lg sm:leading-7">
              Send your request anytime. Our team will follow up during office
              hours to confirm your visit.
            </p>
            <AppointmentOfficeContact />
          </div>
          <div className="request-panel min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <AppointmentRequestForm />
            <p className="mt-4 px-1 text-center text-sm leading-5 text-ink-muted">
              Please leave out medical details. For urgent needs,{" "}
              <a
                href={site.phoneHref}
                className="font-semibold text-ocean-700 underline underline-offset-4"
              >
                call {site.phone}
              </a>
              .
            </p>
          </div>
          <div className="min-w-0 border-t border-line-strong pt-5 lg:col-start-1 lg:row-start-2">
            <p className="text-sm leading-6 text-ink-muted">
              IV sedation consultation?{" "}
              <a
                href={`#${sedationContactId}`}
                className="font-semibold text-ocean-700 underline underline-offset-4"
              >
                Call or text the front desk
              </a>
              .
            </p>
            <details className="group mt-2 text-sm text-ink-muted">
              <summary className="flex cursor-pointer list-none items-center gap-2 py-3 font-semibold text-ink">
                Office hours{" "}
                <ChevronDown
                  className="size-4 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <dl className="grid max-w-sm gap-2 pb-3">
                {hours.map(([day, range]) => (
                  <div key={day} className="flex justify-between gap-3">
                    <dt>{day}</dt>
                    <dd>{range}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <a
              href={site.mapsHref}
              className="block py-2 text-sm leading-6 text-ink-muted underline underline-offset-4"
            >
              {site.address}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
