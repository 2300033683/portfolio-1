import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { projects } from "@/data/portfolio";
import { Reveal, TextReveal } from "@/components/motion-primitives";

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <Link
        to="/work/$slug"
        params={{ slug: project.slug }}
        className="group block"
        aria-label={`View case study: ${project.name}`}
      >
        <div className="relative aspect-16/10 overflow-hidden rounded-lg bg-surface">
          <motion.img
            src={project.image}
            alt={`${project.name} — project visual`}
            loading="lazy"
            width={1600}
            height={1000}
            className="size-full object-cover transition-[transform,filter] duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045] group-hover:brightness-110"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 lg:p-8">
            <div>
              <p className="label">
                {project.category} · {project.year}
              </p>
              <h3 className="mt-2 max-w-xl text-2xl leading-tight sm:text-3xl lg:text-4xl">
                {project.name}
              </h3>
            </div>
            <span className="inline-flex translate-y-2 items-center gap-2 rounded-full border border-primary/40 bg-background/60 px-4 py-2 font-mono text-[0.7rem] tracking-widest text-primary uppercase opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              View Case Study →
            </span>
          </div>
        </div>
        <div className="mt-5 grid gap-3 border-t border-border pt-5 md:grid-cols-[1fr_1.4fr] md:gap-10">
          <p className="text-sm text-muted-foreground">{project.client}</p>
          <p className="text-sm leading-relaxed text-foreground/85">{project.oneLiner}</p>
        </div>
      </Link>
    </Reveal>
  );
}

export function FeaturedWork() {
  return (
    <section id="work" className="scroll-mt-24 py-28 lg:py-40">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
          <div>
            <p className="label">Selected Work</p>
            <h2 className="mt-4 max-w-2xl text-[clamp(2rem,5vw,3.75rem)] leading-[1.02]">
              <TextReveal text="Systems built, measured," />{" "}
              <TextReveal text="and explained." wordClassName="italic text-muted-foreground" />
            </h2>
          </div>
          <p className="label">
            {String(projects.length).padStart(2, "0")} projects · 2025 — present
          </p>
        </div>

        <div className="mt-12 space-y-20 lg:mt-16 lg:space-y-28">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}

          {/* Placeholder slot — add the next project here. */}
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-dashed border-border p-8 md:flex-row md:items-center lg:p-12">
              <div>
                <p className="label">Next case study</p>
                <h3 className="mt-3 text-2xl sm:text-3xl">
                  Placeholder — a new project is in progress.
                </h3>
                <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                  This slot is reserved for the next build. Drop in the project details and visuals
                  to publish a third case study.
                </p>
              </div>
              <Link
                to="/"
                hash="contact"
                className="link-underline shrink-0 font-mono text-xs tracking-widest text-primary uppercase"
              >
                Collaborate on it →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
