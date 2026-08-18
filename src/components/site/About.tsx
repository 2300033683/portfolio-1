import { motion } from "motion/react";
import portrait from "@/assets/portrait.jpg";
import { beliefs, profile } from "@/data/portfolio";
import { Reveal, TextReveal } from "@/components/motion-primitives";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 border-t border-border py-28 lg:py-40">
      <div className="shell grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <div className="relative overflow-hidden rounded-lg">
              <motion.img
                src={portrait}
                alt={`${profile.name} at work`}
                loading="lazy"
                width={1104}
                height={1408}
                className="aspect-4/5 w-full object-cover"
                initial={{ scale: 1.12 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background to-transparent p-6 pt-20">
                <p className="label">{profile.education.school}</p>
                <p className="mt-2 text-sm">{profile.education.degree}</p>
                <p className="text-sm text-muted-foreground">{profile.education.detail}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div>
          <p className="label">About</p>
          <h2 className="mt-4 text-[clamp(1.9rem,4.4vw,3.4rem)] leading-[1.06]">
            <TextReveal text="I like problems that need" />{" "}
            <TextReveal
              text="both a model and an explanation."
              wordClassName="italic text-muted-foreground"
            />
          </h2>

          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                I&apos;m {profile.name} — a CSE undergraduate at KL University graduating in 2027,
                based in {profile.location}. My work sits across applied AI, cloud automation and
                full-stack development, with a research background in Q-Learning and comparative
                analysis of intelligent energy management strategies.
              </p>
              <p>
                Alongside building, I mentor. I&apos;m told the useful part is the same skill in both
                directions: taking something dense — a reinforcement-learning policy, a scaling
                workflow, a complexity trade-off — and reducing it to a step-by-step explanation
                with examples that stick.
              </p>
            </div>
          </Reveal>

          <div className="mt-14">
            <p className="label">What I Believe</p>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {beliefs.map((b, i) => (
                <Reveal as="li" key={b.title} delay={i * 0.08}>
                  <div className="group grid gap-2 py-6 transition-colors md:grid-cols-[auto_1fr] md:gap-8">
                    <span className="label pt-1">0{i + 1}</span>
                    <div>
                      <h3 className="text-xl transition-colors group-hover:text-primary sm:text-2xl">
                        {b.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                        {b.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="mt-14">
            <p className="label">Core Expertise</p>
            <dl className="mt-6 grid gap-8 sm:grid-cols-2">
              {profile.skillGroups.map((g, i) => (
                <Reveal key={g.label} delay={i * 0.05}>
                  <dt className="font-mono text-xs tracking-widest text-primary uppercase">
                    {g.label}
                  </dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-foreground/85 transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        {s}
                      </span>
                    ))}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
