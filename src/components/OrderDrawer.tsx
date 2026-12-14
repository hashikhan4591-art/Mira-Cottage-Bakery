import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Mail,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { site } from "@/content/site";
import { findMenuItem, isAvailable, priceLine } from "@/content/menu";
import { useOrder } from "@/lib/order";
import {
  buildMailto,
  buildRequestSummary,
  copyText,
  formatMoney,
  isValidEmail,
  isValidISODate,
  postToEndpoint,
  todayISO,
  type RequestFields,
} from "@/lib/helpers";
import { useBodyLock, useFocusTrap } from "@/lib/hooks";
import { Link } from "@/lib/router";
import { Photo } from "./ui";

type Status = "form" | "sending" | "ready" | "sent" | "error";

const EMPTY_FIELDS: RequestFields = { date: "", name: "", email: "", phone: "", notes: "" };

/**
 * The request drawer: a no-payment basket that turns a few picks into a clear
 * request Mira can confirm. If no form endpoint is configured it never pretends
 * to have sent anything — it hands the guest a ready-to-send summary instead.
 */
export default function OrderDrawer() {
  const { lines, isOpen, closeDrawer, setQty, removeItem, clear, estimate } = useOrder();
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const [fields, setFields] = useState<RequestFields>(EMPTY_FIELDS);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("form");
  const [copied, setCopied] = useState(false);

  const close = useCallback(() => closeDrawer(), [closeDrawer]);
  useBodyLock(isOpen);
  useFocusTrap(isOpen, panelRef, close);

  useEffect(() => {
    if (!isOpen) return;
    setStatus("form");
    setErrors({});
    setCopied(false);
  }, [isOpen]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (status === "ready" || status === "sent" || status === "error") {
      headingRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  if (!isOpen) return null;

  const rows = lines.flatMap((line) => {
    const item = findMenuItem(line.id);
    return item && isAvailable(item) ? [{ item, qty: line.qty }] : [];
  });
  const count = rows.reduce((sum, row) => sum + row.qty, 0);
  const summary = buildRequestSummary(lines, fields);
  const endpoint: string = site.forms.customOrderEndpoint;
  const mailSubject = site.custom.email.subject;
  const mailBody = `${site.custom.email.intro}\n\n${summary}\n\n${site.custom.email.outro}`;

  function updateField<K extends keyof RequestFields>(key: K, value: RequestFields[K]) {
    setFields((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!(key in previous)) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }

  function validate(): Record<string, string> {
    const found: Record<string, string> = {};
    if (!rows.length) found.items = "Add something from the menu first.";
    if (!fields.date) found.date = "Please choose a preferred date.";
    else if (!isValidISODate(fields.date)) found.date = "That date doesn't look right.";
    else if (fields.date < todayISO()) found.date = "Please choose today or a later date.";
    if (!fields.name.trim()) found.name = "Please add your name.";
    if (!fields.email.trim()) found.email = "Please add an email so Mira can reply.";
    else if (!isValidEmail(fields.email)) found.email = "That email doesn't look quite right.";
    return found;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }
    setErrors({});
    if (endpoint) {
      setStatus("sending");
      const ok = await postToEndpoint(endpoint, {
        type: "menu-request",
        ...fields,
        items: rows.map(({ item, qty }) => ({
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

  async function handleCopy() {
    const ok = await copyText(summary);
    setCopied(ok);
  }

  function startAnother() {
    clear();
    setFields(EMPTY_FIELDS);
    setErrors({});
    setStatus("form");
    close();
  }

  return (
    <div className="fixed inset-0 z-[70]">
      <div
        aria-hidden="true"
        onClick={close}
        className="anim-fade absolute inset-0 bg-espresso/55 backdrop-blur-[2px]"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-drawer-title"
        tabIndex={-1}
        className="anim-slide-right absolute inset-y-0 right-0 flex w-full max-w-[30rem] flex-col bg-cream shadow-[-30px_0_70px_-40px_rgba(27,17,12,0.7)] outline-none"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-8 sm:py-6">
          <div>
            <p className="eyebrow text-clay">Your request</p>
            <h2 id="order-drawer-title" className="display mt-3 text-[1.95rem] leading-none">
              A little something?
            </h2>
          </div>
          <button
            data-autofocus
            type="button"
            onClick={close}
            aria-label="Close your request"
            className="-mr-1.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-paper"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>
        </div>

        {rows.length === 0 && (status === "form" || status === "sending") ? (
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-10 sm:px-8">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-paper text-clay">
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <p className="display mt-6 text-[1.7rem] leading-[1.08]">
              Your request is empty — for now.
            </p>
            <p className="mt-3 max-w-[24rem] text-[0.96rem] leading-[1.7] text-cocoa">
              Start with something from the menu. Everything is baked in small batches, and Mira
              confirms availability before anything is final.
            </p>
            <Link to="/menu" onClick={close} className="btn btn-primary mt-6">
              Browse the menu
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          </div>
        ) : status === "form" || status === "sending" ? (
          <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="space-y-6 px-5 py-6 sm:px-8">
                {rows.map(({ item, qty }) => (
                  <div key={item.id} className="flex gap-4">
                    {item.image && (
                      <div className="hidden h-[5.5rem] w-[4.4rem] shrink-0 overflow-hidden bg-oat sm:block">
                        <Photo id={item.image} alt="" className="h-full w-full object-cover" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="display text-[1.12rem] leading-tight">{item.name}</p>
                        <p className="shrink-0 text-[0.82rem] font-semibold tabular-nums">
                          {priceLine(item)}
                        </p>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center rounded-full border border-ink/15">
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty - 1)}
                            aria-label={`Decrease ${item.name}`}
                            className="grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-paper"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </button>
                          <span
                            className="min-w-6 text-center text-[0.85rem] font-semibold tabular-nums"
                            aria-live="polite"
                          >
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty + 1)}
                            aria-label={`Increase ${item.name}`}
                            className="grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-paper"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-[0.72rem] font-medium text-cocoa underline decoration-cocoa/30 underline-offset-4 transition-colors hover:text-clay"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex items-center justify-between border-t border-line pt-4 text-[0.86rem]">
                  <span className="text-cocoa">
                    Estimated total · {count} {count === 1 ? "item" : "items"}
                  </span>
                  <span className="font-semibold tabular-nums">{formatMoney(estimate)}</span>
                </div>
                {errors.items && (
                  <p className="field-error" role="alert">
                    {errors.items}
                  </p>
                )}
              </div>

              <div className="space-y-6 border-t border-line px-5 py-6 sm:px-8">
                <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="req-date">
                      Preferred date *
                    </label>
                    <input
                      id="req-date"
                      type="date"
                      min={todayISO()}
                      className="field"
                      value={fields.date}
                      onChange={(event) => updateField("date", event.target.value)}
                      aria-invalid={errors.date ? true : undefined}
                      aria-describedby={errors.date ? "req-date-error" : undefined}
                    />
                    {errors.date && (
                      <p id="req-date-error" className="field-error" role="alert">
                        {errors.date}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="field-label" htmlFor="req-name">
                      Your name *
                    </label>
                    <input
                      id="req-name"
                      type="text"
                      autoComplete="name"
                      className="field"
                      placeholder="First and last name"
                      value={fields.name}
                      onChange={(event) => updateField("name", event.target.value)}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? "req-name-error" : undefined}
                    />
                    {errors.name && (
                      <p id="req-name-error" className="field-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="field-label" htmlFor="req-email">
                      Email *
                    </label>
                    <input
                      id="req-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      className="field"
                      placeholder="you@example.com"
                      value={fields.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? "req-email-error" : undefined}
                    />
                    {errors.email && (
                      <p id="req-email-error" className="field-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="field-label" htmlFor="req-phone">
                      Phone (optional)
                    </label>
                    <input
                      id="req-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      className="field"
                      value={fields.phone}
                      onChange={(event) => updateField("phone", event.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="field-label" htmlFor="req-notes">
                      Anything else? (optional)
                    </label>
                    <textarea
                      id="req-notes"
                      rows={3}
                      className="field"
                      placeholder="Allergies, a note for Mira, anything she should know."
                      value={fields.notes}
                      onChange={(event) => updateField("notes", event.target.value)}
                    />
                  </div>
                </div>
                <p className="text-[0.86rem] leading-[1.65] text-cocoa">{site.contact.pickup}</p>
              </div>
            </div>

            <div
              className="shrink-0 border-t border-line bg-cream px-5 pt-5 sm:px-8"
              style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
            >
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send my request"}
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <p className="mt-3 text-center text-[0.76rem] leading-relaxed text-cocoa/85">
                Nothing is charged now. Mira will reply to confirm details and availability.
              </p>
            </div>
          </form>
        ) : (
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-7 sm:px-8">
            <div className="anim-fade-up">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-espresso text-cream">
                <Check className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="display mt-6 text-[1.85rem] leading-[1.05] outline-none"
              >
                {status === "sent"
                  ? site.custom.sentTitle
                  : status === "error"
                    ? "That didn't go through."
                    : site.custom.readyTitle}
              </h3>
              <p className="mt-3 text-[0.96rem] leading-[1.7] text-cocoa">
                {status === "sent"
                  ? site.custom.sentText
                  : status === "error"
                    ? "Something got in the way of sending your request. Your details are still here — copy them or open an email draft instead."
                    : site.custom.readyText}
              </p>

              {status !== "sent" && (
                <>
                  <pre className="mt-6 max-h-60 overflow-y-auto whitespace-pre-wrap border border-line bg-paper/70 p-4 font-sans text-[0.8rem] leading-[1.65] text-cocoa">
                    {summary}
                  </pre>
                  <div className="mt-6 space-y-3">
                    <button type="button" onClick={handleCopy} className="btn btn-primary w-full">
                      {copied ? site.custom.copiedLabel : site.custom.copyLabel}
                      <Copy className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                    <a
                      href={buildMailto(
                        mailSubject,
                        mailBody,
                      )}
                      className="btn btn-outline w-full"
                    >
                      {site.custom.emailLabel}
                      <Mail className="h-4 w-4" strokeWidth={1.6} />
                    </a>
                  </div>
                  {status === "ready" && (
                    <p className="mt-4 text-center text-[0.78rem] leading-relaxed text-cocoa/80">
                      Prefer email? The draft opens in your own mail app, addressed to{" "}
                      {site.contact.email}.
                    </p>
                  )}
                </>
              )}

              <div className="mt-6 flex flex-col items-center gap-4">
                {(status === "ready" || status === "error") && (
                  <button
                    type="button"
                    onClick={() => setStatus("form")}
                    className="text-link"
                  >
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
          </div>
        )}
      </div>
    </div>
  );
}
