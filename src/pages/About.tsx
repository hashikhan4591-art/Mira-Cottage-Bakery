import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { Link } from "@/lib/router";
import { Photo, Reserved, Reveal, RichText, Wheat } from "@/components/ui";

export default function About() {
  const a = site.about;

  return (
    <>
      {/* ------------------------------------------------------------ hero -- */}
      <section className="bg-paper pb-6 pt-10 sm:pt-14 lg:pb-10 lg:pt-20">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-clay">{a.eyebrow}</p>
            <h1 className="display t-page mt-6 max-w-[15ch]">
              <RichText parts={a.title} />
            </h1>
          </Reveal>
          <div className="mt-8 grid gap-y-6 lg:grid-cols-12 lg:gap-x-8">
            <Reveal delay={90} className="lg:col-span-5">
              <p className="max-w-[32rem] text-[1.05rem] leading-[1.78] text-cocoa">{a.lead}</p>
            </Reveal>
            <Reveal delay={160} className="lg:col-span-5 lg:col-start-8">
              <p className="hand max-w-[26rem] text-[1.65rem] leading-[1.2] text-clay">
                {a.asideLine}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- how it began -- */}
      <section className="bg-paper py-16 sm:py-20 lg:py-28" aria-labelledby="about-story-title">
        <div className="shell grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <Reveal className="lg:col-span-5">
            <figure>
              <div className="overflow-hidden bg-oat">
                <Photo
                  id="story-kitchen"
                  alt={a.story.imageAlt}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <figcaption className="hand mt-4 text-[1.45rem] leading-none text-cocoa">
                {a.story.imageCaption}
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">
            <Reveal>
              <p className="eyebrow text-clay">{a.story.eyebrow}</p>
              <h2 id="about-story-title" className="display t-display mt-6">
                {a.story.title}
              </h2>
              <p className="mt-6 max-w-[34rem] text-[1.02rem] leading-[1.78] text-cocoa">
                {a.story.lead}
              </p>
            </Reveal>

            <Reveal delay={120} className="mt-9 border-l-2 border-clay/70 bg-cream/70 py-6 pl-6 pr-5 sm:pl-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="display text-[1.6rem] leading-none">{a.story.noteTitle}</h3>
                <Reserved>{a.story.noteTag}</Reserved>
              </div>
              <div className="mt-4 space-y-4">
                {a.story.note.map((paragraph) => (
                  <p key={paragraph} className="text-[0.96rem] leading-[1.78] text-cocoa">
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="hand mt-6 text-[2rem] leading-none text-ink" aria-hidden="true">
                {a.story.signature}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ quote band -- */}
      <section className="relative overflow-hidden bg-butter py-16 sm:py-20 lg:py-24">
        <Wheat
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 top-1/2 hidden h-[140%] -translate-y-1/2 rotate-[16deg] text-ink/[0.05] lg:block"
        />
        <div className="shell relative">
          <Reveal className="mx-auto max-w-[54rem] text-center">
            <span aria-hidden="true" className="display block text-[3rem] leading-[0.5] text-clay/60">
              &ldquo;
            </span>
            <p className="display mt-4 text-[1.9rem] italic leading-[1.22] text-ink sm:text-[2.5rem]">
              {a.asideLine}
            </p>
            <p aria-hidden="true" className="mx-auto mt-7 h-px w-14 bg-clay/50" />
            <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cocoa/80">
              {site.name} &middot; {site.locality}
            </p>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- beliefs -- */}
      <section className="border-y border-line bg-cream py-16 sm:py-20 lg:py-24" aria-labelledby="about-beliefs-title">
        <div className="shell">
          <Reveal className="max-w-[46rem]">
            <p className="eyebrow text-clay">{a.beliefs.eyebrow}</p>
            <h2 id="about-beliefs-title" className="display t-display mt-6">
              <RichText parts={a.beliefs.title} />
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {a.beliefs.items.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 80}
                className="border-t border-ink/15 pt-5"
              >
                <span className="text-[0.66rem] font-semibold tracking-[0.22em] text-clay">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-3 text-[1.5rem] leading-[1.08]">{item.title}</h3>
                <p className="mt-2.5 text-[0.94rem] leading-[1.72] text-cocoa">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------ particulars -- */}
      <section className="bg-paper py-16 sm:py-20 lg:py-28" aria-labelledby="about-particulars-title">
        <div className="shell grid gap-y-11 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-clay">{a.particulars.eyebrow}</p>
              <h2 id="about-particulars-title" className="display t-display mt-6">
                <RichText parts={a.particulars.title} />
              </h2>
              <p className="mt-5 max-w-[28rem] text-[0.98rem] leading-[1.75] text-cocoa">
                {a.particulars.intro}
              </p>
            </Reveal>

            <dl className="mt-8">
              {a.particulars.items.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[6.75rem_1fr] gap-x-4 border-t border-line py-4 sm:grid-cols-[9rem_1fr]"
                >
                  <dt className="text-[0.64rem] font-semibold uppercase leading-[1.7] tracking-[0.16em] text-cocoa/70">
                    {row.label}
                  </dt>
                  <dd className="text-[0.94rem] leading-[1.68] text-cocoa">
                    {"email" in row && row.email ? (
                      <a
                        href={`mailto:${row.value}`}
                        className="break-words text-ink underline decoration-line underline-offset-4 transition-colors hover:text-clay"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                    {"placeholder" in row && row.placeholder && (
                      <Reserved className="ml-2 align-middle">To confirm</Reserved>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal delay={110} className="lg:col-span-6 lg:col-start-7">
            <figure className="relative">
              <div className="overflow-hidden bg-oat">
                <Photo
                  id="flour-hands"
                  alt={a.particulars.imageAlt}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <figcaption className="hand mt-4 max-w-[24rem] text-[1.45rem] leading-[1.15] text-cocoa">
                {a.particulars.imageCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------- final CTA -- */}
      <section className="bg-butter py-16 sm:py-20" aria-labelledby="about-cta-title">
        <div className="shell grid gap-y-7 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <Reveal className="lg:col-span-7">
            <h2 id="about-cta-title" className="display t-display">
              <RichText parts={a.cta.title} />
            </h2>
            <p className="mt-5 max-w-[34rem] text-[1.02rem] leading-[1.78] text-cocoa">
              {a.cta.text}
            </p>
          </Reveal>
          <Reveal delay={90} className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:col-start-9 lg:flex-col xl:flex-row">
            <Link to="/custom-orders?start=1" className="btn btn-primary">
              {a.cta.primary}
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>
            <Link to="/menu" className="btn btn-outline">
              {a.cta.secondary}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
