import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Magnetic, Reveal, TextReveal } from "@/components/motion-primitives";
import { profile, projects } from "@/data/portfolio";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    const index = projects.indexOf(project);
    return {
      project,
      prev: projects[(index - 1 + projects.length) % projects.length]!,
      next: projects[(index + 1) % projects.length]!,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Case study unavailable" }, { name: "robots", content: "noindex" }],
      };
    }
    const { project } = loaderData;
    const title = `${project.name} — Case Study · ${profile.shortName}`;
    return {
      meta: [
        { title },
        { name: "description", content: project.oneLiner },
        { property: "og:title", content: title },
        { property: "og:description", content: project.oneLiner },
      ],
    };
  },
  component: CaseStudy,
});

function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-60 h-0.5 origin-left bg-primary"
    />
  );
}

function Metric({ value, label, note }: { value: string; label: string; note?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className="border-t border-border pt-6">
      <motion.p
        className="font-display text-4xl text-primary sm:text-5xl"
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {value}
      </motion.p>
      <p className="mt-3 text-sm">{label}</p>
      {note ? <p className="label mt-1">{note}</p> : null}
    </div>
  );
}

function CaseStudy() {
  const { project, prev, next } = Route.useLoaderData();

  return (
    <>
      <ProgressBar />
      <Nav />
      <main>
        {/* Intro */}
        <header className="grain relative pt-36 pb-14 lg:pt-44">
          <div className="shell">
            <Link
              to="/"
              hash="work"
              className="link-underline font-mono text-[0.7rem] tracking-widest text-muted-foreground uppercase"
            >
              ← All work
            </Link>
            <h1 className="mt-8 max-w-4xl text-[clamp(2.25rem,6.5vw,5rem)] leading-[0.98]">
              <TextReveal text={project.name} />
            </h1>
            <dl className="mt-12 grid gap-6 border-t border-border pt-8 sm:grid-cols-3 lg:grid-cols-4">
              {[
                { k: "Client", v: project.client },
                { k: "Category", v: project.category },
                { k: "Year", v: project.year },
                { k: "Role", v: "Research, engineering & documentation" },
              ].map((row) => (
                <div key={row.k}>
                  <dt className="label">{row.k}</dt>
                  <dd className="mt-2 text-sm leading-relaxed">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        {/* Hero visual */}
        <div className="shell">
          <Reveal y={40}>
            <div className="overflow-hidden rounded-lg">
              <img
                src={project.image}
                alt={`${project.name} key visual`}
                width={1600}
                height={1000}
                className="aspect-16/9 w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Overview */}
        <section className="shell grid gap-10 py-24 lg:grid-cols-[0.4fr_1fr] lg:gap-24 lg:py-32">
          <p className="label">Overview</p>
          <Reveal>
            <p className="max-w-3xl font-display text-2xl leading-snug sm:text-3xl">
              {project.summary}
            </p>
          </Reveal>
        </section>

        {/* Challenge + Approach */}
        <section className="shell grid gap-16 border-t border-border py-24 lg:grid-cols-2 lg:gap-24">
          {[
            { k: "The Challenge", v: project.challenge },
            { k: "Approach", v: project.approach },
          ].map((b, i) => (
            <Reveal key={b.k} delay={i * 0.08}>
              <p className="label">{b.k}</p>
              <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">
                {i === 0 ? "The problem" : "The strategy"}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{b.v}</p>
            </Reveal>
          ))}
        </section>

        {/* Process */}
        <section className="border-t border-border py-24 lg:py-32">
          <div className="shell">
            <p className="label">Process</p>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.9rem,4.5vw,3.25rem)] leading-[1.05]">
              <TextReveal text="How the work" />{" "}
              <TextReveal text="evolved." wordClassName="italic text-muted-foreground" />
            </h2>
            <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
              {project.process.map((step, i) => (
                <Reveal
                  as="li"
                  key={step.title}
                  delay={i * 0.06}
                  className="group bg-background p-8 transition-colors duration-500 hover:bg-surface lg:p-10"
                >
                  <p className="label">0{i + 1}</p>
                  <h3 className="mt-4 text-2xl transition-colors group-hover:text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Solution */}
        <section className="shell grid gap-10 border-t border-border py-24 lg:grid-cols-[0.4fr_1fr] lg:gap-24">
          <p className="label">Solution</p>
          <div>
            <Reveal>
              <p className="max-w-3xl text-lg leading-relaxed">{project.solution}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-12">
                <p className="label">Tools Used</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border bg-surface px-4 py-2 text-xs transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Outcome */}
        <section className="border-t border-border py-24 lg:py-32">
          <div className="shell grid gap-16 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="label">Outcome</p>
              <h2 className="mt-4 text-[clamp(1.9rem,4.5vw,3.25rem)] leading-[1.05]">
                <TextReveal text="What it delivered." />
              </h2>
              <ul className="mt-8 space-y-5">
                {project.outcome.map((o, i) => (
                  <Reveal as="li" key={o} delay={i * 0.06} className="flex gap-4">
                    <span aria-hidden className="label pt-1 shrink-0">
                      0{i + 1}
                    </span>
                    <p className="text-base leading-relaxed text-muted-foreground">{o}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
            <div className="grid gap-8 sm:grid-cols-3 lg:self-start">
              {project.metrics.map((m) => (
                <Metric key={m.label} {...m} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border py-24 lg:py-32">
          <div className="shell text-center">
            <h2 className="mx-auto max-w-3xl text-[clamp(2rem,5.5vw,4rem)] leading-[1.02]">
              <TextReveal text="Have a project in mind? Let's create" />{" "}
              <TextReveal text="something great together." wordClassName="italic text-signal" />
            </h2>
            <Reveal delay={0.1}>
              <Magnetic strength={8}>
                <Link
                  to="/"
                  hash="contact"
                  className="group mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-shadow hover:shadow-[var(--shadow-signal)]"
                >
                  Start a Project
                  <span className="transition-transform duration-500 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </Magnetic>
            </Reveal>
          </div>
        </section>

        {/* Prev / Next */}
        <nav aria-label="Project navigation" className="border-t border-border">
          <ul className="shell grid gap-px sm:grid-cols-2">
            {[
              { dir: "Previous project", p: prev },
              { dir: "Next project", p: next },
            ].map(({ dir, p }) => (
              <li key={dir} className="py-10">
                <Link
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  className="group block"
                  aria-label={`${dir}: ${p.name}`}
                >
                  <p className="label">{dir}</p>
                  <h3 className="mt-3 text-2xl transition-colors group-hover:text-primary sm:text-3xl">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.category}</p>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
    </>
  );
}
