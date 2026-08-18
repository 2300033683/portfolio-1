import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { processSteps, processTexture } from "@/data/portfolio";
import { Reveal, TextReveal } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 65%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(processSteps.length - 1, Math.max(0, Math.floor(v * processSteps.length)));
    setActive(idx);
  });

  return (
    <section
      id="process"
      className="grain relative scroll-mt-24 overflow-hidden border-t border-border py-28 lg:py-40"
    >
      <img
        src={processTexture}
        alt=""
        aria-hidden
        loading="lazy"
        width={1600}
        height={912}
        className="pointer-events-none absolute inset-0 size-full object-cover opacity-25"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background"
      />

      <div className="shell relative">
        <div className="max-w-2xl">
          <p className="label">Process</p>
          <h2 className="mt-4 text-[clamp(2rem,5vw,3.75rem)] leading-[1.02]">
            <TextReveal text="How working" />{" "}
            <TextReveal text="together goes." wordClassName="italic text-muted-foreground" />
          </h2>
        </div>

        <div ref={ref} className="mt-16 grid gap-4 lg:grid-cols-[auto_1fr] lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-1/3 font-display text-[9rem] leading-none text-primary/25">
              {processSteps[active]?.n}
            </div>
          </div>

          <ul className="border-t border-border">
            {processSteps.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.n} className="border-b border-border">
                  <motion.div
                    className={cn(
                      "grid gap-4 py-8 transition-colors duration-700 md:grid-cols-[6rem_1fr] lg:py-12",
                      isActive ? "opacity-100" : "opacity-45",
                    )}
                  >
                    <p className="label pt-2">{s.n}</p>
                    <div>
                      <h3
                        className={cn(
                          "text-3xl transition-colors duration-500 sm:text-4xl lg:text-5xl",
                          isActive && "text-primary",
                        )}
                      >
                        {s.title}
                      </h3>
                      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {s.body}
                      </p>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </div>

        <Reveal>
          <p className="label mt-10">
            Small scope or large — the sequence stays the same, only the depth changes.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
