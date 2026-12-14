import type { Rich } from "./types";

/**
 * MIRA'S COTTAGE BAKERY — SITE COPY, STORY & SETTINGS
 * ----------------------------------------------------------------------------
 * This is the main "edit me" file for everything that isn't the menu.
 * Plain text in [square brackets] is an intentional placeholder waiting for
 * Mira's real details. They are flagged with a dashed note in the interface.
 *
 * ✦ Photo credits: the images in this concept are Pexels placeholders. Replace
 *   them with Mira's own bakes before launch (see src/content/images.ts).
 * ✦ Preview notice: set `previewNotice` to an empty string to hide the bar.
 */

export const site = {
  name: "Mira's Cottage Bakery",
  wordmark: "Mira's",
  wordmarkSub: "Cottage Bakery",
  locality: "San Marcos, Texas",
  previewNotice:
    "Concept preview — menu, prices, story and contact details are sample placeholders.",

  /* ------------------------------- pages / SEO ------------------------------ */
  pages: {
    home: {
      path: "/",
      title:
        "Mira's Cottage Bakery — Fresh Breads, Pastries & Custom Cakes in San Marcos, TX",
      description:
        "Mira's Cottage Bakery is a home-based cottage bakery in San Marcos, Texas, making small-batch breads, pastries, cakes and cookies by hand. Explore the menu or place a custom order.",
    },
    menu: {
      path: "/menu",
      title: "The Menu — Breads, Pastries & Cakes | Mira's Cottage Bakery, San Marcos",
      description:
        "Browse the Mira's Cottage Bakery menu: small-batch breads, pastries, cookies and seasonal favourites, baked by hand in San Marcos, Texas. Custom cakes by inquiry.",
    },
    about: {
      path: "/about",
      title: "Our Story — A Cottage Bakery in San Marcos, Texas | Mira's",
      description:
        "Meet Mira's Cottage Bakery: a small, home-based bakery in San Marcos, Texas making breads, pastries and cakes by hand, one careful batch at a time.",
    },
    custom: {
      path: "/custom-orders",
      title: "Custom Orders & Celebration Cakes | Mira's Cottage Bakery, San Marcos",
      description:
        "Planning a birthday, shower, wedding or gathering in San Marcos, Texas? Tell Mira's Cottage Bakery what you're dreaming of and request a custom bake.",
    },
  },

  nav: [
    { label: "Home", to: "/" },
    { label: "Menu", to: "/menu" },
    { label: "About", to: "/about" },
    { label: "Custom orders", to: "/custom-orders" },
  ],

  /* ---------------------------- contact & settings -------------------------- */
  contact: {
    // PLACEHOLDER inbox — swap in Mira's real address before the site goes live.
    email: "hello@mirasbakery.com",
    reply: "Mira reads every request herself and replies as soon as she can.",
    pickup:
      "Pickup in San Marcos, Texas — the address and pickup time are shared as soon as your order is confirmed.",
  },

  // These point at the platforms for now (placeholders). Replace with Mira's real
  // profile URLs — or clear the list to hide the links entirely.
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/", placeholder: true },
    { label: "Facebook", url: "https://www.facebook.com/", placeholder: true },
    { label: "Pinterest", url: "https://www.pinterest.com/", placeholder: true },
  ],

  shareText:
    "Small-batch breads, pastries and cakes, made by hand in San Marcos, Texas.",

  ordering: {
    // Optional: if Mira starts using Toast Online Ordering, paste that page URL
    // here and it will appear as an "Order online" shortcut in the menu and the
    // order-request drawer. No Toast integration is built into this concept.
    toastOnlineOrderingUrl: "",
  },

  forms: {
    // Optional: a form endpoint (Formspree, Basin, Netlify function, etc.).
    // When empty, the custom-order form prepares an email draft + copyable
    // summary instead of claiming to have sent anything. See CONTENT_GUIDE.md.
    customOrderEndpoint: "",
  },

  /* ---------------------------------- HOME ---------------------------------- */
  hero: {
    eyebrow: "Cottage bakery · San Marcos, Texas",
    titleTop: "Happiness",
    titleBottom: ["is ", { text: "still warm.", em: true }] as Rich,
    lead: "Small-batch breads, pastries and cakes, made by hand in San Marcos, Texas — for slow mornings, full tables and the people around them.",
    primaryCta: "Explore the Menu",
    secondaryCta: "Place a Custom Order",
    facts: ["Made by hand", "Small batches", "Pickup in San Marcos"],
    imageAlt:
      "Freshly baked rustic sourdough loaves and soft rolls, their crusts deep golden from the oven.",
    imageCaption: "Best eaten still warm.",
  },

  story: {
    eyebrow: "01 — Our story",
    title: [
      "Made in a home kitchen.",
      { text: " Meant for your table.", em: true },
    ] as Rich,
    paragraphs: [
      "Mira's is a cottage bakery: a small, home-based kitchen in San Marcos making breads, pastries and cakes by hand. No production line, no long list of shortcuts — just careful baking in batches small enough to pay attention to.",
      "Time, patience and the kind of baking that's worth waiting for. It lives in the details: a proper crust, not too much sugar, and a custom order that actually feels like yours.",
    ],
    noteTitle: "A note from Mira",
    notePlaceholder:
      "[Mira's own words belong here — how she started baking, what she loves to make and why. Add the real story in the content file.]",
    cta: "Read more about Mira's",
    imageAltTear:
      "Two hands tearing a crusty loaf of bread open over a cloth-covered table.",
    imageAltKitchen:
      "A baker in a floral apron working dough at a floured wooden table in a home kitchen.",
  },

  featured: {
    eyebrow: "02 — From the counter",
    title: ["Worth ", { text: "waking up for.", em: true }] as Rich,
    intro:
      "A handful of favourites from the menu, the ones that tend to disappear first. Everything is baked in small batches, so it's always worth planning ahead.",
    closingTitle: "The counter changes with the season.",
    closingText:
      "What's here today may make room for something new next week. The full menu is only a click away.",
    cta: "Explore the full menu",
  },

  seasonal: {
    eyebrow: "03 — Seasonal favorites",
    title: ["A short season is a ", { text: "good excuse.", em: true }] as Rich,
    paragraphs: [
      "Bakes move with the calendar around here. When something's in season, it joins the counter for a little while — and then it's gone until next year.",
      "So if something catches your eye, don't wait too long.",
    ],
    listNote: "On the counter right now",
    cta: "See what's in season",
    emptyText:
      "The next seasonal batch is on its way. In the meantime, the classics are waiting on the menu.",
  },

  customTeaser: {
    eyebrow: "04 — Custom orders",
    title: [
      "For the days that deserve ",
      { text: "a little more.", em: true },
    ] as Rich,
    paragraphs: [
      "A birthday you want to feel like theirs. A long table you're setting for twenty. A quiet Tuesday that could use a cake.",
      "Tell us the occasion, the date and whatever you're dreaming of. Mira will take it from there.",
    ],
    occasions: [
      "Birthdays",
      "Weddings & showers",
      "Gatherings & events",
      "Just because",
    ],
    note: "A conversation first. No payment online — just tell us what you have in mind.",
    cta: "Place a Custom Order",
    imageAlt:
      "A layered celebration cake finished with fresh fruit and cream, set on a table.",
  },

  why: {
    eyebrow: "05 — Why Mira's",
    title: ["Made with care. ", { text: "In small batches.", em: true }] as Rich,
    intro: "No grand claims — just the standards we hold ourselves to.",
    pillars: [
      {
        title: "Made by hand",
        text: "From the first weigh-in to the last brush of wash, every bake gets a baker's attention. Care is the main ingredient; the rest is butter, flour and time.",
      },
      {
        title: "Small batches",
        text: "Quantities stay modest so quality does too. Bakes are planned around orders, not shelves, so what reaches you is at its best.",
      },
      {
        title: "A short list of good things",
        text: "Fewer, better ingredients, used with a light hand. We'd rather let the butter and vanilla do the talking.",
      },
      {
        title: "Made for your occasion",
        text: "Custom orders are a conversation, not a catalogue number. We'll ask what matters to you, then bake accordingly.",
      },
    ],
    footnote:
      "The short version: if it wouldn't be good enough for our own table, it doesn't leave the kitchen.",
  },

  testimonials: {
    eyebrow: "06 — Kind words",
    title: ["What's said at ", { text: "the table.", em: true }] as Rich,
    intro:
      "We'd rather show you real words from real customers than write our own. These spaces are saved for them.",
    // PLACEHOLDERS (never invented reviews). Replace with genuine quotes and
    // remove `placeholder: true`; add as many real reviews as you like.
    items: [
      {
        quote:
          "[A real customer's words go here — a sentence or two about what they ordered and how it tasted.]",
        name: "[Customer name]",
        detail: "[San Marcos, TX]",
        placeholder: true,
      },
      {
        quote: "[Another real review, shared with permission.]",
        name: "[Customer name]",
        detail: "[Kyle, TX]",
        placeholder: true,
      },
      {
        quote: "[A few words about a custom order.]",
        name: "[Customer name]",
        detail: "[Buda, TX]",
        placeholder: true,
      },
    ],
    note: "Real reviews are added as they're shared with permission. No stars, no scripts, no invented quotes.",
  },

  gallery: {
    eyebrow: "07 — From the kitchen",
    title: ["A peek at ", { text: "the everyday.", em: true }] as Rich,
    intro:
      "A few frames from the kitchen and the counter. Follow along to see what's coming out of the oven.",
    followLabel: "Follow on Instagram",
    // Placeholder photography. Swap the `image` keys for Mira's own photos and
    // update the captions/alt text. Clicking any tile opens a lightbox.
    items: [
      {
        image: "insta-1",
        alt: "Golden croissants cooling on a wire rack.",
        caption: "Buttery layers, cooling on the rack.",
      },
      {
        image: "insta-2",
        alt: "A stack of chocolate cookies tied with twine beside a small bottle of milk.",
        caption: "A little something for the biscuit tin.",
      },
      {
        image: "insta-3",
        alt: "A rustic apricot galette on a wooden board, with fresh eggs alongside.",
        caption: "Galette season, unofficially.",
      },
      {
        image: "insta-4",
        alt: "Croissants and pastries resting in a bakery display case.",
        caption: "A peek through the pastry case.",
      },
      {
        image: "insta-5",
        alt: "A plate of freshly baked cookies on a weathered wooden table.",
        caption: "Cookies, for the table's centre.",
      },
      {
        image: "insta-6",
        alt: "A baker in a linen apron holding a glass jar of flour in both hands.",
        caption: "Flour, water, salt, time.",
      },
    ],
  },

  finalCta: {
    eyebrow: "08 — Come hungry",
    title: ["Something good is in ", { text: "the oven.", em: true }] as Rich,
    text: "Start with the menu, or tell us what you're celebrating. Either way, there's a place at the table for you.",
    primary: "Explore the Menu",
    secondary: "Place a Custom Order",
  },

  footer: {
    blurb:
      "A small cottage bakery in San Marcos, Texas, making breads, pastries and cakes by hand — plus custom bakes for the days that matter.",
    exploreTitle: "Explore",
    visitTitle: "Visit & say hello",
    photoNote: "Placeholder photography via Pexels",
  },

  /* ---------------------------------- ABOUT --------------------------------- */
  about: {
    eyebrow: "Our story",
    title: ["Small by design. ", { text: "Personal by nature.", em: true }] as Rich,
    lead: "Mira's is a cottage bakery in San Marcos, Texas — a home kitchen, an early alarm and a real person behind every order.",
    asideLine:
      "A small bakery, a hot oven and a standing date with the first batch of the day.",
    story: {
      eyebrow: "How it began",
      title: "The story so far.",
      lead: "A cottage bakery is a small, home-based operation. That means fewer bakes, more attention and a baker you can actually talk to. What it doesn't tell you is who Mira is — that part is hers to tell.",
      imageAlt:
        "A baker in a floral apron working dough at a floured wooden table in a home kitchen.",
      imageCaption: "An early start, a floured bench, the first batch of the day.",
      noteTitle: "A note from Mira",
      noteTag: "Placeholder — add Mira's own words",
      note: [
        "[This is where Mira's story will live. A few sentences about how she started baking, what she loves to make and what led her to open a cottage bakery in San Marcos.]",
        "[Add a favourite memory, a baking belief, or a line about why this bakery exists. Two or three short paragraphs is plenty.]",
      ],
      signature: "— Mira",
    },
    beliefs: {
      eyebrow: "What we believe",
      title: ["A few things we ", { text: "hold to.", em: true }] as Rich,
      items: [
        {
          title: "Slow is a flavour.",
          text: "Time does things to dough that hurry can't. We're content to wait.",
        },
        {
          title: "Small is a feature.",
          text: "Small batches mean more attention and fewer compromises.",
        },
        {
          title: "Sugar, with restraint.",
          text: "Bakes that taste like their ingredients first and sweet second.",
        },
        {
          title: "Made to be shared.",
          text: "Food tastes better when there's more of it to go around.",
        },
      ],
    },
    particulars: {
      eyebrow: "The particulars",
      title: ["Good to ", { text: "know.", em: true }] as Rich,
      intro: "The small print, kept short.",
      // Placeholder values are flagged with `placeholder: true` so they appear
      // in a lighter, dashed style in the interface.
      items: [
        { label: "Based in", value: "San Marcos, Texas" },
        {
          label: "Baking days",
          value: "[Add your baking days here]",
          placeholder: true,
        },
        {
          label: "Order notice",
          value: "[Add your preferred lead time here]",
          placeholder: true,
        },
        {
          label: "Pickup",
          value:
            "By arrangement in San Marcos — the address and time are confirmed with every order.",
        },
        {
          label: "Markets & stockists",
          value: "[Add farmers' markets or shops, if any]",
          placeholder: true,
        },
        {
          label: "Say hello",
          value: "hello@mirasbakery.com",
          placeholder: true,
          email: true,
        },
      ],
      imageAlt:
        "A baker in a linen apron clapping flour from their hands over a floured work surface.",
      imageCaption: "Good baking is mostly patience, with flour on your sleeves.",
    },
    cta: {
      title: ["Have something ", { text: "in mind?", em: true }] as Rich,
      text: "A loaf for the weekend, a cake for a crowd, or a box of something for someone who needs it. Tell us what you're thinking.",
      primary: "Place a Custom Order",
      secondary: "Explore the Menu",
    },
  },

  /* ------------------------------ CUSTOM ORDERS ----------------------------- */
  custom: {
    eyebrow: "Custom orders",
    title: [
      "For the days that deserve ",
      { text: "a little more.", em: true },
    ] as Rich,
    lead: "A birthday you want to feel like theirs. A long table you're setting for twenty. A quiet Tuesday that could use a cake. Tell us what you have in mind and we'll shape it together.",
    visualLine: "A conversation first",
    visualText:
      "Custom baking works best as a chat. Share as much or as little as you know — we'll ask the rest.",
    imageAlt:
      "A layered celebration cake finished with fresh fruit and cream, set on a table.",
    occasionsLine:
      "Birthdays · Showers · Weddings · Gatherings · Just because",
    process: {
      eyebrow: "How it works",
      title: ["From idea to ", { text: "oven.", em: true }] as Rich,
      steps: [
        {
          title: "Tell us what you're dreaming of",
          text: "Use the form below to share the occasion, the date and any details you already have. A rough idea is plenty.",
        },
        {
          title: "We shape the details together",
          text: "Mira will reply to talk flavours, sizes, decorations and what's possible for your date.",
        },
        {
          title: "Pick up something special",
          text: "Once everything is confirmed, your bake is made for pickup in San Marcos.",
        },
      ],
    },
    form: {
      eyebrow: "Start a request",
      title: "Tell us about your order.",
      intro:
        "A few details are all we need to get the conversation started. Fields marked with * are required.",
      steps: ["The occasion", "The details", "Your details"],
      occasions: [
        "Birthday",
        "Wedding or shower",
        "Gathering or event",
        "Just because",
        "Something else",
      ],
      wants: ["Breads", "Pastries", "Cake", "Cookies or bars", "Not sure yet"],
      budgets: [
        "No set budget",
        "Under $50",
        "$50–$100",
        "$100–$250",
        "$250+",
        "Something else",
      ],
      referrals: [
        "A friend or family member",
        "Instagram",
        "Google",
        "Walked by or drove past",
        "Somewhere else",
      ],
      descriptionPlaceholder:
        "What are you hoping for? Flavours, colours, wording on top, the feeling you want — anything goes.",
      dietaryPlaceholder:
        "Allergies, dietary needs or anything the kitchen should know.",
      consentLabel:
        "I understand this is a request, not a confirmed order. Nothing is charged here, and Mira will reply to confirm details and availability.",
    },
    aside: {
      summaryTitle: "In your request",
      summaryEmpty:
        "Nothing from the menu yet — no problem. You can describe what you want entirely on your own terms.",
      goodToKnowTitle: "A few things to know",
      goodToKnow: [
        {
          label: "Lead time",
          value: "[Add your ideal notice period, e.g. one week]",
          placeholder: true,
        },
        {
          label: "Pickup",
          value:
            "In San Marcos; the address and time are confirmed with every order.",
        },
        {
          label: "Payment",
          value: "[Add how and when payment is taken]",
          placeholder: true,
        },
        {
          label: "Allergens",
          value: "[Add how the kitchen handles allergens]",
          placeholder: true,
        },
      ],
      contactTitle: "Prefer to write directly?",
    },
    email: {
      subject: "Custom order request",
      intro: "Hello Mira,",
      outro: "Thank you!",
    },
    readyTitle: "Your request is ready to send.",
    readyText:
      "This preview isn't connected to an inbox yet, so nothing has been sent automatically. Copy your request, or open it in your email app and send it to Mira.",
    sentTitle: "Thank you — your request is on its way.",
    sentText:
      "Mira reads every request herself and will reply to confirm details and availability.",
    copyLabel: "Copy request",
    copiedLabel: "Copied to clipboard",
    emailLabel: "Open email draft",
    editLabel: "Back to the form",
    anotherLabel: "Start another request",
  },

  notFound: {
    eyebrow: "404",
    title: "This page has gone back for seconds.",
    text: "We couldn't find that one. The menu, the story and custom orders are all still warm.",
    primary: "Back to home",
    secondary: "Explore the Menu",
  },
} as const;

export type Site = typeof site;
