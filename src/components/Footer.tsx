import { useEffect, useState } from "react";
import { ArrowUpRight, Share2 } from "lucide-react";
import { site } from "@/content/site";
import { Link } from "@/lib/router";
import { copyText } from "@/lib/helpers";
import { Wheat } from "./ui";

type ShareState = "idle" | "shared" | "copied" | "failed";

export default function Footer() {
  const [share, setShare] = useState<ShareState>("idle");

  useEffect(() => {
    if (share === "idle" || share === "shared") return;
    const timer = window.setTimeout(() => setShare("idle"), 3200);
    return () => window.clearTimeout(timer);
  }, [share]);

  async function handleShare() {
    const url = window.location.href;
    const title = site.name;
    const text = `${site.shareText}`;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url });
        setShare("shared");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    const ok = await copyText(`${text} ${url}`);
    setShare(ok ? "copied" : "failed");
  }

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper">
      <div className="shell pb-28 pt-14 sm:pt-16 lg:pb-10 lg:pt-20">
        <div className="grid gap-y-11 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3" aria-label={`${site.name} — home`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/25 bg-cream">
                <Wheat className="h-6 w-auto text-clay" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="display text-[1.9rem] leading-none">{site.wordmark}</span>
                <span className="mt-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.26em] text-cocoa">
                  {site.wordmarkSub}
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-[25rem] text-[0.96rem] leading-[1.75] text-cocoa">
              {site.footer.blurb}
            </p>
            <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.placeholder ? "Placeholder link — add Mira's real profile" : undefined}
                    className="text-link"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <h2 className="eyebrow text-clay">{site.footer.exploreTitle}</h2>
            <ul className="mt-6 space-y-3.5">
              {site.nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="font-display text-[1.2rem] leading-none text-ink transition-colors hover:text-clay"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 lg:col-start-10">
            <h2 className="eyebrow text-clay">{site.footer.visitTitle}</h2>
            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${site.contact.email}`}
                className="display block break-words text-[1.35rem] leading-[1.2] text-ink underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:text-clay"
              >
                {site.contact.email}
              </a>
              <p className="pt-1 text-[0.92rem] font-medium text-ink">{site.locality}</p>
              <p className="text-[0.9rem] leading-[1.7] text-cocoa">{site.contact.pickup}</p>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="text-link mt-6"
            >
              <Share2 className="h-3.5 w-3.5" strokeWidth={1.6} />
              Share this bakery
            </button>
            <p role="status" aria-live="polite" className="mt-2 min-h-5 text-[0.8rem] text-clay">
              {share === "copied" && "Link copied to your clipboard."}
              {share === "failed" && "Couldn't copy the link — you can copy it from the address bar."}
              {share === "shared" && "Thank you for sharing."}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2.5 border-t border-line pt-6 text-[0.72rem] leading-relaxed text-cocoa/80 sm:flex-row sm:items-center sm:justify-between lg:mt-16">
          <p>
            © {year} {site.name}. Made by hand in {site.locality}.
          </p>
          <p>{site.footer.photoNote}</p>
        </div>
      </div>
    </footer>
  );
}
