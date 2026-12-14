import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  itemsInCategory,
  menuCategories,
  menuPage,
  seasonalItems,
  visibleMenuItems,
} from "@/content/menu";
import { site } from "@/content/site";
import { Link, useRouter } from "@/lib/router";
import { ProductCard, ProductRow } from "@/components/Product";
import { Reveal, Reserved, RichText } from "@/components/ui";
import { cn } from "@/utils/cn";

export default function MenuPage() {
  const { route, navigate } = useRouter();
  const requested = route.query.get("category");
  const activeId =
    requested && menuCategories.some((category) => category.id === requested)
      ? requested
      : "all";

  // Choosing a category updates the address (shareable, refresh-safe) without
  // pushing a new history entry or jumping the page.
  const select = (id: string) => {
    navigate(id === "all" ? "/menu" : `/menu?category=${id}`, {
      replace: true,
      scroll: false,
    });
  };

  const categories =
    activeId === "all"
      ? menuCategories.filter((category) => itemsInCategory(category.id).length > 0)
      : menuCategories.filter((category) => category.id === activeId);

  const tabs = [
    { id: "all", name: "Everything", count: visibleMenuItems().length },
    ...menuCategories.map((category) => ({
      id: category.id,
      name: category.name,
      count:
        category.id === "seasonal"
          ? seasonalItems().length
          : itemsInCategory(category.id).length,
    })),
  ];

  // Optional Toast Online Ordering shortcut: paste a Toast page URL into the
  // content file and it appears here. No live Toast sync is built in.
  const toastUrl: string = site.ordering.toastOnlineOrderingUrl;

  return (
    <>
      {/* ------------------------------------------------------------ hero -- */}
      <section className="bg-paper pb-8 pt-10 sm:pt-14 lg:pb-10 lg:pt-20">
        <div className="shell">
          <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-clay">{menuPage.eyebrow}</p>
              <h1 className="display t-page mt-6">
                <RichText parts={menuPage.title} />
              </h1>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.8rem] leading-relaxed text-cocoa/85">
                <Reserved>Sample menu</Reserved>
                <span>{menuPage.sampleNote}</span>
              </p>
            </Reveal>
            <Reveal delay={90} className="lg:col-span-4 lg:col-start-9">
              <p className="max-w-[28rem] text-[1.02rem] leading-[1.78] text-cocoa">
                {menuPage.lead}
              </p>
              {toastUrl && (
                <a
                  href={toastUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link mt-6"
                >
                  Order online
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </a>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- menu list -- */}
      <section className="bg-paper pb-16 pt-4 sm:pt-6 lg:pb-20" aria-label="Menu">
        <div className="shell">
          <div
            role="group"
            aria-label={menuPage.tabsLabel}
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {tabs.map((tab) => {
              const active = activeId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => select(tab.id)}
                  aria-pressed={active}
                  className={cn(
                    "chip shrink-0 gap-2 whitespace-nowrap px-4 py-2 text-[0.82rem]",
                    active &&
                      "border-espresso bg-espresso text-cream hover:border-espresso hover:text-cream",
                  )}
                >
                  {tab.name}
                  <span
                    className={cn(
                      "text-[0.66rem] font-semibold tabular-nums tracking-[0.08em]",
                      active ? "text-cream/65" : "text-clay",
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-12 space-y-20 sm:mt-16 sm:space-y-24 lg:space-y-28">
            {categories.map((category) => {
              const items = itemsInCategory(category.id);
              const photoItems = items.filter((item) => item.image);
              const rowItems = items.filter((item) => !item.image);
              const titleId = `category-${category.id}-title`;

              return (
                <section key={category.id} aria-labelledby={titleId}>
                  <Reveal
                    as="header"
                    className="grid gap-y-3 border-t border-ink/15 pt-5 lg:grid-cols-12 lg:items-baseline lg:gap-x-8"
                  >
                    <h2
                      id={titleId}
                      className="display flex items-baseline gap-4 text-[2rem] leading-none sm:text-[2.2rem] lg:col-span-6"
                    >
                      <span className="shrink-0 font-sans text-[0.66rem] font-semibold tracking-[0.2em] text-clay">
                        {category.number}
                      </span>
                      {category.name}
                    </h2>
                    <p className="text-[0.95rem] leading-[1.7] text-cocoa lg:col-span-5 lg:col-start-8">
                      {category.blurb}
                    </p>
                    {category.note && (
                      <p className="text-[0.93rem] italic leading-[1.7] text-cocoa/85 lg:col-span-7 lg:col-start-1 lg:mt-1">
                        {category.note}
                      </p>
                    )}
                  </Reveal>

                  {photoItems.length > 0 && (
                    <div className="mt-9 grid items-start gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
                      {photoItems.map((item, index) => (
                        <Reveal key={item.id} delay={(index % 3) * 80}>
                          <ProductCard item={item} density="grid" />
                        </Reveal>
                      ))}
                    </div>
                  )}

                  {rowItems.length > 0 && (
                    <div className="mt-9 grid gap-x-10 gap-y-8 border-t border-line pt-8 sm:grid-cols-2 lg:mt-10">
                      {rowItems.map((item) => (
                        <ProductRow key={item.id} item={item} />
                      ))}
                    </div>
                  )}

                  {items.length === 0 && (
                    <p className="mt-8 max-w-[34rem] text-[0.98rem] leading-[1.75] text-cocoa">
                      Nothing here right now — check back soon, or ask about a custom order.
                    </p>
                  )}
                </section>
              );
            })}
          </div>

          <Reveal className="mt-16 max-w-[42rem] border-l-2 border-clay/70 pl-6 sm:mt-20 lg:mt-24">
            <p className="display text-[1.45rem] leading-none">{menuPage.kitchenTitle}</p>
            <p className="mt-3 text-[0.96rem] leading-[1.75] text-cocoa">{menuPage.kitchenText}</p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- cross-sell -- */}
      <section className="border-y border-line bg-cream">
        <div className="shell grid gap-y-6 py-12 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-x-8">
          <Reveal className="lg:col-span-7">
            <h2 className="display text-[2rem] leading-[1.05] sm:text-[2.4rem]">
              {menuPage.crossSell}
            </h2>
            <p className="mt-3 max-w-[38rem] text-[0.98rem] leading-[1.75] text-cocoa">
              {menuPage.crossSellText}
            </p>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            <Link to="/custom-orders?start=1" className="btn btn-primary">
              {menuPage.crossSellCta}
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- ordering -- */}
      <section className="bg-paper py-16 sm:py-20 lg:py-24" aria-labelledby="ordering-title">
        <div className="shell grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-clay">{menuPage.stepsEyebrow}</p>
            <h2 id="ordering-title" className="display mt-6 text-[2.2rem] leading-[1.02] sm:text-[2.6rem]">
              <RichText parts={menuPage.stepsTitle} />
            </h2>
            <p className="mt-5 max-w-[25rem] text-[0.92rem] leading-[1.7] text-cocoa">
              {menuPage.stepsNote}
            </p>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <ol className="grid gap-y-8 sm:grid-cols-3 sm:gap-x-8">
              {menuPage.steps.map((step, index) => (
                <Reveal
                  as="li"
                  key={step.title}
                  delay={index * 90}
                  className="border-t border-ink/15 pt-5"
                >
                  <span className="text-[0.66rem] font-semibold tracking-[0.22em] text-clay">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display mt-3 text-[1.5rem] leading-[1.08]">{step.title}</h3>
                  <p className="mt-3 text-[0.93rem] leading-[1.7] text-cocoa">{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
