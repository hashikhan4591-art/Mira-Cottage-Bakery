/** Shared content types. All copy is edited in src/content/site.ts and menu.ts. */

/** A rich line of text: plain strings, or objects flagged as italic (`em`). */
export type Inline = string | { text: string; em?: boolean };
export type Rich = readonly Inline[];

export interface MenuCategory {
  id: string;
  number: string;
  name: string;
  /** One-line introduction shown at the top of the category. */
  blurb: string;
  /** Optional extra note shown beneath the intro. */
  note?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  /** Display string, e.g. "$12". Sample placeholder pricing — edit freely. */
  price: string;
  /** Optional unit, e.g. "half dozen". */
  unit?: string;
  description: string;
  /** Key into src/content/images.ts. Omit for text-only menu rows. */
  image?: string;
  /** Alt text for the photo (required whenever `image` is set). */
  alt?: string;
  /** Category id from `menuCategories`. */
  category: string;
  /** True → appears in Seasonal favorites and the Seasonal category while available. */
  seasonal?: boolean;
  /** Defaults to true. Set false to hide an item without deleting it. */
  available?: boolean;
  /** Shown on the homepage "From the counter" section, in this order. */
  featured?: boolean;
  /** "inquiry" sends the guest to the custom-order page instead of the request list. */
  cta?: "request" | "inquiry";
  /** Small flag shown on the photo, e.g. "While it lasts". */
  badge?: string;
  /** Which frame to use for the photo on menu cards. Defaults to portrait. */
  aspect?: "portrait" | "landscape";
}
