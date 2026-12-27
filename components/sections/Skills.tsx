"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { projects, skills } from "@/lib/data";
import { Reveal } from "../ui";

// One orbit per group, outermost first. r = radius in % of the stage, secs = one full turn.
const orbits = [
  { group: "Frontend", r: 44, secs: 90, color: "#a9cbfc" },
  { group: "Backend", r: 30.8, secs: 70, color: "#f8cc68" },
  { group: "Cloud & Data", r: 17.5, secs: 55, color: "#cbbdf5" },
] as const;

/** Skills circle around the chosen one. It shows them one by one until someone takes over. */
export function Skills() {
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.5 });
  const [picked, setPicked] = useState(skills[0]);
  const [group, setGroup] = useState<string | null>(null);
  const [tour, setTour] = useState(true);

  useEffect(() => {
    if (!tour || !inView || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setPicked(skills[(skills.indexOf(picked) + 1) % skills.length]), 2600);
    return () => clearTimeout(t);
  }, [tour, inView, picked]);

  const pick = (s: (typeof skills)[number]) => { setTour(false); setPicked(s); if (group && s.group !== group) setGroup(null); };
  const focus = (g: string) => { setTour(false); if (group === g) return setGroup(null); setGroup(g); setPicked(skills.find((s) => s.group === g)!); };
  const usedIn = projects.filter((p) => p.tags.some((t) => picked.name.startsWith(t)));

  return (
    <div className="grid items-center gap-6 lg:grid-cols-[2fr_3fr] lg:gap-12">
      <div>
        <Reveal>
          <h2 className="title">My Tech Universe</h2>
          <div aria-hidden className="mt-4 h-1 w-16 rounded-full bg-sun" />
          <p className="mt-5 text-lg text-muted">Pick a technology to bring it to the centre, or choose an orbit.</p>
        </Reveal>

        <div role="group" aria-label="Highlight an orbit" className="mt-6 flex flex-wrap gap-2">
          {orbits.map((o) => (
            <button key={o.group} onClick={() => focus(o.group)} aria-pressed={group === o.group}
              className={`flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${group === o.group ? "bg-fg text-bg" : "bg-card hover:text-accent"}`}>
              <span aria-hidden className="h-3 w-3 rounded-full" style={{ background: o.color }} />{o.group}
            </button>
          ))}
        </div>

        <div aria-live={tour ? "off" : "polite"} className="mt-5 rounded-3xl bg-card p-5 shadow-lg shadow-[#2b4a8f]/10 sm:p-7">
          <div key={picked.name} className="animate-rise">
            <p className="text-sm font-medium text-muted">{picked.group}</p>
            <p className="mt-0.5 flex items-baseline justify-between gap-3"><span className="text-2xl font-bold sm:text-4xl">{picked.name}</span><span className="text-sm font-semibold text-muted">Self-rated {picked.level}%</span></p>
            {/* fixed height so nothing below jumps */}
            <p className="mt-3 min-h-[4.5rem] leading-normal text-muted">{usedIn.length > 0 ? <>Used in <strong className="font-semibold text-fg">{usedIn.map((p) => p.title).join(", ")}</strong></> : "Part of my toolkit"}</p>
          </div>
        </div>
      </div>

      <motion.div ref={stage} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut" }}
        className="orbits relative mx-auto aspect-square w-full max-w-[640px]">
        {/* the chosen skill, with its rating drawn around it */}
        <div aria-hidden className="absolute inset-[41%] grid place-items-center rounded-full bg-white shadow-xl shadow-[#2b4a8f]/25">
          <svg viewBox="0 0 100 100" className="absolute -inset-[7%] -rotate-90">
            <circle cx="50" cy="50" r="46" fill="none" stroke="var(--line)" strokeWidth="6" />
            <motion.circle cx="50" cy="50" r="46" fill="none" stroke="var(--sun)" strokeWidth="6" strokeLinecap="round" initial={false} animate={{ pathLength: picked.level / 100 }} transition={{ duration: 0.8, ease: "easeOut" }} />
          </svg>
          {/* eslint-disable-next-line @next/next/no-img-element -- small CDN SVG */}
          <img key={picked.name} src={picked.icon} alt="" className="animate-rise relative w-[54%]" />
        </div>

        {orbits.map((o, oi) => {
          const items = skills.filter((s) => s.group === o.group), dim = group !== null && group !== o.group;
          const turn = { "--secs": `${o.secs}s`, "--dir": oi % 2 ? "reverse" : "normal", "--back": oi % 2 ? "normal" : "reverse" } as React.CSSProperties;
          return (
            <div key={o.group} className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${dim ? "opacity-25" : ""}`}>
              <div aria-hidden className="absolute rounded-full border-2 border-dashed" style={{ inset: `${50 - o.r}%`, borderColor: o.color }} />
              <ul className="orbit absolute inset-0" style={turn}>
                {items.map((s, i) => {
                  const a = (i / items.length) * 2 * Math.PI + oi * 0.5, on = picked === s;
                  return (
                    <li key={s.name} className="absolute w-[11.8%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${(50 + o.r * Math.cos(a)).toFixed(2)}%`, top: `${(50 + o.r * Math.sin(a)).toFixed(2)}%` }}>
                      <div className="orbit-back">
                        <button onClick={() => pick(s)} aria-pressed={on} aria-label={s.name}
                          className={`pointer-events-auto flex aspect-square w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full border-2 bg-white text-[#101a44] shadow-lg shadow-[#2b4a8f]/20 transition-transform duration-300 hover:scale-110 ${on ? "ring-4 ring-sun" : ""}`} style={{ borderColor: o.color }}>
                          {/* eslint-disable-next-line @next/next/no-img-element -- small CDN SVG */}
                          <img src={s.icon} alt="" draggable={false} className="w-[60%] sm:w-[42%]" />
                          <span className="hidden whitespace-nowrap text-[10.5px] font-bold leading-tight sm:block">{s.name}</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
