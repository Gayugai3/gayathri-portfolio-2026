"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useTheme } from "./providers";
import type { Pose } from "./three/GirlScene";

const GirlScene = dynamic(() => import("./three/GirlScene"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-accent/30 border-t-accent" /></div>,
});

export function GirlStage({ pose, lines, className = "", children }: { pose: Pose; lines: string[]; className?: string; children?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "150px" });
  const { accent } = useTheme();
  const [msg, setMsg] = useState<string | null>(null);
  const idx = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const greeted = useRef(false);

  const say = () => {
    setMsg(lines[idx.current++ % lines.length]);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 3200);
  };

  useEffect(() => {
    if (!inView || greeted.current) return;
    greeted.current = true;
    const t = setTimeout(say, 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {children}
      <AnimatePresence>
        {msg && (
          <motion.div
            key={msg}
            initial={{ opacity: 0, scale: 0.5, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 whitespace-nowrap rounded-2xl border border-line bg-card px-4 py-2 text-sm font-semibold shadow-xl after:absolute after:-bottom-2 after:left-1/2 after:h-4 after:w-4 after:-translate-x-1/2 after:rotate-45 after:border-b after:border-r after:border-line after:bg-card"
            aria-live="polite"
          >
            {msg}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute inset-0">
        <GirlScene pose={pose} accent={accent} active={inView} onPoke={say} />
      </div>
      <p className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] text-muted">drag to spin · click me</p>
    </div>
  );
}
