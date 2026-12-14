import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { images } from "@/content/images";
import type { Rich } from "@/content/types";
import { cn } from "@/utils/cn";

/* Renders rich text: plain strings stay roman, { em: true } runs turn italic. */
export function RichText({ parts }: { parts: Rich }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          <span key={index}>{part}</span>
        ) : part.em ? (
          <em key={index}>{part.text}</em>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  );
}

/* An optimised, layout-shift-free photo from the image manifest. */
export function Photo({
  id,
  alt,
  className,
  priority = false,
}: {
  id: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const img = images[id];
  if (!img) return null;
  // In this single-file build every photo is already embedded as a data URI, so
  // lazy loading would only defer decoding (and can cause late pop-in). Eager-
  // load inlined photos; keep lazy loading for any future hosted image URLs.
  const inlined = img.src.startsWith("data:");
  return (
    <img
      src={img.src}
      alt={alt}
      width={img.width}
      height={img.height}
      loading={priority || inlined ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}

/* Fades content up the first time it scrolls into view. */
export function Reveal({
  as = "div",
  delay = 0,
  className,
  children,
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Component = as;
  return (
    <Component
      ref={ref as never}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Component>
  );
}

/* A visible, honest marker for copy that is waiting on Mira's real details. */
export function Reserved({
  children = "Placeholder",
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return <span className={cn("reserved-tag", className)}>{children}</span>;
}

/* A hand-drawn wheat sprig used in the seals and as a quiet ornament. */
export function Wheat({ className }: { className?: string }) {
  const grains = [
    { y: 32, w: 7.5 },
    { y: 26.5, w: 6.8 },
    { y: 21, w: 6 },
    { y: 15.5, w: 5 },
  ];
  return (
    <svg
      viewBox="0 0 24 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-auto", className)}
    >
      <path d="M12 38.5V9" />
      {grains.map(({ y, w }) => (
        <g key={y}>
          <path d={`M12 ${y} C${12 - w} ${y - 1.5} ${12 - w - 1.4} ${y - 5.5} ${12 - w - 1.2} ${y - 9} C${12 - 3} ${y - 7} ${12 - 0.8} ${y - 3.5} 12 ${y}`} />
          <path d={`M12 ${y} C${12 + w} ${y - 1.5} ${12 + w + 1.4} ${y - 5.5} ${12 + w + 1.2} ${y - 9} C${12 + 3} ${y - 7} ${12 + 0.8} ${y - 3.5} 12 ${y}`} />
        </g>
      ))}
      <path d="M12 11 C9.6 8 10.4 4 12 1.5 C13.6 4 14.4 8 12 11 Z" />
    </svg>
  );
}

/* Rotating "made by hand" seal. Decorative; hidden from assistive tech. */
export function Seal({ className }: { className?: string }) {
  const rawId = useId();
  const id = `seal-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative grid aspect-square place-items-center rounded-full bg-cream text-espresso shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)]",
        className,
      )}
    >
      <svg viewBox="0 0 200 200" className="seal-spin absolute inset-0 h-full w-full">
        <defs>
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text
          fill="currentColor"
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: "12.5px",
            fontWeight: 600,
            letterSpacing: "0.16em",
          }}
        >
          <textPath href={`#${id}`} startOffset="0" textLength="462" lengthAdjust="spacing">
            MADE BY HAND · SMALL BATCHES · SAN MARCOS, TEXAS ·
          </textPath>
        </text>
      </svg>
      <Wheat className="relative w-[21%] text-clay" />
    </div>
  );
}
