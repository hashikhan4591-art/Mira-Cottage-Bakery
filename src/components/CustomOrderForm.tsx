import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Mail, Send } from "lucide-react";
import { site } from "@/content/site";
import { findMenuItem, isAvailable, priceLine } from "@/content/menu";
import { useOrder } from "@/lib/order";
import { useRouter } from "@/lib/router";
import {
  buildCustomOrderSummary,
  buildMailto,
  copyText,
  formatDateLabel,
  isValidEmail,
  isValidISODate,
  postToEndpoint,
  prefersReducedMotion,
  todayISO,
  type CustomOrderData,
} from "@/lib/helpers";
import { cn } from "@/utils/cn";

type Status = "form" | "sending" | "ready" | "sent" | "error";

const EMPTY: CustomOrderData = {
  occasion: "",
  wants: [],
  date: "",
  servings: "",
  budget: "",
  description: "",
  dietary: "",
  name: "",
  email: "",
  phone: "",
  referral: "",
  consent: false,
};

/** Reads optional ?occasion=…&want=… pre-fills from the address (e.g. from a cake item). */
function makeInitial(query: URLSearchParams): CustomOrderData {
  const occasion = query.get("occasion") ?? "";
  const allowedOccasions = site.custom.form.occasions as readonly string[];
  const allowedWants = site.custom.form.wants as readonly string[];
  const want = query.get("want") ?? "";
  return {
    ...EMPTY,
    occasion: allowedOccasions.includes(occasion) ? occasion : "",
    wants: allowedWants.filter((option) => option === want),
  };
}

function validateStep(step: number, data: CustomOrderData): Record<string, string> {
  const found: Record<string, string> = {};
  if (step === 1) {
    if (!data.occasion) found.occasion = "Please choose an occasion.";
    if (!data.date) found.date = "Please choose a preferred date.";
    else if (!isValidISODate(data.date)) found.date = "That date doesn't look right.";
    else if (data.date < todayISO()) found.date = "Please choose today or a later date.";
    if (data.servings.trim() && !/^\d{1,4}$/.test(data.servings.trim())) {
      found.servings = "Please use a whole number.";
    }
  }
  if (step === 2) {
    if (data.description.trim().length < 10) {
      found.description = "A sentence or two is plenty — tell us what you have in mind.";
    }
  }
  if (step === 3) {
    if (!data.name.trim()) found.name = "Please add your name.";
    if (!data.email.trim()) found.email = "Please add an email so Mira can reply.";
    else if (!isValidEmail(data.email)) found.email = "That email doesn't look quite right.";
    if (!data.consent) found.consent = "Please tick the box so we know you understand this is a request.";
  }
  return found;
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-cocoa/70">
        {label}
      </dt>
      <dd className="mt-1 break-words text-[0.92rem] leading-[1.55] text-cocoa">{value}</dd>
    </div>
  );
}

/**
 * Three-step custom-order inquiry.
 *
 * Without a configured endpoint it prepares a copyable / emailable summary
 * (never claiming the message was sent). Set `site.forms.customOrderEndpoint`
 * to a real form backend to switch to a direct JSON POST.
 */
export default function CustomOrderForm() {
  const { route } = useRouter();
  const query = route.query;
  const { lines, clear } = useOrder();
  const [data, setData] = useState<CustomOrderData>(() => makeInitial(query));
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("form");
  const [finalSummary, setFinalSummary] = useState("");
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const statusHeadingRef = useRef<HTMLHeadingElement>(null);

  const f = site.custom.form;
  const totalSteps = f.steps.length;

  const basketRows = lines.flatMap((line) => {
    const item = findMenuItem(line.id);
    return item && isAvailable(item) ? [{ item, qty: line.qty }] : [];
  });

  useEffect(() => {
    if (status === "ready" || status === "sent" || status === "error") {
      statusHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  useEffect(() => {
    if (!Object.keys(errors).length) return;
    const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    first?.focus({ preventScroll: false });
  }, [errors]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  function updateField<K extends keyof CustomOrderData>(key: K, value: CustomOrderData[K]) {
    setData((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!(key in previous)) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }

  function goToStep(next: number) {
    setStep(next);
    window.requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
      stepHeadingRef.current?.focus({ preventScroll: true });
    });
  }

  function goNext() {
    const found = validateStep(step, data);
    setErrors(found);
    if (Object.keys(found).length) return;
    goToStep(Math.min(step + 1, totalSteps));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < totalSteps) {
      goNext();
      return;
    }
    const found = validateStep(3, data);
    setErrors(found);
    if (Object.keys(found).length) return;

    const summary = buildCustomOrderSummary(data, lines);
    setFinalSummary(summary);
    setCopied(false);

    const endpoint: string = site.forms.customOrderEndpoint;
    if (endpoint) {
      setStatus("sending");
      const ok = await postToEndpoint(endpoint, {
        type: "custom-order",
        ...data,
        items: basketRows.map(({ item, qty }) => ({
          id: item.id,
          name: item.name,
          price: priceLine(item),
          qty,
        })),
        summary,
      });
      setStatus(ok ? "sent" : "error");
    } else {
      setStatus("ready");
    }
  }

  function startAnother() {
    setData(makeInitial(new URLSearchParams()));
    setStep(1);
    setErrors({});
    setStatus("form");
    setFinalSummary("");
    setCopied(false);
    clear();
    window.requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
      stepHeadingRef.current?.focus({ preventScroll: true });
    });
  }

  async function handleCopy() {
    setCopied(await copyText(finalSummary));
  }

  const mailHref = buildMailto(
    site.custom.email.subject,
    `${site.custom.email.intro}\n\n${finalSummary}\n\n${site.custom.email.outro}`,
  );

  const showingPanel = status === "ready" || status === "sent" || status === "error";

  return (
    <div
      ref={formRef}
      className="scroll-mt-32 border border-line bg-cream p-5 shadow-[0_36px_70px_-52px_rgba(36,22,15,0.45)] sm:p-8 lg:p-10"
    >
      <p className="eyebrow text-clay">{f.eyebrow}</p>
      <h2
        id="request-title"
        ref={stepHeadingRef}
        tabIndex={-1}
        className="display mt-5 text-[1.95rem] leading-[1.02] outline-none sm:text-[2.3rem]"
      >
        {f.title}
      </h2>
      <p className="mt-3 max-w-[40rem] text-[0.95rem] leading-[1.72] text-cocoa">{f.intro}</p>

      {!showingPanel && (
        <>
          <p className="mb-4 mt-8 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-clay sm:hidden">
            Step {step} of {totalSteps} — {f.steps[step - 1]}
          </p>
          <ol className="flex items-center gap-2 sm:gap-3" aria-label="Request progress">
            {f.steps.map((label, index) => {
              const number = index + 1;
              const current = number === step;
              const done = number < step;
              return (
                <li key={label} className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
                  {done ? (
                    <button
                      type="button"
                      onClick={() => goToStep(number)}
                      aria-label={`Step ${number}: ${label} — go back`}
                      className="flex min-w-0 items-center gap-2 text-left sm:gap-3"
                    >
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink bg-ink text-[0.7rem] font-semibold text-cream">
                        <Check className="h-3.5 w-3.5" strokeWidth={2} />
                      </span>
                      <span className="hidden truncate text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-cocoa sm:inline">
                        {label}
                      </span>
                    </button>
                  ) : (
                    <span
                      className="flex min-w-0 items-center gap-2 sm:gap-3"
                      aria-current={current ? "step" : undefined}
                    >
                      <span
                        className={cn(
                          "grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[0.7rem] font-semibold tabular-nums",
                          current
                            ? "border-clay bg-clay text-cream"
                            : "border-line text-cocoa/55",
                        )}
                      >
                        {number}
                      </span>
                      <span
                        className={cn(
                          "hidden truncate text-[0.66rem] font-semibold uppercase tracking-[0.14em] sm:inline",
                          current ? "text-ink" : "text-cocoa/50",
                        )}
                      >
                        {label}
                      </span>
                    </span>
                  )}
                  {index < totalSteps - 1 && (
                    <span aria-hidden="true" className="hidden h-px flex-1 bg-line sm:block" />
                  )}
                </li>
              );
            })}
          </ol>
          <p className="sr-only" aria-live="polite">
            Step {step} of {totalSteps}: {f.steps[step - 1]}
          </p>
        </>
      )}

      {showingPanel ? (
        <div className="anim-fade-up mt-8">
          <span
            className={cn(
              "grid h-12 w-12 place-items-center rounded-full",
              status === "error" ? "bg-clay text-cream" : "bg-espresso text-cream",
            )}
          >
            <Check className="h-5 w-5" strokeWidth={1.7} />
          </span>
          <h3
            ref={statusHeadingRef}
            tabIndex={-1}
            className="display mt-6 max-w-[24ch] text-[2rem] leading-[1.05] outline-none"
          >
            {status === "sent"
              ? site.custom.sentTitle
              : status === "error"
                ? "That didn't go through."
                : site.custom.readyTitle}
          </h3>
          <p className="mt-3 max-w-[40rem] text-[0.98rem] leading-[1.75] text-cocoa">
            {status === "sent"
              ? site.custom.sentText
              : status === "error"
                ? "Something got in the way of sending your request. Your details are still here — copy them or open an email draft instead."
                : site.custom.readyText}
          </p>

          {status !== "sent" && (
            <>
              <pre className="mt-6 max-h-[22rem] overflow-y-auto whitespace-pre-wrap border border-line bg-paper/70 p-4 font-sans text-[0.82rem] leading-[1.7] text-cocoa sm:p-5">
                {finalSummary}
              </pre>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={handleCopy} className="btn btn-primary flex-1">
                  {copied ? site.custom.copiedLabel : site.custom.copyLabel}
                  <Copy className="h-4 w-4" strokeWidth={1.6} />
                </button>
                <a href={mailHref} className="btn btn-outline flex-1">
                  {site.custom.emailLabel}
                  <Mail className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>
              <p className="mt-3 text-[0.82rem] leading-relaxed text-cocoa/75">
                The email draft opens in your own mail app, addressed to {site.contact.email}.
              </p>
            </>
          )}

          <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4 border-t border-line pt-6">
            {(status === "ready" || status === "error") && (
              <button type="button" onClick={() => setStatus("form")} className="text-link">
                {site.custom.editLabel}
              </button>
            )}
            <button type="button" onClick={startAnother} className="text-link">
              {site.custom.anotherLabel}
            </button>
          </div>
          <p role="status" className="sr-only">
            {copied ? site.custom.copiedLabel : ""}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-8">
          {/* ---------------------------------------------------- step 1 -- */}
          {step === 1 && (
            <div className="anim-fade space-y-8">
              <fieldset className="min-w-0">
                <legend className="field-label">What&rsquo;s the occasion? *</legend>
                <div className="mt-1 flex flex-wrap gap-2.5">
                  {f.occasions.map((occasion, index) => (
                    <label key={occasion} className="cursor-pointer">
                      <input
                        id={index === 0 ? "co-occasion" : undefined}
                        type="radio"
                        name="occasion"
                        className="peer sr-only"
                        checked={data.occasion === occasion}
                        onChange={() => updateField("occasion", occasion)}
                        aria-invalid={errors.occasion ? true : undefined}
                        aria-describedby={errors.occasion ? "co-occasion-error" : undefined}
                      />
                      <span className="chip peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay">
                        {occasion}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.occasion && (
                  <p id="co-occasion-error" className="field-error" role="alert">
                    {errors.occasion}
                  </p>
                )}
              </fieldset>

              <fieldset className="min-w-0">
                <legend className="field-label">
                  What are you hoping for? (choose any)
                </legend>
                <div className="mt-1 flex flex-wrap gap-2.5">
                  {f.wants.map((want) => (
                    <label key={want} className="cursor-pointer">
                      <input
                        type="checkbox"
                        name="wants"
                        className="peer sr-only"
                        checked={data.wants.includes(want)}
                        onChange={(event) =>
                          updateField(
                            "wants",
                            event.target.checked
                              ? [...data.wants, want]
                              : data.wants.filter((entry) => entry !== want),
                          )
                        }
                      />
                      <span className="chip peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay">
                        {want}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="co-date">
                    Preferred date *
                  </label>
                  <input
                    id="co-date"
                    type="date"
                    min={todayISO()}
                    className="field"
                    value={data.date}
                    onChange={(event) => updateField("date", event.target.value)}
                    aria-invalid={errors.date ? true : undefined}
                    aria-describedby={errors.date ? "co-date-error" : "co-date-hint"}
                  />
                  {errors.date ? (
                    <p id="co-date-error" className="field-error" role="alert">
                      {errors.date}
                    </p>
                  ) : (
                    <p id="co-date-hint" className="mt-2 text-[0.8rem] leading-relaxed text-cocoa/70">
                      We&rsquo;ll confirm availability for your date.
                    </p>
                  )}
                </div>
                <div>
                  <label className="field-label" htmlFor="co-servings">
                    How many people? (optional)
                  </label>
                  <input
                    id="co-servings"
                    type="number"
                    min={1}
                    step={1}
                    inputMode="numeric"
                    placeholder="e.g. 12"
                    className="field"
                    value={data.servings}
                    onChange={(event) => updateField("servings", event.target.value)}
                    aria-invalid={errors.servings ? true : undefined}
                    aria-describedby={errors.servings ? "co-servings-error" : undefined}
                  />
                  {errors.servings && (
                    <p id="co-servings-error" className="field-error" role="alert">
                      {errors.servings}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label" htmlFor="co-budget">
                    Budget (optional)
                  </label>
                  <select
                    id="co-budget"
                    className="field"
                    value={data.budget}
                    onChange={(event) => updateField("budget", event.target.value)}
                  >
                    <option value="">No preference</option>
                    {f.budgets.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ---------------------------------------------------- step 2 -- */}
          {step === 2 && (
            <div className="anim-fade space-y-8">
              <div>
                <label className="field-label" htmlFor="co-description">
                  What are you hoping for? *
                </label>
                <textarea
                  id="co-description"
                  rows={6}
                  className="field"
                  placeholder={f.descriptionPlaceholder}
                  value={data.description}
                  onChange={(event) => updateField("description", event.target.value)}
                  aria-invalid={errors.description ? true : undefined}
                  aria-describedby={errors.description ? "co-description-error" : "co-description-hint"}
                />
                {errors.description ? (
                  <p id="co-description-error" className="field-error" role="alert">
                    {errors.description}
                  </p>
                ) : (
                  <p id="co-description-hint" className="mt-2 text-[0.8rem] leading-relaxed text-cocoa/70">
                    A rough idea is plenty — Mira will help with the rest.
                  </p>
                )}
              </div>
              <div>
                <label className="field-label" htmlFor="co-dietary">
                  Allergies or dietary needs (optional)
                </label>
                <textarea
                  id="co-dietary"
                  rows={3}
                  className="field"
                  placeholder={f.dietaryPlaceholder}
                  value={data.dietary}
                  onChange={(event) => updateField("dietary", event.target.value)}
                />
                <p className="mt-2 text-[0.8rem] leading-relaxed text-cocoa/70">
                  Share anything the kitchen should know, and we&rsquo;ll talk through what&rsquo;s possible.
                </p>
              </div>
            </div>
          )}

          {/* ---------------------------------------------------- step 3 -- */}
          {step === 3 && (
            <div className="anim-fade space-y-8">
              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="co-name">
                    Your name *
                  </label>
                  <input
                    id="co-name"
                    type="text"
                    autoComplete="name"
                    className="field"
                    placeholder="First and last name"
                    value={data.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "co-name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="co-name-error" className="field-error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label className="field-label" htmlFor="co-email">
                    Email *
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    className="field"
                    placeholder="you@example.com"
                    value={data.email}
                    onChange={(event) => updateField("email", event.target.value)}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "co-email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="co-email-error" className="field-error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label className="field-label" htmlFor="co-phone">
                    Phone (optional)
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className="field"
                    value={data.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="co-referral">
                    How did you hear about Mira&rsquo;s? (optional)
                  </label>
                  <select
                    id="co-referral"
                    className="field"
                    value={data.referral}
                    onChange={(event) => updateField("referral", event.target.value)}
                  >
                    <option value="">Prefer not to say</option>
                    {f.referrals.map((referral) => (
                      <option key={referral} value={referral}>
                        {referral}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3.5">
                  <input
                    id="co-consent"
                    type="checkbox"
                    className="peer sr-only"
                    checked={data.consent}
                    onChange={(event) => updateField("consent", event.target.checked)}
                    aria-invalid={errors.consent ? true : undefined}
                    aria-describedby={errors.consent ? "co-consent-error" : undefined}
                  />
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[3px] border border-ink/30 bg-cream text-transparent peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  <span className="text-[0.9rem] leading-[1.65] text-cocoa">{f.consentLabel}</span>
                </label>
                {errors.consent && (
                  <p id="co-consent-error" className="field-error" role="alert">
                    {errors.consent}
                  </p>
                )}
              </div>

              <div className="border border-line bg-paper/70 p-5 sm:p-6">
                <p className="eyebrow text-clay">A look at your request</p>
                <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  <ReviewRow label="Occasion" value={data.occasion || "—"} />
                  <ReviewRow
                    label="Preferred date"
                    value={data.date ? formatDateLabel(data.date) : "Not chosen yet"}
                  />
                  {data.wants.length > 0 && (
                    <ReviewRow label="Hoping for" value={data.wants.join(", ")} />
                  )}
                  {data.servings.trim() && <ReviewRow label="Servings" value={data.servings.trim()} />}
                  {data.budget && <ReviewRow label="Budget" value={data.budget} />}
                  <ReviewRow label="Name" value={data.name.trim() || "—"} />
                  <ReviewRow label="Email" value={data.email.trim() || "—"} />
                  {data.phone.trim() && <ReviewRow label="Phone" value={data.phone.trim()} />}
                </dl>

                {data.description.trim() && (
                  <div className="mt-5 border-t border-line pt-4">
                    <p className="field-label">The details</p>
                    <p className="whitespace-pre-wrap text-[0.92rem] leading-[1.72] text-cocoa">
                      {data.description.trim()}
                    </p>
                  </div>
                )}
                {data.dietary.trim() && (
                  <div className="mt-4">
                    <p className="field-label">Allergies / dietary needs</p>
                    <p className="whitespace-pre-wrap text-[0.92rem] leading-[1.72] text-cocoa">
                      {data.dietary.trim()}
                    </p>
                  </div>
                )}
                {basketRows.length > 0 && (
                  <div className="mt-5 border-t border-line pt-4">
                    <p className="field-label">Added from the menu</p>
                    <ul className="space-y-1.5 text-[0.92rem] text-cocoa">
                      {basketRows.map(({ item, qty }) => (
                        <li key={item.id} className="flex justify-between gap-4">
                          <span>
                            {qty} &times; {item.name}
                          </span>
                          <span className="shrink-0 tabular-nums">{priceLine(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col-reverse gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => goToStep(step - 1)}
                className="text-link self-center sm:self-auto"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
                Back
              </button>
            ) : (
              <span className="hidden sm:block" />
            )}
            {step < totalSteps ? (
              <button type="button" onClick={goNext} className="btn btn-primary w-full sm:w-auto">
                Continue
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            ) : (
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "sending" ? "Sending…" : "Send my request"}
                <Send className="h-4 w-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
