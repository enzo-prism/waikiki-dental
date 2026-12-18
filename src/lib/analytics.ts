import { track } from "@vercel/analytics";
import type { BeforeSendEvent } from "@vercel/analytics/next";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Named conversion clicks only. Never attach phone, email, or other PII.
 * Sent from every `tel:` and `mailto:` link on the site (header, mobile bar,
 * heroes, footer, appointment page) by `ContactClickTracker`.
 */
export const ANALYTICS_EVENTS = {
  phoneClick: "Phone Click",
  smsClick: "SMS Click",
  emailClick: "Email Click",
  generateLead: "generate_lead",
  schedulerLinkClick: "scheduler_link_click",
  requestView: "appointment_request_view",
  requestStart: "appointment_request_start",
  requestError: "appointment_request_error",
  requestSent: "appointment_request_sent",
} as const;

export const GENERATE_LEAD_FORM_TYPES = {
  contact: "contact",
  appointment_request: "appointment_request",
} as const;

export type GenerateLeadFormType =
  (typeof GENERATE_LEAD_FORM_TYPES)[keyof typeof GENERATE_LEAD_FORM_TYPES];

export type AllowedAnalyticsEvent =
  (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

/**
 * GA4 names for the same clicks. GA4 event names may only use letters,
 * digits, and underscores, so Vercel's display names are not reused. Mark
 * both as Key Events in the GA4 property to count them as conversions.
 */
export const GOOGLE_ANALYTICS_EVENT_NAMES: Record<AllowedAnalyticsEvent, string> = {
  "Phone Click": "phone_click",
  "SMS Click": "sms_click",
  "Email Click": "email_click",
  generate_lead: "generate_lead",
  scheduler_link_click: "scheduler_link_click",
  appointment_request_view: "appointment_request_view",
  appointment_request_start: "appointment_request_start",
  appointment_request_error: "appointment_request_error",
  appointment_request_sent: "appointment_request_sent",
};

const allowedAnalyticsEvents = new Set<string>(Object.values(ANALYTICS_EVENTS));

export function isAllowedAnalyticsEvent(
  name: string,
): name is AllowedAnalyticsEvent {
  return allowedAnalyticsEvents.has(name);
}

/**
 * Forwards an allowlisted click to Vercel Analytics `track` and to `gtag`
 * when GA is present. The event name is the only payload.
 */
export function trackAllowedEvent(name: string) {
  if (!isAllowedAnalyticsEvent(name)) return false;
  if (typeof window !== "undefined" && window.location &&
      !sanitizeAnalyticsPath(window.location.pathname)) return false;
  try {
    track(name);
  } catch {
    // Script may be absent on local or when Web Analytics is off.
  }
  try {
    if (typeof window !== "undefined") {
      window.gtag?.("event", GOOGLE_ANALYTICS_EVENT_NAMES[name]);
    }
  } catch {
    // A blocked tag must not interrupt a form, retry or navigation.
    return false;
  }
  return true;
}

/** The conversion a link's href represents: a call or an email, else null. */
export function contactLinkEvent(
  href: string | null | undefined,
): AllowedAnalyticsEvent | null {
  const value = href?.trim().toLowerCase() ?? "";
  if (value.startsWith("sms:")) return ANALYTICS_EVENTS.smsClick;
  if (value.startsWith("tel:")) return ANALYTICS_EVENTS.phoneClick;
  if (value.startsWith("mailto:")) return ANALYTICS_EVENTS.emailClick;
  return null;
}

type ClosestCapable = {
  closest: (selector: string) => { getAttribute: (name: string) => string | null } | null;
};

/**
 * Document-level click handler body: finds the clicked link, and if it is a
 * `tel:` or `mailto:` link, records the matching conversion (name only).
 */
export function trackContactLinkClick(target: EventTarget | null) {
  const element = target as Partial<ClosestCapable> | null;
  if (typeof element?.closest !== "function") return null;
  const link = element.closest("a[href]");
  const name = contactLinkEvent(link?.getAttribute("href"));
  if (!name) {
    trackSchedulerLinkClick(link?.getAttribute("href"));
    return null;
  }
  trackAllowedEvent(name);
  return name;
}

/**
 * GA4 recommended lead event for a successful Formspree response.
 * Only `form_type` and the grouped `page_path` are sent — never name, email,
 * phone, message, topic, or attribution fields.
 */
export function trackGenerateLead(formType: GenerateLeadFormType) {
  switch (formType) {
    case GENERATE_LEAD_FORM_TYPES.contact:
    case GENERATE_LEAD_FORM_TYPES.appointment_request:
      break;
    default: {
      const _exhaustive: never = formType;
      void _exhaustive;
      return false;
    }
  }

  if (typeof window === "undefined") return false;

  const pagePath = sanitizeAnalyticsPath(window.location.pathname);
  if (!pagePath) return false;

  const params = {
    form_type: formType,
    page_path: pagePath,
  };

  try {
    track(ANALYTICS_EVENTS.generateLead);
  } catch {
    // Script may be absent on local or when Web Analytics is off.
  }

  // A non-key milestone lets GA4 reports distinguish the appointment subset
  // even when form_type is not registered. Only generate_lead counts a lead.
  if (formType === GENERATE_LEAD_FORM_TYPES.appointment_request) {
    trackAllowedEvent(ANALYTICS_EVENTS.requestSent);
  }
  window.gtag?.("event", ANALYTICS_EVENTS.generateLead, params);
  return true;
}

const PRACTICE_PATHS = new Set([
  "/dr-narodovich",
  "/michael-narodovich-dmd",
  "/new-patients",
  "/roseville-dental-care",
  "/waikiki-dental-roseville",
  "/granite-bay-dentist",
  "/rocklin-dentist",
  "/lincoln-dentist",
  "/sun-city-roseville-dentist",
  "/west-roseville-dentist",
  "/folsom-sedation-dentist",
  "/citrus-heights-dentist",
  "/loomis-dentist",
  "/el-dorado-hills-dentist",
  "/auburn-sedation-dentist",
]);

function normalizedPathname(pathname: string) {
  if (pathname === "/") return pathname;
  return pathname.replace(/\/+$/, "") || "/";
}

export function sanitizeAnalyticsPath(pathname: string) {
  const normalized = normalizedPathname(pathname);

  if (normalized === "/privacy-practices") return null;
  if (normalized === "/") return "/";
  if (
    normalized === "/request-appointment" ||
    normalized === "/contact-waikiki-dental"
  ) {
    return "/conversion";
  }
  if (normalized === "/patient-testimonials") return "/reviews";
  if (PRACTICE_PATHS.has(normalized)) return "/practice";
  if (
    normalized === "/guides" ||
    normalized.startsWith("/guides/") ||
    normalized === "/tools" ||
    normalized.startsWith("/tools/") ||
    normalized.startsWith("/dental-blog/")
  ) {
    return "/education";
  }
  return "/services";
}

/**
 * Keeps Vercel Web Analytics useful without retaining query strings, service
 * interests, or an exact appointment path. Never add form values, treatment
 * reasons, contact details, or attribution parameters to this event.
 */
export function sanitizeVercelAnalyticsEvent(
  event: BeforeSendEvent,
): BeforeSendEvent | null {
  try {
    const isAbsolute = /^https?:\/\//i.test(event.url);
    const url = new URL(event.url, "https://analytics.invalid");
    const path = sanitizeAnalyticsPath(url.pathname);

    if (!path) return null;

    return {
      ...event,
      url: isAbsolute ? `${url.origin}${path}` : path,
    };
  } catch {
    return null;
  }
}

/** Counts a request page link click without sending its URL or query. */
export function trackSchedulerLinkClick(href: string | null | undefined) {
  if (!href || typeof window === "undefined") return false;
  try {
    const target = new URL(href, window.location.href);
    if (
      target.origin !== window.location.origin ||
      (target.hash && target.hash !== "#routine-booking") ||
      target.pathname.replace(/\/+$/, "") !== "/request-appointment" ||
      window.location.pathname.replace(/\/+$/, "") === "/request-appointment"
    ) return false;
  } catch {
    return false;
  }
  return trackAllowedEvent(ANALYTICS_EVENTS.schedulerLinkClick);
}
