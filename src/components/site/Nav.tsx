import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { Magnetic } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

const sections = [
  { label: "Work", hash: "work" },
  { label: "About", hash: "about" },
  { label: "Services", hash: "services" },
  { label: "Process", hash: "process" },
  { label: "Contact", hash: "contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-border bg-background/70 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <nav className="shell flex h-18 items-center justify-between gap-6" aria-label="Main">
          <Link
            to="/"
            className="group flex items-center gap-3"
            onClick={() => setOpen(false)}
            aria-label={`${profile.shortName} — home`}
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-primary font-mono text-xs font-medium tracking-tight text-primary-foreground">
              {profile.initials}
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:block">
              {profile.shortName}
              <span className="label ml-2 hidden lg:inline">{profile.title}</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {sections.map((s) => (
              <li key={s.hash}>
                <Link
                  to="/"
                  hash={s.hash}
                  className="link-underline text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Magnetic className="hidden sm:block" strength={6}>
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Let&apos;s Work Together
              </Link>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-50 flex size-10 flex-col items-center justify-center gap-1.5 rounded-full border border-border md:hidden"
            >
              <span
                className={cn(
                  "block h-px w-4 bg-foreground transition-transform duration-300",
                  open && "translate-y-[3.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-px w-4 bg-foreground transition-transform duration-300",
                  open && "-translate-y-[3.5px] -rotate-45",
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-background px-6 pt-28 pb-10 md:hidden"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="flex flex-col gap-2">
              {sections.map((s, i) => (
                <motion.li
                  key={s.hash}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to="/"
                    hash={s.hash}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-border py-4 font-display text-4xl"
                  >
                    <span className="label">0{i + 1}</span>
                    {s.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="space-y-6">
              <Link
                to="/"
                hash="contact"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground"
              >
                Start a Project
              </Link>
              <p className="label">{profile.availability}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
