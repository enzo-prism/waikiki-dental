"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  Check,
  ChevronDown,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { Honeypot } from "@/components/forms/privacy-note";
import { RequestSuccess } from "@/components/forms/request-success";
import { ANALYTICS_EVENTS, trackAllowedEvent, trackGenerateLead } from "@/lib/analytics";
import {
  buildAppointmentFormspreePayload,
  isAcceptedFormspreeSuccess,
  isEmail,
  isUsPhone,
  submitFormspree,
  type AppointmentReply,
} from "@/lib/forms";
import { hours, site } from "@/lib/site";

const methods = [
  { label: "Call", icon: Phone },
  { label: "Text", icon: MessageSquare },
  { label: "Email", icon: Mail },
] as const;
const days = [
  "Any day",
  ...hours.filter(([, range]) => range !== "Closed").map(([day]) => day),
];
const times = ["Any time", "Morning", "Afternoon"];

function Preference({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="grid min-w-0 gap-1.5">
      <span className="sr-only">Preferred {label}</span>
      <span className="relative">
        <select
          name={label}
          className="field min-w-0 appearance-none pr-7 pl-2.5 font-normal"
        >
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-ocean-700"
        />
      </span>
    </label>
  );
}

// Disable native submission until the JSON handler is available.
const subscribe = () => () => {};
export function AppointmentRequestForm() {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [reply, setReply] = useState<AppointmentReply>("Call");
  const [details, setDetails] = useState({ phone: "", email: "" });
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"ready" | "sending" | "sent">("ready");
  const busy = useRef(false);
  const started = useRef(false);
  function recordStart() {
    if (started.current) return;
    started.current = true;
    trackAllowedEvent(ANALYTICS_EVENTS.requestStart);
  }
  const nameInput = useRef<HTMLInputElement>(null);
  const resetFocus = useRef(false);
  const alert = useRef<HTMLDivElement>(null);
  const email = reply === "Email";
  const action = reply.toLowerCase();

  useEffect(() => {
    if (status === "ready" && resetFocus.current) {
      resetFocus.current = false;
      nameInput.current?.focus();
    }
    if (error) alert.current?.focus();
  }, [status, error]);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || status !== "ready") return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const contactKey = email ? "email" : "phone";
    const contact = value(contactKey);
    const invalid = (key: string, message: string) => {
      const field = form.elements.namedItem(key) as HTMLInputElement;
      field.setCustomValidity(message);
      field.reportValidity();
    };
    if (!value("name")) return invalid("name", "Please enter your name.");
    if (email && !isEmail(contact))
      return invalid("email", "Enter an email address like name@example.com.");
    if (!email && !isUsPhone(contact))
      return invalid("phone", "Enter a 10-digit US phone number.");
    if (value("_gotcha")) {
      setError("Please reload the page or call the office to request a visit.");
      return;
    }

    recordStart();
    setError("");
    busy.current = true;
    setStatus("sending");
    try {
      const { response, body } = await submitFormspree(
        buildAppointmentFormspreePayload({
          name: value("name"),
          reply,
          contact,
          day: value("day"),
          time: value("time"),
        }),
      );
      if (!isAcceptedFormspreeSuccess(response, body)) {
        trackAllowedEvent(ANALYTICS_EVENTS.requestError);
        setError(
          response.status === 429
            ? "Please wait a moment before trying again."
            : "We couldn’t confirm your request. Please try again or contact us directly.",
        );
        setStatus("ready");
        return;
      }
      setStatus("sent");
      try {
        trackGenerateLead("appointment_request");
      } catch {
        // Analytics must never turn a successful request into a retry.
      }
    } catch {
      trackAllowedEvent(ANALYTICS_EVENTS.requestError);
      setError(
        "We couldn’t confirm delivery. Check your connection or contact us directly.",
      );
      setStatus("ready");
    } finally {
      busy.current = false;
    }
  }

  if (status === "sent") {
    return (
      <RequestSuccess
        title="Request sent"
        body={`Our Roseville team will review your request and ${action} you during office hours to arrange a time. Your visit is pending until we confirm it with you.`}
        recap={[]}
        resetLabel="Request another appointment"
        onReset={() => {
          started.current = false;
          setReply("Call");
          setDetails({ phone: "", email: "" });
          resetFocus.current = true;
          setStatus("ready");
        }}
      />
    );
  }

  return (
    <form
      method="post"
      aria-label="Request an appointment"
      onSubmit={send}
      onChange={(event) => {
        if (event.target.getAttribute("name") !== "_gotcha") recordStart();
      }}
      aria-busy={status === "sending"}
      className="rounded-3xl border border-line bg-cream p-4 shadow-soft min-[375px]:p-5 sm:p-8"
    >
      <noscript>
        Please enable JavaScript to send a request, or call or email our office.
      </noscript>
      <fieldset
        disabled={!hydrated || status !== "ready"}
        className="grid min-w-0 gap-4 sm:gap-5 text-sm font-semibold text-ink"
      >
        <label className="grid min-w-0 gap-2">
          Your name
          <input
            ref={nameInput}
            className="field scroll-mt-28 font-normal"
            name="name"
            autoComplete="name"
            placeholder="First and last name"
            required
            maxLength={120}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
          />
        </label>
        <fieldset className="min-w-0">
          <legend>How should we reach you?</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {methods.map(({ label, icon: Icon }) => (
              <label
                key={label}
                className="relative flex min-h-12 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-line transition-colors hover:border-ocean-400 has-checked:border-ocean-600 has-checked:bg-ocean-50 has-checked:text-ocean-700 has-checked:ring-1 has-checked:ring-ocean-600 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 max-[360px]:flex-col max-[360px]:gap-1 max-[360px]:py-2"
              >
                <input
                  type="radio"
                  name="reply"
                  value={label}
                  checked={reply === label}
                  onChange={() => setReply(label)}
                  className="sr-only"
                />
                {reply === label ? (
                  <Check aria-hidden="true" className="size-4" />
                ) : (
                  <Icon aria-hidden="true" className="size-4" />
                )}
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="grid min-w-0 gap-2">
          {email
            ? "Email address"
            : reply === "Text"
              ? "Mobile number"
              : "Phone number"}
          <input
            key={email ? "email" : "phone"}
            className="field scroll-mt-28 font-normal"
            required
            value={email ? details.email : details.phone}
            onChange={(event) =>
              setDetails({
                ...details,
                [email ? "email" : "phone"]: event.target.value,
              })
            }
            name={email ? "email" : "phone"}
            type={email ? "email" : "tel"}
            autoComplete={email ? "email" : "tel"}
            placeholder={email ? "you@example.com" : "(916) 555-0123"}
            maxLength={email ? 254 : 32}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
          />
        </label>
        <fieldset className="min-w-0">
          <legend>
            Preferred visit time{" "}
            <span className="font-normal text-ink-muted">(optional)</span>
          </legend>
          <div className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.8rem),1fr))] gap-2">
            <Preference label="day" options={days} />
            <Preference label="time" options={times} />
          </div>
        </fieldset>
        <Honeypot value={company} onChange={setCompany} />
        <label className="flex min-h-11 cursor-pointer items-start gap-2.5 font-normal leading-5 text-ink-muted">
          <input
            name="consent"
            type="checkbox"
            required
            key={reply}
            className="size-5 shrink-0 scroll-mt-28 accent-ocean-600"
          />
          <span>
            The office may {action} me about this request.
            {reply === "Text" && " Message and data rates may apply."}
          </span>
        </label>
        {error && (
          <div
            role="alert"
            ref={alert}
            tabIndex={-1}
            className="scroll-mt-28 rounded-xl bg-sunset-50 p-4 leading-6 text-sunset-700"
          >
            {error}{" "}
            <a className="underline" href={site.phoneHref}>
              Call {site.phone}
            </a>{" "}
            or{" "}
            <a className="underline" href={site.emailHref}>
              email us
            </a>
            .
          </div>
        )}
        <button
          type="submit"
          className="btn btn-sunset min-h-13 w-full px-3 py-3 disabled:cursor-wait"
        >
          {status === "sending" ? (
            <Loader2
              aria-hidden="true"
              className="size-4 motion-safe:animate-spin"
            />
          ) : (
            <Send aria-hidden="true" className="size-4" />
          )}
          {status === "sending" ? "Sending…" : "Send appointment request"}
        </button>
      </fieldset>
    </form>
  );
}
