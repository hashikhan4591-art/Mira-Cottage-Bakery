import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useBodyLock, useFocusTrap } from "@/lib/hooks";
import { Photo } from "./ui";

export interface GalleryItem {
  image: string;
  alt: string;
  caption: string;
}

/** Accessible photo viewer for the social gallery: keyboard + swipe-like arrows. */
export default function Lightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: {
  items: readonly GalleryItem[];
  index: number;
  onClose: () => void;
  onIndexChange: (next: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const total = items.length;
  const item = items[index];

  useBodyLock(true);
  useFocusTrap(true, dialogRef, onClose);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") onIndexChange((index - 1 + total) % total);
      if (event.key === "ArrowRight") onIndexChange((index + 1) % total);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, total, onIndexChange]);

  if (!item) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      tabIndex={-1}
      className="anim-fade fixed inset-0 z-[90] flex flex-col bg-espresso/95 text-cream outline-none backdrop-blur-sm"
    >
      <div className="flex shrink-0 items-center justify-between px-5 py-4 sm:px-8">
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cream/70">
          {index + 1} / {total}
        </span>
        <button
          data-autofocus
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 transition-colors hover:bg-cream hover:text-espresso"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <div
        className="flex min-h-0 flex-1 items-center justify-center px-4 pb-2 sm:px-16"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <figure className="anim-fade flex max-h-full flex-col items-center">
          <Photo
            key={item.image}
            id={item.image}
            alt={item.alt}
            priority
            className="max-h-[62vh] w-auto max-w-[88vw] object-contain shadow-2xl sm:max-h-[68vh]"
          />
          <figcaption className="mt-5 max-w-[34rem] text-center">
            <p className="hand text-[1.55rem] leading-tight text-butter">{item.caption}</p>
          </figcaption>
        </figure>
      </div>

      <div className="flex shrink-0 items-center justify-center gap-4 px-5 pb-7 sm:pb-9">
        <button
          type="button"
          onClick={() => onIndexChange((index - 1 + total) % total)}
          aria-label="Previous photo"
          className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 transition-colors hover:bg-cream hover:text-espresso"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => onIndexChange((index + 1) % total)}
          aria-label="Next photo"
          className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 transition-colors hover:bg-cream hover:text-espresso"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
