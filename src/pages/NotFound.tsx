import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { Link } from "@/lib/router";
import { Reveal, Wheat } from "@/components/ui";

export default function NotFound() {
  const n = site.notFound;
  return (
    <section className="relative overflow-hidden bg-paper">
      <Wheat
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -right-12 hidden h-[28rem] rotate-[24deg] text-oat lg:block"
      />
      <div className="shell relative py-24 sm:py-32 lg:py-40">
        <Reveal>
          <p className="eyebrow text-clay">{n.eyebrow}</p>
          <h1 className="display t-page mt-6 max-w-[15ch]">{n.title}</h1>
          <p className="mt-6 max-w-[32rem] text-[1.02rem] leading-[1.78] text-cocoa">{n.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="btn btn-primary">
              {n.primary}
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
            <Link to="/menu" className="btn btn-outline">
              {n.secondary}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
