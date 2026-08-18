import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { budgets, profile, projectTypes } from "@/data/portfolio";
import { Magnetic, Reveal, TextReveal } from "@/components/motion-primitives";

const fieldClass =
  "w-full border-b border-border bg-transparent py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary";

export function Contact() {
  const [sending, setSending] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setSending(true);
    // No backend connected yet: hand the message off to the visitor's mail client.
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Company: ${data.get("company")}`,
      `Project type: ${data.get("projectType")}`,
      `Budget: ${data.get("budget")}`,
      "",
      String(data.get("description") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `New project enquiry — ${data.get("name")}`,
    )}&body=${encodeURIComponent(body)}`;
    toast.success("Opening your email client to send the message.");
    setTimeout(() => setSending(false), 800);
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-28 lg:py-40">
      <div className="shell">
        <p className="label">Contact</p>
        <h2 className="mt-5 max-w-4xl text-[clamp(2.25rem,7vw,5.5rem)] leading-[0.98]">
          <TextReveal text="Have an idea worth" />{" "}
          <TextReveal text="building properly?" wordClassName="italic text-signal" />
        </h2>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-24">
          <Reveal>
            <form onSubmit={onSubmit} className="grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="label">Name</span>
                <input name="name" required placeholder="Your name" className={fieldClass} />
              </label>
              <label className="block">
                <span className="label">Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className={fieldClass}
                />
              </label>
              <label className="block">
                <span className="label">Company</span>
                <input name="company" placeholder="Optional" className={fieldClass} />
              </label>
              <label className="block">
                <span className="label">Project type</span>
                <select name="projectType" className={fieldClass} defaultValue={projectTypes[0]}>
                  {projectTypes.map((p) => (
                    <option key={p} value={p} className="bg-surface">
                      {p}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="label">Estimated budget</span>
                <select name="budget" className={fieldClass} defaultValue={budgets[0]}>
                  {budgets.map((b) => (
                    <option key={b} value={b} className="bg-surface">
                      {b}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="label">Project description</span>
                <textarea
                  name="description"
                  required
                  rows={4}
                  placeholder="What are you trying to build, and what does success look like?"
                  className={`${fieldClass} resize-none`}
                />
              </label>

              <div className="sm:col-span-2">
                <Magnetic strength={8}>
                  <button
                    type="submit"
                    disabled={sending}
                    className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-shadow hover:shadow-[var(--shadow-signal)] disabled:opacity-70"
                  >
                    {sending ? "Preparing…" : "Start a Conversation"}
                    <span className="transition-transform duration-500 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-10">
              <div>
                <p className="label">Direct</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline mt-3 inline-block text-lg break-all"
                >
                  {profile.email}
                </a>
                <p className="mt-2 text-sm text-muted-foreground">{profile.phone}</p>
              </div>
              <div>
                <p className="label">Elsewhere</p>
                <ul className="mt-3 space-y-2">
                  {profile.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel="noreferrer"
                        className="link-underline text-sm"
                      >
                        {l.label}
                        {l.placeholder ? " (add link)" : ""} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-primary/30 bg-primary/5 p-6">
                <p className="label">Availability</p>
                <p className="mt-3 text-sm leading-relaxed">{profile.availability}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
