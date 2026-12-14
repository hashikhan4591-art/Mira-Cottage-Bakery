import type { MenuCategory, MenuItem, Rich } from "./types";

/**
 * MIRA'S COTTAGE BAKERY — MENU & SEASONAL LIST
 * ----------------------------------------------------------------------------
 * Everything on the menu lives here. To make a change, edit the entries below;
 * the homepage, menu page, request drawer and custom-order form all read from
 * this one list.
 *
 * ✦ ADD a seasonal bake  → copy an item, give it a new `id`, set
 *   `category: "seasonal"`, `seasonal: true` and `available: true`.
 * ✦ REMOVE a seasonal bake → set `available: false` (it disappears everywhere
 *   but you keep the text for next year), or delete it.
 * ✦ HIDE any item → `available: false`.
 * ✦ PRICES here are sample placeholders ("$12"). Replace with real prices.
 * ✦ IMAGES are keys from src/content/images.ts. Leave `image` off for a simple
 *   text row; add an `alt` description whenever you add a photo.
 * ✦ Toast: this list is deliberately structured (category → items → price) so
 *   it can be rebuilt in Toast's menu manager later. No live Toast sync is
 *   wired into this concept.
 */

export const menuCategories: MenuCategory[] = [
  {
    id: "breads",
    number: "01",
    name: "Breads",
    blurb: "Crusty, slow and worth tearing by hand.",
  },
  {
    id: "pastries",
    number: "02",
    name: "Pastries",
    blurb: "Flaky layers, straight from the oven.",
  },
  {
    id: "cakes",
    number: "03",
    name: "Cakes",
    blurb: "Cakes for the centre of the table.",
    note: "Celebration cakes are made to order and quoted per request. Tell us the occasion, the servings and the date — we'll take it from there.",
  },
  {
    id: "cookies",
    number: "04",
    name: "Cookies & bars",
    blurb: "Small treats for the tin, the desk, the everyday.",
  },
  {
    id: "seasonal",
    number: "05",
    name: "Seasonal",
    blurb: "A short list, here while the season lasts.",
    note: "Seasonal bakes arrive and leave through the year. When something's gone, it's gone until next time.",
  },
];

export const menuItems: MenuItem[] = [
  /* --------------------------------- BREADS -------------------------------- */
  {
    id: "country-sourdough",
    name: "Country sourdough",
    price: "$12",
    description:
      "A blistered, crackly crust gives way to a soft, open crumb with a gentle tang. Good with butter, better with friends.",
    image: "sourdough-boule",
    alt: "A flour-dusted round sourdough loaf with a deeply scored crust, resting on linen.",
    category: "breads",
    featured: true,
    aspect: "landscape",
  },
  {
    id: "seeded-wheat-boule",
    name: "Seeded wheat boule",
    price: "$13",
    description:
      "Nutty, seeded and sturdy — the sandwich loaf with a little more to say.",
    image: "seeded-boule",
    alt: "A seeded boule with a decorative wheat pattern scored into its crust, on a wooden board.",
    category: "breads",
    featured: true,
    aspect: "portrait",
  },
  {
    id: "dinner-rolls",
    name: "Dinner rolls",
    price: "$9",
    unit: "half dozen",
    description: "Soft, pull-apart rolls for the table.",
    category: "breads",
  },

  /* -------------------------------- PASTRIES ------------------------------- */
  {
    id: "butter-croissant",
    name: "Butter croissant",
    price: "$4.50",
    description:
      "Shatteringly flaky, with a tender honeycomb centre. Best eaten over the sink, honestly.",
    image: "croissant",
    alt: "A golden, flaky butter croissant on a wooden board.",
    category: "pastries",
    featured: true,
    aspect: "landscape",
  },
  {
    id: "cinnamon-morning-bun",
    name: "Cinnamon morning bun",
    price: "$5",
    description:
      "Soft spiced layers under a generous pour of vanilla glaze.",
    image: "cinnamon-roll",
    alt: "Warm cinnamon rolls on a tray, being drizzled with vanilla glaze.",
    category: "pastries",
    featured: true,
    aspect: "portrait",
  },
  {
    id: "pain-au-chocolat",
    name: "Pain au chocolat",
    price: "$5",
    description:
      "Two batons of dark chocolate folded into buttery, laminated layers.",
    category: "pastries",
  },

  /* ---------------------------------- CAKES -------------------------------- */
  {
    id: "celebration-cake",
    name: "Celebration cake",
    price: "From $48",
    description:
      "Custom flavours, sizes and finishes for birthdays, showers and all the days in between. We'll help you choose what fits the occasion.",
    image: "celebration-cake",
    alt: "A layered celebration cake finished with fresh fruit and cream, set on a table.",
    category: "cakes",
    cta: "inquiry",
    aspect: "portrait",
  },

  /* ------------------------------- COOKIES & BARS --------------------------- */
  {
    id: "brown-butter-cookies",
    name: "Brown butter chocolate chip cookies",
    price: "$3.50",
    description:
      "Crisp at the edges, soft in the middle, with plenty of dark chocolate and a whisper of sea salt.",
    image: "cookies",
    alt: "Chocolate chip cookies scattered on parchment paper.",
    category: "cookies",
    aspect: "portrait",
  },
  {
    id: "sea-salt-brownies",
    name: "Sea salt brownies",
    price: "$4",
    description:
      "Deeply chocolatey squares with a shiny top and a fudgy centre.",
    category: "cookies",
  },
  {
    id: "lemon-shortbread",
    name: "Lemon shortbread",
    price: "$3",
    description:
      "Buttery shortbread with lemon zest and a snow of powdered sugar.",
    category: "cookies",
  },

  /* --------------------------------- SEASONAL ------------------------------- */
  {
    id: "spiced-apple-galette",
    name: "Spiced apple galette",
    price: "$8",
    description:
      "A free-form, buttery crust folded around jammy spiced apples.",
    image: "galette",
    alt: "A rustic apple galette with a golden, folded crust on parchment paper.",
    category: "seasonal",
    seasonal: true,
    available: true,
    badge: "While it lasts",
    aspect: "portrait",
  },
  {
    id: "brown-butter-morning-buns",
    name: "Brown butter morning buns",
    price: "$5.50",
    description:
      "Orange-scented sugar and a soft, pull-apart centre — a weekend kind of bun.",
    image: "morning-buns",
    alt: "Golden morning buns scattered on a pale cloth beside a whisk.",
    category: "seasonal",
    seasonal: true,
    available: true,
    badge: "While it lasts",
    aspect: "landscape",
  },
];

/* ---------------------------------------------------------------------------
   MENU PAGE COPY
--------------------------------------------------------------------------- */
export const menuPage = {
  eyebrow: "The menu",
  title: ["Baked ", { text: "this week.", em: true }] as Rich,
  lead: "Breads, pastries, cakes and small treats — made by hand in small batches in San Marcos. Pick what sounds good now; we'll confirm the details with you.",
  kitchenTitle: "A note from the kitchen",
  kitchenText:
    "The counter changes with the season and the day of the week. If you don't see something you're craving, ask — custom orders are always welcome.",
  tabsLabel: "Menu categories",
  sampleNote: "Sample selection & pricing — swap in Mira's real bakes.",
  crossSell: "Planning something bigger?",
  crossSellText:
    "Celebration cakes and custom bakes are made to order, for birthdays, showers, weddings and everything in between.",
  crossSellCta: "Place a Custom Order",
  stepsEyebrow: "Ordering",
  stepsTitle: ["From craving to counter, in ", { text: "three steps.", em: true }] as Rich,
  steps: [
    {
      title: "Pick your favourites",
      text: "Add what you'd like to your request, or simply tell us what you're dreaming of.",
    },
    {
      title: "Tell us when",
      text: "Share your preferred date and a few details. We'll check availability and reply with options.",
    },
    {
      title: "Confirm & collect",
      text: "Once everything is agreed, your order is baked for pickup in San Marcos.",
    },
  ],
  stepsNote:
    "No payment is taken on this site. Nothing is confirmed until Mira replies.",
};

/* ---------------------------------------------------------------------------
   HELPERS — used by the pages. No need to edit below this line.
--------------------------------------------------------------------------- */
export const isAvailable = (item: MenuItem) => item.available !== false;

export const visibleMenuItems = () => menuItems.filter(isAvailable);

export const featuredItems = () =>
  visibleMenuItems().filter((item) => item.featured);

export const seasonalItems = () =>
  visibleMenuItems().filter((item) => item.seasonal && item.category === "seasonal");

export const itemsInCategory = (categoryId: string) =>
  visibleMenuItems().filter((item) => item.category === categoryId);

export const findMenuItem = (id: string) => menuItems.find((item) => item.id === id);

export const priceLine = (item: Pick<MenuItem, "price" | "unit">) =>
  item.unit ? `${item.price} / ${item.unit}` : item.price;
