import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { profile, domains } from "@/data/portfolio";
import { Magnetic, TextReveal } from "@/components/motion-primitives";

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 110]);
  const fade = useTransform(scrollY, [0, 500], [1, 0.15]);

  return (
    <section className="grain relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-20">
      {/* ambient light + grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -top-40 left-1/2 size-[46rem] -translate-x-1/2 rounded-full opacity-40 blur-[140px]"
          style={{ background: "var(--gradient-signal)" }}
          animate={reduce ? {} : { scale: [1, 1.12, 1], x: ["-50%", "-42%", "-50%"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
            backgroundSize: "84px 84px",
            maskImage: "radial-gradient(circle at 50% 30%, black, transparent 72%)",
          }}
        />
      </div>

      <motion.div style={{ y, opacity: fade }} className="shell relative">
        <motion.p
          className="label flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          <span className="inline-block size-1.5 animate-pulse rounded-full bg-primary" />
          {profile.location} · {profile.title}
        </motion.p>

        <h1 className="mt-8 max-w-5xl text-[clamp(2.75rem,8vw,7rem)] leading-[0.95]">
          <TextReveal text={profile.headline.lead} />{" "}
          <TextReveal text={profile.headline.highlight} wordClassName="italic text-signal" />{" "}
          <TextReveal
            text={profile.headline.tail}
            wordClassName="text-muted-foreground"
            delay={0.15}
          />
        </h1>

        <div className="mt-12 grid gap-10 border-t border-border pt-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <motion.p
            className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {profile.summary}
          </motion.p>

          <motion.div
            className="flex flex-col items-start gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-wrap items-center gap-4">
              <Magnetic strength={8}>
                <Link
                  to="/"
                  hash="work"
                  className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-shadow hover:shadow-[var(--shadow-signal)]"
                >
                  View Selected Work
                  <span className="transition-transform duration-500 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </Magnetic>
              <Magnetic strength={8}>
                <Link
                  to="/"
                  hash="contact"
                  className="link-underline inline-flex items-center gap-2 px-1 py-4 text-sm text-foreground"
                >
                  Let&apos;s Work Together
                </Link>
              </Magnetic>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {domains.map((d) => (
                <li key={d} className="label">
                  {d}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
