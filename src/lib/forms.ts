export const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeajvpnb";
export const FORM_SUBMIT_TIMEOUT_MS = 8_000;

const FORMSPREE_PATH_RE = /^\/f\/[a-z0-9]+$/i;
const PHONE_ALLOWED_CHARACTERS = /^\s*\+?[\d\s().-]+\s*$/;

export function resolveFormspreeEndpoint(
  candidate: string | undefined,
  fallback = FORMSPREE_ENDPOINT,
) {
  const value = candidate?.trim();
  if (!value) return fallback;

  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      url.hostname !== "formspree.io" ||
      url.search ||
      url.hash ||
      !FORMSPREE_PATH_RE.test(url.pathname)
    ) {
      return fallback;
    }
    return url.toString();
  } catch {
    return fallback;
  }
}

/**
 * Returns the requested Web Storage area, or null when it is unavailable.
 * Blocked cookies/site data make the `window.sessionStorage` getter itself
 * throw a SecurityError, so the property access must sit inside the try.
 */
export function safeStorage(kind: "localStorage" | "sessionStorage"): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window[kind] ?? null;
  } catch {
    return null;
  }
}

export function isEmail(value: string) {
  const normalized = value.trim();
  return normalized.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
}

export function normalizeUsPhoneDigits(value: string): string | null {
  if (!PHONE_ALLOWED_CHARACTERS.test(value)) return null;
  let digits = value.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  return digits.length === 10 ? digits : null;
}

export function isUsPhone(value: string) {
  return normalizeUsPhoneDigits(value) !== null;
}

type ContactPayloadInput = {
  topicLabel: string;
  topicKey: string;
  name: string;
  email: string;
  phone: string;
  replyPreference: "Email" | "Phone";
  message: string;
  gotcha: string;
};

export function buildContactFormspreePayload(input: ContactPayloadInput) {
  return {
    subject: "Contact message — Waikiki Dental",
    form_type: "contact_message",
    source: "Waikiki Dental contact form",
    topic: input.topicLabel,
    topic_key: input.topicKey,
    name: input.name.trim(),
    ...(input.email.trim() ? { email: input.email.trim() } : {}),
    ...(input.phone.trim() ? { phone: input.phone.trim() } : {}),
    reply_preference: input.replyPreference,
    privacy_check: "Yes",
    message: [
      "CONTACT MESSAGE",
      "",
      `Topic: ${input.topicLabel}`,
      `Name: ${input.name.trim()}`,
      `Email: ${input.email.trim() || "Not provided"}`,
      `Phone: ${input.phone.trim() || "Not provided"}`,
      `Preferred reply: ${input.replyPreference}`,
      "",
      input.message.trim(),
    ].join("\n"),
    _gotcha: input.gotcha,
  };
}

export function formNetworkError(status: number) {
  if (status === 429) {
    return "Too many messages were sent just now. Please wait a moment and try again, or call the office.";
  }
  return "We couldn’t send your message. Please try again, or call or email the office directly.";
}

/**
 * HTTP 200 is not enough: Formspree can still return `{ ok: false }`.
 * Missing `ok` is accepted so a well-formed 200 is not dropped.
 */
export function isAcceptedFormspreeSuccess(
  response: { ok: boolean },
  body: unknown,
) {
  if (!response.ok) return false;
  if (body && typeof body === "object" && "ok" in body) {
    return body.ok !== false;
  }
  return true;
}

export type FormspreeSubmitResult = {
  response: Response;
  body: unknown;
};

function abortError(signal: AbortSignal) {
  return signal.reason instanceof Error
    ? signal.reason
    : new DOMException("The operation was aborted.", "AbortError");
}

/**
 * JSON parse stays on the same abort signal as fetch. A 200 whose body
 * stalls or is unreadable resolves as `body: null` instead of hanging
 * after the timeout is cleared.
 */
async function readJsonUntilAbort(response: Response, signal: AbortSignal) {
  if (signal.aborted) return null;

  let onAbort: (() => void) | undefined;
  try {
    return await Promise.race([
      response.json(),
      new Promise<never>((_resolve, reject) => {
        onAbort = () => reject(abortError(signal));
        signal.addEventListener("abort", onAbort, { once: true });
      }),
    ]);
  } catch {
    return null;
  } finally {
    if (onAbort) signal.removeEventListener("abort", onAbort);
  }
}

export async function submitFormspree(
  payload: Record<string, unknown>,
  endpoint = FORMSPREE_ENDPOINT,
  timeoutMs = FORM_SUBMIT_TIMEOUT_MS,
): Promise<FormspreeSubmitResult> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(resolveFormspreeEndpoint(endpoint), {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const body = await readJsonUntilAbort(response, controller.signal);
    return { response, body };
  } finally {
    window.clearTimeout(timeout);
  }
}

export type AppointmentReply = "Call" | "Text" | "Email";

export function buildAppointmentFormspreePayload(input: {
  name: string;
  reply: AppointmentReply;
  contact: string;
  day: string;
  time: string;
}) {
  const contact = input.contact.trim();
  const name = input.name.trim();
  return {
    subject: "Appointment request — Waikiki Dental",
    form_type: "appointment_request",
    source: "Waikiki Dental appointment request",
    name,
    ...(input.reply === "Email" ? { email: contact } : { phone: contact }),
    reply_preference: input.reply,
    preferred_day: input.day,
    preferred_time: input.time,
    contact_consent: "Yes",
    message: [
      "APPOINTMENT REQUEST — awaiting office confirmation",
      `Name: ${name}`,
      `Reply by: ${input.reply} — ${contact}`,
      `Preferred visit: ${input.day}, ${input.time}`,
      "Please contact the patient to agree on a date and time.",
    ].join("\n"),
    _gotcha: "",
  };
}
