import { useCallback, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { featuredItems, seasonalItems } from "@/content/menu";
import { Link } from "@/lib/router";
import { ProductCard } from "@/components/Product";
import Lightbox from "@/components/Lightbox";
import { Photo, Reserved, Reveal, RichText, Seal, Wheat } from "@/components/ui";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ HERO -- */
function Hero() {
  const { hero } = site;
  return (
    <section className="relative overflow-hidden bg-paper">
      <Wheat
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 left-[-2rem] hidden h-[32rem] rotate-[20deg] text-oat lg:block"
      />
      <div className="shell relative grid gap-y-11 pb-16 pt-9 sm:pt-12 lg:grid-cols-12 lg:gap-x-8 lg:pb-0 lg:pt-0">
        <div className="hero-copy relative z-10 lg:col-span-7 lg:flex lg:flex-col lg:justify-center lg:py-16 xl:col-span-6 xl:py-20 xl:pr-10">
          <p className="eyebrow text-clay">{hero.eyebrow}</p>
          <h1 className="display t-hero mt-6 sm:mt-7">
            <span className="block">{hero.titleTop}</span>
            <span className="block text-clay">
              <RichText parts={hero.titleBottom} />
            </span>
          </h1>
          <p className="mt-5 max-w-[33rem] text-[1.02rem] leading-[1.78] text-cocoa sm:mt-7 sm:text-[1.08rem]">
            {hero.lead}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
            <Link to="/menu" className="btn btn-primary">
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
            <Link to="/custom-orders?start=1" className="btn btn-outline">
              {hero.secondaryCta}
            </Link>
          </div>
          <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-cocoa sm:mt-10">
            {hero.facts.map((fact, index) => (
              <li key={fact} className="flex items-center gap-5">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-1 w-1 rounded-full bg-clay/70 sm:block"
                  />
                )}
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-shot relative lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:flex">
          <figure className="relative h-[56vh] min-h-[360px] max-h-[600px] w-full overflow-hidden bg-oat sm:h-[68vh] sm:min-h-[440px] lg:h-auto lg:max-h-none lg:min-h-[640px]">
            <Photo
              id="hero-bread"
              alt={hero.imageAlt}
              priority
              className="h-full w-full object-cover object-[center_42%]"
            />
            <figcaption className="absolute bottom-6 left-5 max-w-[60%] text-cream sm:left-8">
              <span className="hand text-[1.7rem] leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-[2rem]">
                {hero.imageCaption}
              </span>
            </figcaption>
            <Seal className="absolute bottom-6 right-5 h-24 w-24 sm:right-8 sm:h-28 sm:w-28 lg:h-32 lg:w-32" />
          </figure>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- TICKER -- */
function Ticker() {
  const labels = [
    ...featuredItems().map((item) => item.name),
    ...seasonalItems().map((item) => item.name),
    "Made by hand in San Marcos, Texas",
  ];
  const group = (duplicate: boolean) => (
    <div className={cn("marquee-group", duplicate && "marquee-dup")}>
      {labels.map((label, index) => (
        <span key={`${label}-${index}`} className="flex items-center">
          <span className="display whitespace-nowrap px-6 text-[1.22rem] italic leading-none text-cream/90 sm:px-8 sm:text-[1.4rem]">
            {label}
          </span>
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-honey" />
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden="true" className="marquee border-y border-cream/10 bg-espresso py-5 text-cream">
      <div className="marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- STORY -- */
function Story() {
  const s = site.story;
  return (
    <section aria-labelledby="home-story-title" className="relative bg-paper py-20 sm:py-24 lg:py-32">
      <div className="shell grid gap-y-16 lg:grid-cols-12 lg:gap-x-8">
        <Reveal className="lg:col-span-6 xl:col-span-5">
          <figure className="relative mx-auto w-full max-w-[29rem] pb-14 lg:mx-0 lg:max-w-none">
            <div className="w-[86%] overflow-hidden bg-oat">
              <Photo
                id="story-tear"
                alt={s.imageAltTear}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-[46%] border-[6px] border-paper bg-paper shadow-[0_24px_50px_-26px_rgba(36,22,15,0.5)]">
              <Photo
                id="story-kitchen"
                alt={s.imageAltKitchen}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <figcaption className="hand absolute bottom-0 left-0 text-[1.45rem] leading-none text-cocoa">
              Torn by hand, always.
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-6 xl:col-span-6 xl:col-start-7">
          <Reveal>
            <p className="eyebrow text-clay">{s.eyebrow}</p>
            <h2 id="home-story-title" className="display t-display mt-6">
              <RichText parts={s.title} />
            </h2>
          </Reveal>
          <Reveal delay={90} className="mt-7 space-y-5">
            {s.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[34rem] text-[1rem] leading-[1.78] text-cocoa">
                {paragraph}
              </p>
            ))}
          </Reveal>
          <Reveal
            delay={160}
            className="mt-9 max-w-[35rem] border-l-2 border-clay/70 bg-cream/70 py-5 pl-6 pr-5 sm:pl-7"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h3 className="display text-[1.55rem] leading-none">{s.noteTitle}</h3>
              <Reserved>Placeholder — add Mira&rsquo;s words</Reserved>
            </div>
            <p className="mt-3 text-[0.96rem] leading-[1.75] text-cocoa">{s.notePlaceholder}</p>
            <p className="hand mt-6 text-[1.9rem] leading-none text-ink" aria-hidden="true">
              Mira
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-8">
            <Link to="/about" className="text-link">
              {s.cta}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- FEATURED -- */
function Featured() {
  const f = site.featured;
  const items = featuredItems();
  if (!items.length) return null;

  // A staggered magazine grid: 7 columns, 4, 4, 4. Extra items fall back to a
  // simple four-column rhythm so adding a featured bake never breaks the layout.
  const placements = [
    "lg:col-span-7 lg:col-start-1",
    "lg:col-span-4 lg:col-start-9 lg:mt-24",
    "lg:col-span-4 lg:col-start-2 lg:mt-4",
    "lg:col-span-4 lg:col-start-8 lg:mt-24",
  ];

  return (
    <section aria-labelledby="home-featured-title" className="border-t border-line bg-cream py-20 sm:py-24 lg:py-32">
      <div className="shell">
        <div className="grid gap-y-7 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-clay">{f.eyebrow}</p>
            <h2 id="home-featured-title" className="display t-display mt-6">
              <RichText parts={f.title} />
            </h2>
          </Reveal>
          <Reveal delay={90} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[27rem] text-[0.98rem] leading-[1.75] text-cocoa">{f.intro}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-y-14 sm:grid-cols-2 sm:gap-x-8 lg:mt-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
          {items.map((item, index) => (
            <Reveal
              key={item.id}
              delay={(index % 2) * 90}
              className={placements[index] ?? "lg:col-span-4"}
            >
              <ProductCard item={item} index={index + 1} />
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={80}
          className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line pt-7 sm:flex-row sm:items-center lg:mt-20"
        >
          <div>
            <p className="display text-[1.5rem] leading-none">{f.closingTitle}</p>
            <p className="mt-2 max-w-[38rem] text-[0.95rem] leading-[1.7] text-cocoa">
              {f.closingText}
            </p>
          </div>
          <Link to="/menu" className="btn btn-outline shrink-0">
            {f.cta}
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- SEASONAL -- */
function Seasonal() {
  const s = site.seasonal;
  const items = seasonalItems();
  const twoOrFewer = items.length <= 2;

  return (
    <section aria-labelledby="home-seasonal-title" className="border-t border-ink/10 bg-butter py-20 sm:py-24 lg:py-32">
      <div className="shell">
        <div className="grid gap-y-7 lg:grid-cols-12 lg:gap-x-8">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-clay">{s.eyebrow}</p>
            <h2 id="home-seasonal-title" className="display t-display mt-6">
              <RichText parts={s.title} />
            </h2>
            <p className="hand mt-5 text-[1.6rem] leading-none text-clay/90">
              When it&rsquo;s gone, it&rsquo;s gone.
            </p>
          </Reveal>
          <Reveal delay={90} className="space-y-4 lg:col-span-4 lg:col-start-9 lg:self-end">
            {s.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[0.98rem] leading-[1.75] text-cocoa">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        {items.length > 0 ? (
          <>
            <Reveal className="mt-12 flex items-center gap-4 border-t border-ink/15 pt-5">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
              <p className="eyebrow text-cocoa">{s.listNote}</p>
            </Reveal>
            <div
              className={cn(
                "mt-9 grid gap-y-14 sm:grid-cols-2 sm:gap-x-8",
                twoOrFewer ? "lg:grid-cols-12 lg:gap-x-8" : "lg:grid-cols-3 lg:gap-x-8",
              )}
            >
              {items.map((item, index) => (
                <Reveal
                  key={item.id}
                  delay={(index % 3) * 90}
                  className={cn(
                    twoOrFewer
                      ? index === 0
                        ? "lg:col-span-5"
                        : index === 1
                          ? "lg:col-span-6 lg:col-start-7 lg:mt-24"
                          : "lg:col-span-4"
                      : index % 3 === 1
                        ? "lg:mt-14"
                        : "",
                  )}
                >
                  <ProductCard item={item} density={twoOrFewer ? "feature" : "grid"} />
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-12 max-w-[36rem] border-t border-ink/15 pt-6 text-[1rem] leading-[1.75] text-cocoa">
            {s.emptyText}
          </p>
        )}

        <Reveal delay={80} className="mt-14 lg:mt-16">
          <Link to="/menu?category=seasonal" className="btn btn-outline">
            {s.cta}
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- CUSTOM ORDERS -- */
function CustomTeaser() {
  const c = site.customTeaser;
  return (
    <section aria-labelledby="home-custom-title" className="overflow-hidden bg-clay-deep text-cream">
      <div className="shell grid lg:grid-cols-12 lg:gap-x-8">
        <div className="order-2 py-16 sm:py-20 lg:order-1 lg:col-span-6 lg:py-28">
          <Reveal>
            <p className="eyebrow text-butter">{c.eyebrow}</p>
            <h2 id="home-custom-title" className="display t-display mt-6 text-cream">
              <RichText parts={c.title} />
            </h2>
          </Reveal>
          <Reveal delay={80} className="mt-7 space-y-4">
            {c.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[31rem] text-[1rem] leading-[1.78] text-cream/85">
                {paragraph}
              </p>
            ))}
          </Reveal>
          <Reveal delay={140} className="mt-8">
            <ul className="flex flex-wrap gap-2.5">
              {c.occasions.map((occasion) => (
                <li
                  key={occasion}
                  className="rounded-full border border-cream/25 px-4 py-1.5 text-[0.78rem] tracking-wide text-cream/90"
                >
                  {occasion}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={180} className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
            <Link to="/custom-orders?start=1" className="btn btn-light shrink-0">
              {c.cta}
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
            <p className="hand max-w-[17rem] text-[1.45rem] leading-[1.12] text-butter/95">{c.note}</p>
          </Reveal>
        </div>

        <div className="band-photo relative order-1 min-h-[300px] sm:min-h-[400px] lg:order-2 lg:col-span-6 lg:col-start-7 lg:min-h-[660px]">
          <Photo
            id="celebration-cake"
            alt={c.imageAlt}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-clay-deep/30"
          />
          <p className="hand absolute bottom-6 left-6 right-6 text-[1.6rem] leading-none text-cream drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] lg:bottom-8 lg:left-10">
            Made for the occasion.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ WHY -- */
function Why() {
  const w = site.why;
  return (
    <section aria-labelledby="home-why-title" className="bg-paper py-20 sm:py-24 lg:py-32">
      <div className="shell grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-clay">{w.eyebrow}</p>
          <h2 id="home-why-title" className="display t-display mt-6">
            <RichText parts={w.title} />
          </h2>
          <p className="mt-6 max-w-[26rem] text-[1rem] leading-[1.78] text-cocoa">{w.intro}</p>
          <p className="hand mt-8 max-w-[21rem] text-[1.5rem] leading-[1.25] text-cocoa">
            {w.footnote}
          </p>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {w.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 80} className="border-t border-ink/15 pt-5">
                <span className="text-[0.66rem] font-semibold tracking-[0.22em] text-clay">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-3 text-[1.6rem] leading-[1.06]">{pillar.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-[1.72] text-cocoa">{pillar.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- TESTIMONIALS -- */
function Testimonials() {
  const t = site.testimonials;
  return (
    <section aria-labelledby="home-testimonials-title" className="border-y border-line bg-sage-soft py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <div className="grid gap-y-7 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-clay">{t.eyebrow}</p>
            <h2 id="home-testimonials-title" className="display t-display mt-6">
              <RichText parts={t.title} />
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[27rem] text-[0.98rem] leading-[1.75] text-cocoa">{t.intro}</p>
          </Reveal>
        </div>

        <ul className="mt-11 grid gap-5 sm:mt-14 md:grid-cols-3 md:gap-6">
          {t.items.map((item, index) => (
            <Reveal as="li" key={index} delay={index * 90} className="flex">
              <figure className="flex w-full flex-col border border-dashed border-sage/70 bg-cream/50 p-6 sm:p-7">
                <span aria-hidden="true" className="display text-[3.4rem] leading-[0.7] text-sage">
                  &ldquo;
                </span>
                <blockquote className="display mt-3 text-[1.32rem] italic leading-[1.35] text-cocoa/90">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-auto pt-7">
                  <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-cocoa">
                    {item.name}
                  </span>
                  <span className="mt-1.5 block text-[0.84rem] text-cocoa/75">{item.detail}</span>
                  <Reserved className="mt-4">Awaiting a real review</Reserved>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={100} className="mt-8 flex items-start gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
          <p className="max-w-[46rem] text-[0.86rem] leading-[1.7] text-cocoa/85">{t.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- GALLERY -- */
function Gallery() {
  const g = site.gallery;
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  const change = useCallback((next: number) => setActive(next), []);
  const instagram = site.socials.find((social) => social.label === "Instagram");

  return (
    <section aria-labelledby="home-gallery-title" className="bg-paper py-20 sm:py-24 lg:py-32">
      <div className="shell">
        <div className="grid gap-y-7 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-clay">{g.eyebrow}</p>
            <h2 id="home-gallery-title" className="display t-display mt-6">
              <RichText parts={g.title} />
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[27rem] text-[0.98rem] leading-[1.75] text-cocoa">{g.intro}</p>
            {instagram && (
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                title={instagram.placeholder ? "Placeholder link — add Mira's real profile" : undefined}
                className="text-link mt-5"
              >
                {g.followLabel}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            )}
          </Reveal>
        </div>

        <ul className="mt-11 grid grid-cols-2 gap-2.5 sm:mt-14 sm:grid-cols-3 sm:gap-3 xl:grid-cols-6">
          {g.items.map((item, index) => (
            <Reveal as="li" key={item.image} delay={(index % 6) * 60}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-haspopup="dialog"
                aria-label={`Open a larger photo — ${item.alt}`}
                className="group relative block w-full overflow-hidden bg-oat"
              >
                <Photo
                  id={item.image}
                  alt={item.alt}
                  className="aspect-square w-full object-cover transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.06]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 bottom-3 text-left text-[0.72rem] leading-snug text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {item.caption}
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      {active !== null && (
        <Lightbox items={g.items} index={active} onClose={close} onIndexChange={change} />
      )}
    </section>
  );
}

/* ------------------------------------------------------------- FINAL CTA -- */
function FinalCta() {
  const c = site.finalCta;
  return (
    <section aria-labelledby="home-final-title" className="relative overflow-hidden bg-espresso text-cream">
      <Wheat
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-8 hidden h-[130%] rotate-[-24deg] text-cream/[0.06] lg:block"
      />
      <div className="shell relative py-20 sm:py-24 lg:py-32">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-butter">{c.eyebrow}</p>
            <h2 id="home-final-title" className="display t-display mt-6 text-cream">
              <RichText parts={c.title} />
            </h2>
            <p className="mt-6 max-w-[33rem] text-[1.02rem] leading-[1.78] text-cream/80">{c.text}</p>
          </Reveal>
          <Reveal delay={100} className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:col-start-9 lg:flex-col xl:flex-row">
            <Link to="/menu" className="btn btn-light">
              {c.primary}
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
            <Link to="/custom-orders?start=1" className="btn btn-outline-light">
              {c.secondary}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Story />
      <Featured />
      <Seasonal />
      <CustomTeaser />
      <Why />
      <Testimonials />
      <Gallery />
      <FinalCta />
    </>
  );
}
