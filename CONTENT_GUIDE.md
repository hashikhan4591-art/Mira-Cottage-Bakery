# Mira's Cottage Bakery — content & launch guide

A four-page brand site (Home, Menu, About, Custom Orders) built with React, Vite and Tailwind CSS.
Everything visible on the site is edited in **`src/content/`** — no design or code changes needed for
routine updates.

```
src/content/
  site.ts     ← brand copy, story, SEO titles, contact details, socials, form settings
  menu.ts     ← categories, items, prices, seasonal list, menu-page copy
  images.ts   ← the photo manifest (imports + dimensions)
  types.ts    ← shared content types
```

After any edit: `npm run build`, then `npm run preview` to check locally.

---

## 1. About the placeholders (important)

No verifiable public information about Mira's Cottage Bakery's menu, story, prices, hours or reviews
was available when this site was created, so **nothing was invented**. Instead:

| What | Where | How it shows up |
| --- | --- | --- |
| Preview notice | `site.previewNotice` | Thin bar above the header. Delete the text to hide it. |
| Founder story / note | `site.story.notePlaceholder`, `site.about.story.note`, `site.about.story.signature` | Dashed "Placeholder" tags and bracketed copy. |
| Reviews | `site.testimonials.items` | Dashed quote cards marked "Awaiting a real review". |
| Prices & menu | `src/content/menu.ts` | Small "Sample menu" tag above the list. |
| Email, socials | `site.contact.email`, `site.socials` | "Placeholder inbox" tag; social links point at the platform home pages for now. |
| Lead time, payment, allergens, baking days | `site.about.particulars.items`, `site.custom.aside.goodToKnow`, `site.custom.form` | Dashed "To confirm" tags. |

Replace the bracketed text with the real details and delete the placeholder copy. The `placeholder: true`
flags on list items only control the dashed tags — remove them (and any `<Reserved>` tags in `src/pages/`)
once real details are in place. Search for `[` in `src/content/` to find every bracketed placeholder.

The copy that *is* written (the brand voice, the dish descriptions, the "why us" section) is positioning
prose written for this concept and deliberately avoids unverifiable claims — no years in business, awards,
ratings, heritage or "organic" claims. Please check it still sounds like Mira before launch.

## 2. Photos

The photos are licensed Pexels stock images used as **placeholders** (credited in the footer). Replace them
with Mira's own photography before launch.

- Drop new files into `src/assets/images/`.
- Add an entry to `src/content/images.ts` with the real pixel dimensions.
- Point the relevant `image` / `imageAlt` fields in `site.ts` or `menu.ts` at the new key.

Images are imported and inlined, so the built site is a single self-contained `dist/index.html`.
Recommended: WebP, longest edge about 1200–1600 px, quality 70–80. Imported photos are eager-loaded
(correct for inlined data URIs); any future hosted image URL is lazy-loaded automatically.

## 3. Adding, hiding and rotating menu items

Open `src/content/menu.ts`.

**Add a seasonal bake** — copy an item, give it a new `id` and set:

```ts
{
  id: "new-bake",
  name: "Name",
  price: "$7",
  description: "…",
  image: "galette",      // optional; key from images.ts
  alt: "Describe the photo for screen readers.",
  category: "seasonal",
  seasonal: true,
  available: true,       // shows on the site while true
  badge: "While it lasts", // optional
  aspect: "portrait",
}
```

It then appears automatically in the homepage "Seasonal favorites", the menu's Seasonal filter
(`#/menu?category=seasonal`) and the custom-order form.

**Remove a seasonal bake** — set `available: false` (keeps the text for next year, hides it everywhere)
or delete the entry. When the seasonal list is empty, the home section shows a graceful message.

**Hide any item** — `available: false`. **Reorder** — move the entry within the list.
Change a category's blurb, note or order in `menuCategories`.

`featured: true` puts an item in the homepage "From the counter" grid. The layout handles 1–4 featured
items gracefully in a staggered magazine grid.

## 4. Ordering, requests and Toast

- **No payment is taken on this site.** Adding items builds a persistent "request list" (saved in the
  browser). The drawer collects preferred date, name, email, phone and notes, validates them, then shows
  a summary.
- **No form backend is connected.** With `site.forms.customOrderEndpoint` left empty, submitting
  prepares a summary the guest can copy or open as a prepared email draft. The interface says plainly
  that nothing was sent automatically. To go live, paste a form endpoint (Formspree, Basin, a Netlify
  function, etc.) into `site.forms.customOrderEndpoint`. Both forms POST JSON and switch to a real
  "sent" confirmation. Update the placeholder inbox `site.contact.email` as well.
- **Toast Systems:** nothing here claims or performs a live Toast integration. The menu is structured
  (categories → items → price) so it can be rebuilt in Toast's menu manager. If Mira starts using
  Toast Online Ordering, paste that page URL into `site.ordering.toastOnlineOrderingUrl` and an
  "Order online" shortcut appears on the menu page. Online checkout, Toast sync, payments and loyalty
  are intentionally not simulated.

## 5. Story, reviews and social

- Rewrite `site.story`, `site.about.story` and `site.about.beliefs` in Mira's voice.
- Replace `site.testimonials.items` with real, permissioned reviews, remove the `placeholder` flags
  and the "Awaiting a real review" tags in `src/pages/Home.tsx`. Never invent testimonials.
- Replace `site.socials[].url` with the real Instagram / Facebook / Pinterest profiles (or delete
  entries). Until then the links open the platforms and are labelled as placeholders on hover.
- Gallery photos and captions are in `site.gallery.items`.

## 6. Local SEO

`index.html` carries the base title, description, Open Graph/Twitter tags, favicon and a
`Bakery` JSON-LD block limited to what is actually known: name, locality (San Marcos, TX 78666),
region served and description. It deliberately omits street address, phone, opening hours, rating
and review markup until Mira supplies them.

Per-page titles and descriptions are set from `site.pages` and applied on navigation (including
`document.title`, meta description and social tags). To update them, edit `site.pages`.

Once the live domain exists:

1. Add an absolute `og:image` (1200×630) and `og:url`.
2. Add address, geo coordinates, telephone and opening hours to the JSON-LD if they are real.
3. Submit the site to Google Search Console and create/claim a Google Business Profile for the bakery.
4. Keep the San Marcos / Hays County / Central Texas references natural in copy.

## 7. Brand system (for reference)

- **Palette:** butter-cream paper `#f4ede2`, cream `#fbf7f1`, espresso ink `#24160f`, terracotta clay
  `#9a4326` / `#712b15`, honey `#c08a3e`, sage `#79816d` / `#e7e8de`, oat `#e8dcc9`.
- **Type:** Fraunces (variable serif, with italics) for display; Instrument Sans for text/UI; Caveat for
  short handwritten accents. All self-hosted from `src/assets/fonts/`.
- **Tokens & components:** `src/index.css` (`@theme` tokens, `.btn`, `.field`, `.chip`, `.display`,
  `.eyebrow`, `.reveal`, photo placement rules).
- **Motion:** reveal-on-scroll, slow image zoom on hover, a paused-on-hover ticker, and an animated
  seal mark. All motion is disabled or shown in its final state under `prefers-reduced-motion`.
- **Accessibility:** skip link, semantic landmarks, visible focus rings, focus-trapped dialogs with
  Escape-to-close and focus return, `aria-live` form status, labelled fields and error messages.

## 8. Structure

```
src/
  App.tsx                 app shell: router, providers, page switching, document head
  pages/                  Home, MenuPage, About, CustomOrders, NotFound
  components/             Header, Footer, ProductCard/Row, OrderDrawer, RequestBar,
                          CustomOrderForm, Lightbox, ui.tsx (RichText, Photo, Reveal, Seal…)
  lib/                    router (hash-based), order context, helpers, hooks
  content/                all editable copy and menu data
  assets/                 images, fonts
```

Routes are hash-based (`#/`, `#/menu`, `#/about`, `#/custom-orders`) so every page is shareable and
refresh-safe on any static host with no server rewrites. `dist/index.html` is self-contained.

## 9. QA completed

Built with Vite 7 and checked in headless Chromium at 1440×900 and 390×844: no console errors, no
horizontal overflow, all images load, all reveal animations fire, reduced-motion shows all content,
keyboard focus is visible and trapped in dialogs, Escape closes the drawer and lightbox, category
filtering updates the URL without losing scroll position, and both request flows validate and reach
their "ready to send" state.
