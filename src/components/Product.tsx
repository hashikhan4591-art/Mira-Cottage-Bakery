import { ArrowUpRight, Plus } from "lucide-react";
import { useOrder } from "@/lib/order";
import { priceLine } from "@/content/menu";
import type { MenuItem } from "@/content/types";
import { Link } from "@/lib/router";
import { Photo } from "./ui";
import { cn } from "@/utils/cn";

const ASPECT = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[5/4]",
} as const;

/** Where "Start an inquiry" should take a guest (used for made-to-order cakes). */
function inquiryHref(item: MenuItem): string {
  return `/custom-orders?start=1${item.category === "cakes" ? "&want=Cake" : ""}`;
}

/**
 * Photo-led product card. Used for the featured row on the homepage, the
 * seasonal section and every photo item on the menu page.
 */
export function ProductCard({
  item,
  index,
  density = "feature",
  className,
}: {
  item: MenuItem;
  index?: number;
  density?: "feature" | "grid";
  className?: string;
}) {
  const { addItem } = useOrder();
  const aspect = item.aspect === "landscape" ? ASPECT.landscape : ASPECT.portrait;
  const inquiry = item.cta === "inquiry";

  return (
    <article className={cn("group", className)}>
      <div className={cn("relative overflow-hidden bg-oat", aspect)}>
        {item.image && (
          <Photo
            id={item.image}
            alt={item.alt ?? ""}
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.035]"
          />
        )}
        {item.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-espresso">
            {item.badge}
          </span>
        )}
      </div>

      <div className="mt-5">
        <div className="flex items-start justify-between gap-5">
          <div className="min-w-0">
            {index !== undefined && (
              <span className="block text-[0.64rem] font-semibold tracking-[0.22em] text-clay">
                {String(index).padStart(2, "0")}
              </span>
            )}
            <h3
              className={cn(
                "display leading-[1.03]",
                index !== undefined && "mt-1.5",
                density === "feature" ? "text-[1.65rem] sm:text-[1.9rem]" : "text-[1.4rem]",
              )}
            >
              {item.name}
            </h3>
          </div>
          <p className="mt-0.5 shrink-0 text-[0.9rem] font-semibold tabular-nums text-ink">
            {priceLine(item)}
          </p>
        </div>

        <p
          className={cn(
            "mt-2.5 text-[0.94rem] leading-[1.7] text-cocoa",
            density === "feature" ? "max-w-[31rem]" : "max-w-[36rem]",
          )}
        >
          {item.description}
        </p>

        <div className="mt-3.5">
          {inquiry ? (
            <Link to={inquiryHref(item)} className="text-link">
              Start an inquiry
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          ) : (
            <button type="button" onClick={() => addItem(item.id)} className="text-link">
              Add to request
              <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

/** Compact, photo-free menu row for simple items. */
export function ProductRow({ item }: { item: MenuItem }) {
  const { addItem } = useOrder();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="display text-[1.28rem] leading-tight">{item.name}</h3>
        <span className="shrink-0 text-[0.86rem] font-semibold tabular-nums text-ink">
          {priceLine(item)}
        </span>
      </div>
      <p className="mt-1.5 max-w-[34rem] text-[0.93rem] leading-[1.65] text-cocoa">
        {item.description}
      </p>
      <button type="button" onClick={() => addItem(item.id)} className="text-link mt-3">
        Add to request
        <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
      </button>
    </div>
  );
}
