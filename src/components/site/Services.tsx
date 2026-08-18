import { services } from "@/data/portfolio";
import { Reveal, TextReveal } from "@/components/motion-primitives";

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-border py-28 lg:py-40">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <p className="label">Services</p>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.75rem)] leading-[1.02]">
              <TextReveal text="What you can" />{" "}
              <TextReveal text="hire me for." wordClassName="italic text-muted-foreground" />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-lg self-end text-base leading-relaxed text-muted-foreground lg:pb-3">
              Six ways I currently work with teams, labs and founders — from framing an AI problem
              properly to shipping the web app around it, and explaining all of it afterwards.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid border-t border-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              as="li"
              key={s.n}
              delay={(i % 3) * 0.06}
              className="group relative border-b border-border p-8 transition-colors duration-500 hover:bg-surface md:border-r lg:p-10 [&:nth-child(2n)]:md:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
              <p className="label">{s.n}</p>
              <h3 className="mt-5 text-2xl leading-tight transition-colors group-hover:text-primary">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <ul className="mt-6 space-y-2">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-xs text-foreground/80">
                    <span aria-hidden className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
