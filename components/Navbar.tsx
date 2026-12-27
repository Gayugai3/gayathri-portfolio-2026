"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowRight, ArrowUp, Menu, Moon, Sun, X } from "lucide-react";
import { nav } from "@/lib/data";
import { useTheme } from "./providers";

export default function Navbar() {
  const { dark, toggleDark } = useTheme();
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  // highlight the section currently in view
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
      <header className="fixed inset-x-0 top-0 z-50 bg-sky">
        <nav className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <a href="#home" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <svg viewBox="0 0 32 32" width={32} height={32} aria-hidden><path d="M10 2h12a9 9 0 0 1 9 9v6a9 9 0 0 1-9 9h-6l-7 5v-5.200A9 9 0 0 1 1 17v-6a9 9 0 0 1 9-9Z" fill="#6ea0ea" /><rect x="6" y="8" width="20" height="12" rx="6" fill="#fff" /><circle cx="12" cy="14" r="2" fill="#141d45" /><circle cx="20" cy="14" r="2" fill="#141d45" /></svg>
            Gayathri
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <li key={n.id} className="relative">
                <span aria-hidden className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-accent transition-transform duration-300 ${active === n.id ? "" : "scale-x-0"}`} />
                <a href={`#${n.id}`} className={`relative block px-3.5 py-1.5 text-sm font-medium transition-colors ${active === n.id ? "text-accent" : "text-muted hover:text-fg"}`}>{n.label}</a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button onClick={toggleDark} aria-label="Toggle dark mode" className="grid h-9 w-9 place-items-center rounded-full bg-card text-accent shadow-sm transition hover:scale-110">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={dark ? "sun" : "moon"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  {dark ? <Sun size={17} /> : <Moon size={17} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <a href="#contact" className="btn-outline hidden !px-5 !py-2 sm:inline-flex">Hire Me <ArrowRight size={15} /></a>
            <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="grid h-9 w-9 place-items-center rounded-full bg-card text-accent shadow-sm lg:hidden">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          <AnimatePresence>
            {open && (
              <motion.ul initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="absolute inset-x-4 top-16 flex flex-col gap-1 rounded-3xl border border-line bg-card p-3 shadow-xl lg:hidden">
                {nav.map((n) => (
                  <li key={n.id}><a onClick={() => setOpen(false)} href={`#${n.id}`} className={`block rounded-2xl px-4 py-2.5 font-medium ${active === n.id ? "bg-accent/15 text-accent" : ""}`}>{n.label}</a></li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </nav>
      </header>

      <AnimatePresence>
        {showTop && (
          <motion.a href="#home" aria-label="Back to top" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}
            className="btn-primary fixed bottom-6 right-6 z-50 !h-12 !w-12 !p-0"><ArrowUp size={20} /></motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
