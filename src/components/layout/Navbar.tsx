"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";
import { site } from "@/config/site";

export type NavItem = { id: string; label: string };

export function Navbar({ items, cvHref }: { items: NavItem[]; cvHref?: string }) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (!onHome) return;
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items, onHome]);

  // Close the mobile menu on Escape; lock page scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  const activeId = onHome ? active : pathname.startsWith("/projects") ? "projects" : "";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div className="absolute inset-x-0 top-0 h-[2px] origin-left bg-[linear-gradient(90deg,var(--accent-3),var(--accent),var(--accent-2))]" style={{ scaleX: progress }} aria-hidden="true" />
      <div className={cn("transition-all duration-500", scrolled ? "pt-3" : "pt-5")}>
        <nav
          aria-label="Main"
          className={cn(
            "container-page flex h-14 items-center justify-between rounded-full border transition-all duration-500",
            scrolled
              ? "nav-solid mx-3 w-auto border-line shadow-[0_10px_40px_-20px_rgb(0_0_0/0.7)] sm:mx-auto sm:max-w-[min(76rem,calc(100%-2rem))]"
              : "border-transparent",
          )}
        >
          <Link href="/" className="group flex items-center gap-2.5" aria-label={`${site.name} — home`}>
            <span className="relative grid size-8 place-items-center rounded-lg bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] font-mono text-xs font-bold text-white shadow-[0_0_20px_-4px_var(--accent)]">
              {site.initials}
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-fg xs:block">{site.name}</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {items.filter((item) => item.id !== "contact").map((item) => (
              <li key={item.id}>
                <a
                  href={href(item.id)}
                  className={cn("relative rounded-full px-3.5 py-2 text-sm transition-colors", activeId === item.id ? "text-fg" : "text-muted hover:text-fg")}
                >
                  {activeId === item.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full border border-line bg-surface-strong" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={href("contact")}
              className={cn(
                "hidden h-9 items-center rounded-full px-4 text-sm font-medium text-white shadow-[0_8px_24px_-10px_var(--accent)] transition-transform hover:-translate-y-0.5 sm:inline-flex",
                "bg-[linear-gradient(135deg,var(--accent),var(--accent-2))]",
              )}
            >
              Contact me
            </a>
            <button
              type="button"
              className="grid size-9 place-items-center rounded-full border border-line bg-surface text-fg lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="glass fixed inset-0 top-0 -z-10 flex flex-col px-6 pb-10 pt-28 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.ul className="flex flex-col gap-1" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.04 } } }}>
              {items.map((item) => (
                <motion.li key={item.id} variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}>
                  <a href={href(item.id)} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line py-4 text-2xl font-semibold tracking-tight text-fg">
                    {item.label}
                    <span className="font-mono text-xs text-subtle">0{items.indexOf(item) + 1}</span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            {cvHref && (
              <a href={cvHref} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] font-medium text-white">
                Open résumé
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
