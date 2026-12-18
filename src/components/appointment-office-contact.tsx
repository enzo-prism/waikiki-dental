import { Mail, MessageSquare, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function AppointmentOfficeContact() {
  return (
    <nav
      aria-label="Contact the front desk"
      className="mt-3 flex flex-wrap gap-1.5 lg:mt-7 lg:flex-col lg:items-start"
    >
      {[
        {
          icon: Phone,
          label: "Call",
          detail: site.phone,
          href: site.phoneHref,
        },
        {
          icon: MessageSquare,
          label: "Text",
          detail: "the office",
          href: site.smsHref,
        },
        {
          icon: Mail,
          label: "Email",
          detail: site.email,
          href: site.emailHref,
        },
      ].map(({ icon: Icon, label, detail, href }) => (
        <a
          key={label}
          href={href}
          aria-label={
            label +
            (label === "Call" ? " now at " : " us at ") +
            (label === "Email" ? site.email : site.phone)
          }
          className="group flex min-h-11 flex-1 items-center justify-center gap-1 rounded-full border border-line-strong px-1 max-[359px]:text-[13px] text-sm font-semibold text-ocean-700 hover:bg-cream lg:gap-3 lg:border-0 lg:px-0 lg:text-base lg:hover:bg-transparent"
        >
          <span className="lg:grid lg:size-10 lg:place-items-center lg:rounded-full lg:bg-cream lg:group-hover:bg-ocean-100">
            <Icon aria-hidden="true" className="size-4 lg:size-5" />
          </span>
          <span className="group-hover:underline group-hover:underline-offset-4">
            {label}
            <span className="lg:hidden">
              {label === "Call" ? " now" : " us"}
            </span>
            <span className="hidden lg:inline"> {detail}</span>
          </span>
        </a>
      ))}
    </nav>
  );
}
