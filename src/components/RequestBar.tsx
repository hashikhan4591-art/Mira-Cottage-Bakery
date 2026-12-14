import { ArrowRight } from "lucide-react";
import { useOrder } from "@/lib/order";
import { formatMoney } from "@/lib/helpers";

/**
 * Mobile-only bar that appears once something is in the request list, so the
 * next step is always one thumb-tap away.
 */
export default function RequestBar() {
  const { count, estimate, isOpen, openDrawer } = useOrder();
  if (count === 0 || isOpen) return null;

  return (
    <div
      className="anim-fade-up fixed inset-x-0 bottom-0 z-40 border-t border-cream/10 bg-espresso text-cream lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <div className="min-w-0">
          <p className="text-[0.6rem] font-semibold uppercase leading-none tracking-[0.2em] text-butter">
            Your request
          </p>
          <p className="mt-1.5 text-[0.82rem] leading-none text-cream/85">
            {count} {count === 1 ? "item" : "items"} · est. {formatMoney(estimate)}
          </p>
        </div>
        <button
          type="button"
          onClick={openDrawer}
          aria-haspopup="dialog"
          className="btn btn-light btn-sm shrink-0"
        >
          Review
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}
