import { findMenuItem, isAvailable, priceLine } from "@/content/menu";
import { site } from "@/content/site";
import type { MenuItem } from "@/content/types";

/* ---------------------------------------------------------------------------
   Shared shapes
--------------------------------------------------------------------------- */
export interface OrderLine {
  id: string;
  qty: number;
}

export interface RequestFields {
  date: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
}

export interface CustomOrderData {
  occasion: string;
  wants: string[];
  date: string;
  servings: string;
  budget: string;
  description: string;
  dietary: string;
  name: string;
  email: string;
  phone: string;
  referral: string;
  consent: boolean;
}

/* ---------------------------------------------------------------------------
   Prices & dates
--------------------------------------------------------------------------- */
/** Reads the first number out of a display price such as "$12" or "From $48". */
export function priceValue(price: string): number {
  const match = price.replace(/,/g, "").match(/\d+(\.\d+)?/);
  return match ? Number.parseFloat(match[0]) : 0;
}

export function formatMoney(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

const pad2 = (value: number) => String(value).padStart(2, "0");

/** Today's date as YYYY-MM-DD in the visitor's own timezone. */
export function todayISO(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

export function isValidISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  return !Number.isNaN(new Date(`${value}T12:00:00`).getTime());
}

export function formatDateLabel(value: string): string {
  if (!value) return "Not chosen yet";
  if (!isValidISODate(value)) return value;
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/* ---------------------------------------------------------------------------
   Request summaries (shared by the request drawer and the custom-order form)
--------------------------------------------------------------------------- */
function resolveLines(lines: OrderLine[]): { item: MenuItem; qty: number }[] {
  return lines.flatMap((line) => {
    const item = findMenuItem(line.id);
    return item && isAvailable(item) && line.qty > 0 ? [{ item, qty: line.qty }] : [];
  });
}

function summariseLines(lines: OrderLine[]): string[] {
  const rows = resolveLines(lines);
  if (!rows.length) return [];
  const out = ["From the menu:"];
  for (const { item, qty } of rows) {
    out.push(`• ${qty} × ${item.name} — ${priceLine(item)}${qty > 1 ? " each" : ""}`);
  }
  const total = rows.reduce((sum, row) => sum + priceValue(row.item.price) * row.qty, 0);
  out.push(`Estimated total: ${formatMoney(total)}`, "");
  return out;
}

/** Plain-text summary of a request from the menu (used on the "ready" screen). */
export function buildRequestSummary(lines: OrderLine[], fields: RequestFields): string {
  const out: string[] = [`Custom order request — ${site.name}`, "", ...summariseLines(lines)];
  out.push(`Preferred date: ${formatDateLabel(fields.date)}`);
  if (fields.name.trim()) out.push(`Name: ${fields.name.trim()}`);
  if (fields.email.trim()) out.push(`Email: ${fields.email.trim()}`);
  if (fields.phone.trim()) out.push(`Phone: ${fields.phone.trim()}`);
  if (fields.notes.trim()) out.push("", "A note for Mira:", fields.notes.trim());
  out.push("", site.contact.pickup);
  return out.join("\n");
}

/** Plain-text summary of the three-step custom-order form. */
export function buildCustomOrderSummary(data: CustomOrderData, lines: OrderLine[]): string {
  const out: string[] = [
    `Custom order request — ${site.name}`,
    "",
    `Occasion: ${data.occasion}`,
    `Preferred date: ${formatDateLabel(data.date)}`,
  ];
  if (data.wants.length) out.push(`Hoping for: ${data.wants.join(", ")}`);
  if (data.servings.trim()) out.push(`Servings: ${data.servings.trim()}`);
  if (data.budget) out.push(`Budget: ${data.budget}`);
  out.push("", "The details:", data.description.trim());
  if (data.dietary.trim()) out.push("", "Allergies / dietary needs:", data.dietary.trim());
  out.push("", `Name: ${data.name.trim()}`, `Email: ${data.email.trim()}`);
  if (data.phone.trim()) out.push(`Phone: ${data.phone.trim()}`);
  if (data.referral) out.push(`Heard about Mira's through: ${data.referral}`);
  const menuRows = summariseLines(lines);
  if (menuRows.length) out.push("", ...menuRows);
  out.push("", site.contact.pickup);
  return out.join("\n");
}

export function buildMailto(subject: string, body: string): string {
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/* ---------------------------------------------------------------------------
   Browser helpers
--------------------------------------------------------------------------- */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Scrolls to an element id, honouring reduced-motion preferences. */
export function scrollToId(id: string, behavior: ScrollBehavior = "smooth"): void {
  const element = document.getElementById(id);
  if (!element) return;
  element.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : behavior,
    block: "start",
  });
}

/** Optional JSON POST for a configured form endpoint. Returns true on success. */
export async function postToEndpoint(
  endpoint: string,
  payload: Record<string, unknown>,
): Promise<boolean> {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    return response.ok;
  } catch {
    return false;
  }
}
