import PrismSignature from "./PrismSignature";
import Link from "next/link";
import {
  CalendarCheck,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { emergency, hours, navItems, scheduleHref, site } from "@/lib/site";
import { BrandLogo, Hibiscus } from "./brand";
import { KeepTogether } from "./keep-together";
import { SeasonalFooterGreeting } from "./seasonal";
import { DesktopNav, MobileMenu } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 print:static border-b border-line bg-cream/[0.97] backdrop-blur-xl">
      <nav
        aria-label="Primary"
        className="wrap-wide flex items-center justify-between gap-6 py-3.5"
      >
        <Link
          href="/"
          className="flex min-w-0 items-center"
          aria-label="Waikiki Dental — home"
        >
          <BrandLogo priority className="h-auto w-56 sm:w-[15.75rem] lg:w-56 xl:w-[15.75rem]" />
        </Link>

        <DesktopNav />

        <div className="flex items-center gap-3">
          <Link
            href={emergency.href}
            className="hidden items-center gap-1.5 text-sm font-medium text-sunset-700 transition hover:text-sunset-600 xl:inline-flex"
          >
            <HeartPulse className="size-3.5" aria-hidden="true" />
            Emergency
          </Link>
          <Link
            href={scheduleHref}
            className="hidden btn btn-sunset btn-sm whitespace-nowrap lg:inline-flex"
          >
            <CalendarCheck className="size-4" aria-hidden="true" />
            Request Appointment
          </Link>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-deep text-cream/75 wrap-anywhere">
      <SeasonalFooterGreeting />
      <section className="wrap-wide grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.85fr_1fr_max-content] lg:gap-x-8 xl:gap-x-12">
        <div>
          <Link
            href="/"
            className="group inline-flex max-w-full flex-col gap-4 rounded-[1.75rem] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ocean-300 focus-visible:ring-offset-4 focus-visible:ring-offset-deep"
            aria-label="Waikiki Dental — home"
          >
            <span className="inline-flex w-full max-w-[17rem] rounded-[1.75rem] border border-cream/14 bg-gradient-to-br from-cream via-cream to-ocean-50 px-5 py-4 shadow-[0_20px_50px_rgba(2,13,34,0.28)] transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_24px_60px_rgba(2,13,34,0.34)] motion-reduce:transform-none motion-reduce:transition-none">
              <BrandLogo className="h-auto w-full" />
            </span>
            <span className="inline-flex items-center gap-3.5 pl-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-ocean-200">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-sunset-400 shadow-[0_0_0_6px_rgba(255,255,255,0.05)]"
              />
              Roseville, CA
            </span>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-cream/70">
            Monitored IV sedation, dental implants, and unhurried dental care
            from Dr. Narodovich in Roseville.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={scheduleHref} className="btn btn-sunset btn-sm">
              <CalendarCheck className="size-4" aria-hidden="true" />
              Request Appointment
            </Link>
            <a href={site.phoneHref} className="btn btn-ghost-light btn-sm">
              <Phone className="size-4" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
        </div>

        <nav aria-labelledby="footer-explore-heading">
          <p
            id="footer-explore-heading"
            className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ocean-300"
          >
            Explore
          </p>
          <ul className="mt-5 grid gap-x-4 gap-y-1 text-sm min-[360px]:max-sm:grid-cols-2 md:max-lg:grid-cols-2 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center lg:[&_a]:min-h-7">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-cream/75 transition hover:text-cream"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li><Link href="/waikiki-dental-roseville/" className="text-cream/75 transition hover:text-cream">Our Roseville office</Link></li>
            <li><Link href="/oral-sedation/" className="text-cream/75 transition hover:text-cream">Oral conscious sedation</Link></li>
            <li><Link href="/orthodontics/" className="text-cream/75 transition hover:text-cream">Orthodontic options</Link></li>
            <li><Link href="/guides/" className="text-cream/75 transition hover:text-cream">Patient guides</Link></li>
            <li><Link href="/tools/" className="text-cream/75 transition hover:text-cream">Planning tools</Link></li>
            <li>
              <Link
                href={scheduleHref}
                className="text-cream/75 transition hover:text-cream"
              >
                Request an appointment
              </Link>
            </li>
            <li>
              <Link
                href={emergency.href}
                className="inline-flex items-center gap-2 text-cream/75 transition hover:text-cream"
              >
                <HeartPulse className="size-3.5 text-sunset-300" aria-hidden="true" />
                {emergency.label}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ocean-300">
            Visit
          </p>
          <address className="mt-5 not-italic text-sm leading-7 text-cream/75">
            <a href={site.mapsHref} className="transition hover:text-cream">
              <KeepTogether>{site.address}</KeepTogether>
            </a>
            <br />
            <a href={site.emailHref} className="transition hover:text-cream">
              {site.email}
            </a>
          </address>
          <div className="mt-5 grid gap-1 text-sm [&_a]:min-h-11 lg:[&_a]:min-h-7">
            <a
              href={site.mapsHref}
              className="inline-flex items-center gap-2 text-cream/75 transition hover:text-cream"
            >
              <MapPin className="size-4 text-sunset-300" aria-hidden="true" />
              Directions
            </a>
            <a
              href={site.emailHref}
              className="inline-flex items-center gap-2 text-cream/75 transition hover:text-cream"
            >
              <Mail className="size-4 text-ocean-300" aria-hidden="true" />
              Email the office
            </a>
          </div>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-ocean-300">
            Areas served
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-cream/75 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center lg:[&_a]:min-h-7">
            <li><Link href="/west-roseville-dentist/" className="transition hover:text-cream">West Roseville</Link></li>
            <li><Link href="/sun-city-roseville-dentist/" className="transition hover:text-cream">Sun City</Link></li>
            <li><Link href="/granite-bay-dentist/" className="transition hover:text-cream">Granite Bay</Link></li>
            <li><Link href="/rocklin-dentist/" className="transition hover:text-cream">Rocklin</Link></li>
            <li><Link href="/lincoln-dentist/" className="transition hover:text-cream">Lincoln</Link></li>
            <li><Link href="/folsom-sedation-dentist/" className="transition hover:text-cream">Folsom</Link></li>
            <li><Link href="/citrus-heights-dentist/" className="transition hover:text-cream">Citrus Heights</Link></li>
            <li><Link href="/loomis-dentist/" className="transition hover:text-cream">Loomis</Link></li>
            <li><Link href="/el-dorado-hills-dentist/" className="transition hover:text-cream">El Dorado Hills</Link></li>
            <li><Link href="/auburn-sedation-dentist/" className="transition hover:text-cream">Auburn</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ocean-300">
            Hours
          </p>
          <dl className="mt-5 grid gap-1 text-sm [&_a]:min-h-11 lg:[&_a]:min-h-7">
            {hours.map(([day, time]) => {
              const closed = time === "Closed";
              return (
                <div key={day} className="flex justify-between gap-4">
                  <dt className="text-cream/60">{day}</dt>
                  <dd
                    className={
                      closed ? "text-cream/55" : "font-medium text-cream/90"
                    }
                  >
                    {time}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <div className="border-t border-cream/10">
        <div className="wrap-wide flex flex-col gap-3 py-6 text-xs text-cream/65 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2">
            <Hibiscus size={14} className="text-sunset-400" />
            © {new Date().getFullYear()} Waikiki Dental. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
            <Link
              href="/contact-waikiki-dental/"
              className="transition hover:text-cream"
            >
              Contact
            </Link>
            <Link href="/new-patients/" className="transition hover:text-cream">
              New Patients
            </Link>
            <Link
              href="/privacy-practices/"
              className="transition hover:text-cream"
            >
              Privacy Practices
            </Link>
          </div>
        </div>
        <PrismSignature />
      </div>
    </footer>
  );
}
