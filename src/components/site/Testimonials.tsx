import { domains, testimonials } from "@/data/portfolio";
import { Reveal, TextReveal } from "@/components/motion-primitives";

export function Testimonials() {
  return (
    <section className="border-t border-border py-28 lg:py-40">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label">Words</p>
            <h2 className="mt-4 max-w-xl text-[clamp(2rem,5vw,3.5rem)] leading-[1.04]">
              <TextReveal text="Trusted by curious" />{" "}
              <TextReveal text="teams and learners." wordClassName="italic text-muted-foreground" />
            </h2>
          </div>
          <p className="label max-w-xs">
            Placeholder quotes — swap in real references from faculty, mentors, teammates or clients.
          </p>
        </div>
      </div>

      <div className="mt-14 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="shell flex snap-x snap-mandatory gap-6">
          {testimonials.map((t, i) => (
            <Reveal
              as="li"
              key={i}
              delay={i * 0.08}
              className="w-[86vw] shrink-0 snap-start sm:w-[26rem]"
            >
              <figure className="flex h-full flex-col justify-between rounded-lg border border-border bg-surface p-8 transition-colors duration-500 hover:border-primary/40">
                <blockquote className="font-display text-2xl leading-snug">
                  <span className="text-primary">“</span>
                  {t.quote}
                </blockquote>
                <figcaption className="mt-10 border-t border-border pt-5">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="label mt-1">
                    {t.role} · {t.company}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>

      <div className="mt-16 overflow-hidden border-y border-border py-6">
        <div className="marquee-track flex w-max gap-12">
          {[...domains, ...domains, ...domains, ...domains].map((d, i) => (
            <span key={i} className="label whitespace-nowrap">
              {d} <span className="text-primary">✳</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
