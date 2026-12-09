import Link from "next/link";
import { SedationContactActions } from "@/components/sedation-contact-actions";
import { sedationContactId, site } from "@/lib/site";
import type { Metadata } from "next";
import { AppointmentScheduler } from "@/components/appointment-scheduler";
import { AppointmentOfficeContact } from "@/components/appointment-office-contact";
import { JarvisBookingTracker } from "@/components/jarvis-booking-tracker";
import { JsonLd } from "@/components/page-templates";
import { createPageMetadata } from "@/lib/metadata";
import { SeasonQuiet } from "@/components/seasonal";

const description =
  "Book a routine dental visit online at Waikiki Dental in Roseville. For an IV sedation consultation, call or text our front desk at (916) 772-6248.";

const jarvisScheduleSrc =
  "https://schedule.jarvisanalytics.com/frame?eoid=9251&elid=9000000000335";

export const metadata: Metadata = createPageMetadata({
  title: "Request a Dental Appointment",
  description,
  path: "/request-appointment/",
});

export default function RequestAppointmentPage() {
  return (
    <>
      <JsonLd />
      <JarvisBookingTracker />
      <SeasonQuiet />
      <section className="overflow-x-clip bg-surface-alt">
        <h1 className="sr-only">Request a dental appointment</h1>
        <section id={sedationContactId} tabIndex={-1} aria-labelledby="consultation-heading" className="peer wrap-wide hidden scroll-mt-24 py-10 target:block">
          <h2 id="consultation-heading" className="font-serif text-3xl text-ink">Arrange an IV sedation consultation</h2>
          <p className="mt-4 max-w-xl leading-7 text-ink-muted">
            Call or text our Roseville front desk and let us know you would like
            an IV sedation consultation. Ask about available times, whether the first visit has a fee and what to bring.
          </p>
          <Link href="/iv-sedation/#first-visit" className="mt-3 inline-block underline underline-offset-4">What to expect at your sedation consultation</Link>
          <div className="mt-6 flex flex-wrap gap-3"><SedationContactActions /></div>
          <a href="#routine-booking" className="mt-5 inline-block underline underline-offset-4">Book a routine visit online</a>
        </section>
        <p className="wrap-wide pt-6 text-ink-muted peer-target:hidden">
          Booking an IV sedation consultation?{" "}
          <a href={`#${sedationContactId}`} className="font-semibold text-ocean-700 underline underline-offset-4">
            Call or text the front desk
          </a>. Use the online scheduler below for routine visits.
        </p>
        <div id="routine-booking" className="wrap-wide scroll-mt-24 grid gap-8 py-6 sm:py-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.65fr)] lg:items-start lg:gap-10 lg:py-10">
          <AppointmentScheduler
            src={jarvisScheduleSrc}
            phone={site.phone}
            phoneHref={site.phoneHref}
            smsHref={site.smsHref}
          />
          <AppointmentOfficeContact />
        </div>
      </section>
    </>
  );
}
