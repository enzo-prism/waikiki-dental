"use client";

import { useEffect, useState } from "react";
import { CalendarDays, LoaderCircle } from "lucide-react";

type Props = {
  src: string;
  phone: string;
  phoneHref: string;
  smsHref: string;
};

export function AppointmentScheduler({ src, phone, phoneHref, smsHref }: Props) {
  const [state, setState] = useState<"loading" | "slow" | "loaded">("loading");

  useEffect(() => {
    if (state !== "loading") return;
    const timer = window.setTimeout(() => {
      setState((current) => current === "loading" ? "slow" : current);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [state]);

  // The cross-origin load event cannot confirm usable appointment slots.
  // Keep help available even if Jarvis loads an error page or is still rendering.
  const loading = state === "loading";
  const Icon = loading ? LoaderCircle : CalendarDays;

  return (
    <div className="min-w-0">
      <div className="mb-4 flex min-h-20 flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-2xl border border-line bg-cream px-4 py-3 text-sm text-ink sm:min-h-16">
        <p role="status" aria-atomic="true" className="flex items-center gap-2 font-semibold [@media(scripting:none)]:hidden">
          <Icon aria-hidden="true" className={`size-5 shrink-0 text-ocean-700 ${loading ? "motion-safe:animate-spin motion-safe:[animation-iteration-count:4]" : ""}`} />
          {loading ? "Loading the scheduler…" : state === "slow" ? "Taking longer than usual?" : "Routine appointments"}
        </p>
        <p className="leading-6 text-ink-muted">
          <a className="font-semibold text-ocean-700 underline underline-offset-4" href={phoneHref}>Call {phone}</a>
          {" or "}
          <a className="font-semibold text-ocean-700 underline underline-offset-4" href={smsHref}>text us</a>
          {" to book."}
        </p>
      </div>
      <iframe
        data-jarvis-scheduler
        src={src}
        title="Book an appointment at Waikiki Dental"
        loading="eager"
        onLoad={() => setState("loaded")}
        className="block w-full min-h-[50rem] border-0 sm:min-h-[37.5rem]"
      />
    </div>
  );
}
