"use client";

import { useSyncExternalStore } from "react";
import { ChevronDown } from "lucide-react";
import { hours } from "@/lib/site";
import { KeepTogether } from "./keep-together";

const weekday = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  timeZone: "America/Los_Angeles",
});

function subscribe(refresh: () => void) {
  const timer = window.setInterval(refresh, 60_000);
  window.addEventListener("focus", refresh);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", refresh);
  };
}

export function EmergencyOfficeHours() {
  const today = useSyncExternalStore(subscribe, () => weekday.format(new Date()), () => "");
  const regularHours = hours.find(([day]) => day === today)?.[1];

  return (
    <div className="mt-4 max-w-md text-sm leading-6 text-ink-muted">
      <details className="group">
        <summary className="flex cursor-pointer items-start gap-2 py-2.5 font-semibold text-ink">
          <span>
            <KeepTogether>
              {regularHours ? `Regular ${today} hours in Roseville: ${regularHours}` : "Regular Roseville office hours"}
            </KeepTogether>
          </span>
          <ChevronDown
            className="mt-1 size-4 text-ocean-600 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <dl className="mb-3">
          {hours.map(([day, range]) => (
            <div className="flex justify-between gap-4" key={day}>
              <dt>{day}</dt><dd>{range}</dd>
            </div>
          ))}
        </dl>
      </details>
      <p>Please call before coming in. Holiday schedules and urgent opening times can vary.</p>
    </div>
  );
}
