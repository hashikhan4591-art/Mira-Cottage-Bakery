import { useEffect } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { findMenuItem, isAvailable, priceLine } from "@/content/menu";
import { useOrder } from "@/lib/order";
import { Link, useRouter } from "@/lib/router";
import { scrollToId } from "@/lib/helpers";
import { Photo, Reserved, Reveal, RichText } from "@/components/ui";
import CustomOrderForm from "@/components/CustomOrderForm";

export default function CustomOrders() {
  const c = site.custom;
  const { route } = useRouter();
  const query = route.query;
  const { lines } = useOrder();

  // Links across the site use /custom-orders?start=1 so a guest who has already
  // decided to order lands straight on the form instead of re-reading the hero.
  useEffect(() => {
    if (query.get("start") !== "1") return;
    const timer = window.setTimeout(() => scrollToId("request", "auto"), 120);
    return () => window.clearTimeout(timer);
  }, [query]);

  const basketRows = lines.flatMap((line) => {
    const item = findMenuItem(line.id);
    return item && isAvailable(item) ? [{ item, qty: line.qty }] : [];
  });

  return (
    <>
      {/* ------------------------------------------------------------ hero -- */}
      <section className="bg-paper pt-10 sm:pt-14 lg:pt-20">
        <div className="shell grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7 xl:col-span-6">
            <Reveal>
              <p className="eyebrow text-clay">{c.eyebrow}</p>
              <h1 className="display t-page mt-6 max-w-[13ch]">
                <RichText parts={c.title} />
              </h1>
            </Reveal>
            <Reveal delay={90}>
              <p className="mt-7 max-w-[34rem] text-[1.04rem] leading-[1.78] text-cocoa">{c.lead}</p>
            </Reveal>
            <Reveal delay={150} className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => scrollToId("request")}
                className="btn btn-primary self-start sm:self-auto"
              >
                Start your request
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <p className="hand max-w-[13rem] text-[1.5rem] leading-[1.1] text-clay">
                {c.visualLine}
              </p>
            </Reveal>
            <Reveal delay={200} className="mt-9 hidden lg:block">
              <p className="max-w-[30rem] text-[0.95rem] leading-[1.75] text-cocoa/85">
                {c.visualText}
              </p>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-5 lg:col-start-8 xl:col-start-8">
            <figure className="relative">
              <Photo
                id="celebration-cake"
                alt={c.imageAlt}
                priority
                className="aspect-[4/5] w-full object-cover"
              />
              <figcaption className="hand absolute bottom-5 left-5 right-5 text-[1.6rem] leading-none text-cream drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                Made for the occasion.
              </figcaption>
            </figure>
            <p className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-cocoa/80">
              {c.occasionsLine}
            </p>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- process -- */}
      <section className="mt-14 border-y border-line bg-cream py-16 sm:mt-16 sm:py-20">
        <div className="shell grid gap-y-9 lg:grid-cols-12 lg:gap-x-8">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-clay">{c.process.eyebrow}</p>
            <h2 className="display mt-6 text-[2.1rem] leading-[1.02] sm:text-[2.4rem]">
              <RichText parts={c.process.title} />
            </h2>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="grid gap-y-8 sm:grid-cols-3 sm:gap-x-8">
              {c.process.steps.map((step, index) => (
                <Reveal
                  as="li"
                  key={step.title}
                  delay={index * 90}
                  className="border-t border-ink/15 pt-5"
                >
                  <span className="text-[0.66rem] font-semibold tracking-[0.22em] text-clay">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display mt-3 text-[1.45rem] leading-[1.08]">{step.title}</h3>
                  <p className="mt-3 text-[0.93rem] leading-[1.7] text-cocoa">{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ form -- */}
      <section
        id="request"
        aria-labelledby="request-title"
        className="scroll-mt-28 bg-paper py-16 sm:py-20 lg:py-24"
      >
        <div className="shell grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <CustomOrderForm />
          </div>

          <aside aria-label="Request details" className="lg:col-span-4 lg:col-start-9">
            <div className="space-y-9 lg:sticky lg:top-28">
              <div>
                <p className="eyebrow text-clay">{c.aside.summaryTitle}</p>
                {basketRows.length > 0 ? (
                  <>
                    <ul className="mt-5 space-y-3">
                      {basketRows.map(({ item, qty }) => (
                        <li key={item.id} className="flex items-baseline justify-between gap-4">
                          <span className="text-[0.94rem] leading-[1.55] text-cocoa">
                            <span className="font-semibold tabular-nums text-ink">{qty} &times;</span>{" "}
                            {item.name}
                          </span>
                          <span className="shrink-0 text-[0.82rem] font-semibold tabular-nums text-cocoa">
                            {priceLine(item)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/menu" className="text-link mt-5">
                      Add something else
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="mt-4 text-[0.94rem] leading-[1.75] text-cocoa">
                      {c.aside.summaryEmpty}
                    </p>
                    <Link to="/menu" className="text-link mt-5">
                      Browse the menu
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </Link>
                  </>
                )}
              </div>

              <div className="border-t border-ink/15 pt-6">
                <h2 className="eyebrow text-clay">{c.aside.goodToKnowTitle}</h2>
                <dl className="mt-5 space-y-5">
                  {c.aside.goodToKnow.map((row) => (
                    <div key={row.label}>
                      <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-cocoa/70">
                        {row.label}
                      </dt>
                      <dd className="mt-1.5 text-[0.93rem] leading-[1.68] text-cocoa">
                        {row.value}
                        {"placeholder" in row && row.placeholder && (
                          <Reserved className="ml-2 align-middle">To confirm</Reserved>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border-t border-ink/15 pt-6">
                <h2 className="eyebrow text-clay">{c.aside.contactTitle}</h2>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="display mt-4 inline-block break-words text-[1.35rem] leading-tight text-ink underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:text-clay"
                >
                  {site.contact.email}
                </a>
                <p className="mt-3 text-[0.92rem] leading-[1.7] text-cocoa">{site.contact.reply}</p>
                <p className="mt-4">
                  <Reserved>Placeholder inbox</Reserved>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
