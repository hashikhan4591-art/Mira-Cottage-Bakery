import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { site } from "@/content/site";
import { Link, useRouter } from "@/lib/router";
import { useOrder } from "@/lib/order";
import { useBodyLock, useFocusTrap } from "@/lib/hooks";
import { Wheat } from "./ui";
import { cn } from "@/utils/cn";

const NOTICE_KEY = "miras-preview-dismissed";

function PreviewBar() {
  const [hidden, setHidden] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(NOTICE_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (hidden || !site.previewNotice) return null;

  return (
    <div className="relative bg-espresso text-cream">
      <div className="shell py-2.5 pr-9 text-center">
        <p className="mx-auto max-w-4xl text-[0.66rem] leading-[1.6] tracking-[0.05em] text-cream/80">
          {site.previewNotice}
        </p>
      </div>
      <button
        type="button"
        aria-label="Dismiss preview notice"
        onClick={() => {
          setHidden(true);
          try {
            window.sessionStorage.setItem(NOTICE_KEY, "1");
          } catch {
            /* ignore */
          }
        }}
        className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-cream/70 transition-colors hover:bg-cream/10 hover:text-cream"
      >
        <X className="h-3.5 w-3.5" strokeWidth={1.6} />
      </button>
    </div>
  );
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${site.name} — home`}
      className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/25 bg-cream transition-colors duration-300 group-hover:border-clay sm:h-11 sm:w-11">
        <Wheat className="h-5 w-auto text-clay sm:h-6" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.5rem] font-medium leading-none tracking-[-0.02em] sm:text-[1.7rem]">
          {site.wordmark}
        </span>
        <span className="mt-1 text-[0.5rem] font-semibold uppercase leading-none tracking-[0.26em] text-cocoa sm:text-[0.56rem]">
          {site.wordmarkSub}
        </span>
      </span>
    </Link>
  );
}

export default function Header() {
  const { route } = useRouter();
  const { count, openDrawer, isOpen: drawerOpen } = useOrder();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useBodyLock(menuOpen);
  useFocusTrap(menuOpen, panelRef, closeMenu);

  useEffect(() => {
    setMenuOpen(false);
  }, [route.path]);

  useEffect(() => {
    if (drawerOpen) setMenuOpen(false);
  }, [drawerOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const requestLabel = `Open your request${count ? `, ${count} ${count === 1 ? "item" : "items"}` : ""}`;

  return (
    <>
      <div className="sticky top-0 z-50">
        <PreviewBar />
        <header
          className={cn(
            "border-b transition-colors duration-300",
            scrolled
              ? "border-line bg-paper/90 backdrop-blur-md"
              : "border-transparent bg-paper",
          )}
        >
          <div className="shell flex h-[72px] items-center justify-between gap-4 lg:h-[84px]">
            <Brand />

            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
              {site.nav.map((item) => {
                const active =
                  item.to === "/" ? route.path === "/" : route.path === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative pb-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-colors",
                      active ? "text-ink" : "text-cocoa hover:text-ink",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-1 left-0 h-px bg-clay transition-all duration-500 ease-soft",
                        active ? "w-full opacity-100" : "w-0 opacity-0",
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openDrawer}
                aria-label={requestLabel}
                aria-haspopup="dialog"
                className="relative grid h-10 w-10 place-items-center rounded-full bg-espresso text-cream transition-colors hover:bg-clay-deep sm:hidden"
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
                {count > 0 && (
                  <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-butter px-1 text-[0.65rem] font-bold leading-none text-espresso">
                    {count}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={openDrawer}
                aria-label={requestLabel}
                aria-haspopup="dialog"
                className="hidden h-11 items-center gap-2.5 rounded-full bg-espresso px-5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:bg-clay-deep sm:inline-flex"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                <span>Your request</span>
                {count > 0 && (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-butter px-1 text-[0.65rem] font-bold tracking-normal text-espresso">
                    {count}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-site-menu"
                className="-mr-1.5 grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-cream lg:hidden"
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </header>
      </div>

      {menuOpen && (
        <div
          id="mobile-site-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          tabIndex={-1}
          className="anim-slide-down fixed inset-0 z-[60] flex flex-col bg-paper outline-none lg:hidden"
        >
          <div className="shell flex h-[72px] shrink-0 items-center justify-between border-b border-line">
            <Brand onClick={closeMenu} />
            <button
              data-autofocus
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="-mr-1.5 grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-cream"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="shell flex min-h-0 flex-1 flex-col overflow-y-auto py-7">
            <nav aria-label="Mobile primary">
              <ul>
                {site.nav.map((item, index) => {
                  const active =
                    item.to === "/" ? route.path === "/" : route.path === item.to;
                  return (
                    <li key={item.to} className="border-b border-line">
                      <Link
                        to={item.to}
                        onClick={closeMenu}
                        aria-current={active ? "page" : undefined}
                        className="flex items-baseline gap-5 py-5"
                      >
                        <span className="w-6 shrink-0 text-[0.64rem] font-semibold tracking-[0.2em] text-clay">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "display text-[2rem] leading-none transition-colors sm:text-[2.3rem]",
                            active ? "text-clay" : "text-ink",
                          )}
                        >
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-8 space-y-5">
              <Link
                to="/custom-orders?start=1"
                onClick={closeMenu}
                className="btn btn-primary w-full"
              >
                Place a Custom Order
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
              <p className="text-[0.92rem] leading-[1.7] text-cocoa">
                {site.contact.pickup}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em]">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="text-link normal-case tracking-[0.06em]"
                >
                  {site.contact.email}
                </a>
                {site.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                    title={social.placeholder ? "Placeholder link — add Mira's real profile" : undefined}
                  >
                    {social.label}
                  </a>
                ))}
              </div>
              <p className="hand text-2xl text-clay">Best eaten still warm.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
