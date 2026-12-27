"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Award, BookOpen, GraduationCap, Pause, Play } from "lucide-react";
import { credentials } from "@/lib/data";
import { Robot } from "../Illustrations";

const kinds: Record<string, { Icon: typeof Award; color: string }> = {
  Degree: { Icon: GraduationCap, color: "#a9cbfc" },
  Certificate: { Icon: Award, color: "#f8cc68" },
  Teaching: { Icon: BookOpen, color: "#cbbdf5" },
};

// Road geometry in px. Stop i sits at x = CARD / 2 + i * STEP, on alternating crests and dips.
const CARD = 250, STEP = 290, MID = 140, WAVE = 24;
const last = credentials.length - 1;
const width = CARD + STEP * last;
const roadX = (t: number) => CARD / 2 + t * STEP;
const roadY = (t: number) => MID - WAVE * Math.cos(Math.PI * t);
const road = "M" + Array.from({ length: last * 16 + 1 }, (_, i) => `${roadX(i / 16)} ${roadY(i / 16).toFixed(1)}`).join("L");

/** Scroll position is the single source of truth: autoplay, arrows and swiping all just scroll the track. */
export function Education() {
  const track = useRef<HTMLDivElement>(null);
  const ride = useRef<ReturnType<typeof animate>>(undefined);
  const { scrollXProgress } = useScroll({ container: track });
  const inView = useInView(track, { once: true, amount: 0.6 });
  const [stop, setStop] = useState(0);
  const [playing, setPlaying] = useState(false);

  const x = useTransform(scrollXProgress, (p) => roadX(p * last));
  const y = useTransform(scrollXProgress, (p) => roadY(p * last));
  const tilt = useTransform(scrollXProgress, (p) => Math.sin(Math.PI * p * last) * 14);
  useMotionValueEvent(scrollXProgress, "change", (p) => setStop(Math.round(p * last)));

  const halt = useCallback(() => { ride.current?.stop(); setPlaying(false); }, []);

  const rideTo = useCallback((target: number, duration: number) => {
    const el = track.current;
    if (!el) return;
    ride.current?.stop();
    const left = (target / last) * (el.scrollWidth - el.clientWidth);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.scrollLeft = left; return; }
    ride.current = animate(el.scrollLeft, left, { duration, ease: "easeInOut", onUpdate: (v) => { el.scrollLeft = v; }, onComplete: () => setPlaying(false) });
  }, []);

  const play = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (el.scrollLeft > max - 5) el.scrollLeft = 0;
    setPlaying(true);
    rideTo(last, Math.max(1, (1 - el.scrollLeft / max) * last * 1.3));
  }, [rideTo]);

  // start the ride the first time the section is on screen
  useEffect(() => {
    if (!inView || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(play, 700);
    return () => clearTimeout(t);
  }, [inView, play]);
  useEffect(() => () => ride.current?.stop(), []);

  const go = (i: number) => { halt(); rideTo(Math.max(0, Math.min(last, i)), 0.8); };
  const arrow = "grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-card shadow-md transition hover:-translate-y-0.5 hover:text-accent active:scale-90 disabled:pointer-events-none disabled:opacity-40";

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <h2 className="title">Always Learning</h2>
          <p className="mt-3 text-muted">From my first degree to AI, and teaching along the way.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={playing ? halt : play} className="btn-primary">{playing ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Play the journey</>}</button>
          <button onClick={() => go(stop - 1)} disabled={stop === 0} aria-label="Earlier" className={arrow}><ArrowLeft size={20} /></button>
          <button onClick={() => go(stop + 1)} disabled={stop === last} aria-label="Later" className={arrow}><ArrowRight size={20} /></button>
        </div>
      </div>

      <div ref={track} tabIndex={0} role="region" aria-label="Learning path" onPointerDown={halt} onKeyDown={halt}
        onWheel={(e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) halt(); }}
        className="-mx-5 mt-4 overflow-x-auto px-5 [mask-image:linear-gradient(90deg,transparent,#000_20px,#000_calc(100%-20px),transparent)] [scrollbar-width:none]">
        <div className="relative h-[400px]" style={{ width }}>
          <svg aria-hidden width={width} height={200} className="absolute left-0 top-0" fill="none" strokeLinecap="round">
            <path d={road} stroke="var(--card)" strokeWidth="18" />
            <path d={road} stroke="var(--line)" strokeWidth="3" strokeDasharray="2 12" />
            <motion.path d={road} stroke="var(--sun)" strokeWidth="8" style={{ pathLength: scrollXProgress }} />
          </svg>

          <ol>
            {credentials.map((c, i) => {
              const { Icon, color } = kinds[c.kind];
              const here = stop === i, reached = i <= stop;
              return (
                <li key={c.title} className="absolute" style={{ left: i * STEP, top: roadY(i), width: CARD }}>
                  {here && <span aria-hidden key={`ping-${stop}`} className="absolute left-1/2 top-0 -ml-7 -mt-7 h-14 w-14 animate-[ping_.9s_ease-out_1] rounded-full opacity-0" style={{ background: color }} />}
                  <button onClick={() => go(i)} aria-label={`Go to ${c.title}`} aria-current={here ? "step" : undefined}
                    className="absolute left-1/2 top-0 -ml-6 -mt-6 grid h-12 w-12 cursor-pointer place-items-center rounded-full border-4 border-card text-[#101a44] shadow-md transition-all duration-500"
                    style={{ background: reached ? color : "#dfe6f5", transform: here ? "scale(1.15)" : "none" }}>
                    <Icon size={20} />
                  </button>
                  <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 180, damping: 18 }} className="pt-12">
                    <div className={`card relative overflow-hidden p-6 transition-all duration-500 ${here ? "-translate-y-1 scale-105 text-[#101a44] shadow-2xl" : ""}`}>
                      {/* colour floods out from the stop on the road */}
                      <span aria-hidden className={`absolute left-1/2 top-0 -ml-[260px] -mt-[260px] h-[520px] w-[520px] rounded-full transition-transform duration-700 ease-out ${here ? "scale-100" : "scale-0"}`} style={{ background: color }} />
                      <Icon aria-hidden size={110} strokeWidth={1.2} className={`absolute -bottom-6 -right-5 transition-all duration-700 ${here ? "rotate-0 opacity-20" : "rotate-45 opacity-0"}`} />
                      <div className="relative">
                        <p className={`text-sm font-semibold ${here ? "" : "text-accent"}`}>{[c.kind, c.date].filter(Boolean).join(" · ")}</p>
                        <h3 className="mt-1 text-lg font-bold leading-snug">{c.title}</h3>
                        <p className={`mt-1 text-sm ${here ? "" : "text-muted"}`}>{c.org}</p>
                      </div>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>

          {/* the traveller: sits just above the road and leans into the slopes */}
          <motion.div aria-hidden style={{ x, y, rotate: tilt }} className="pointer-events-none absolute left-0 top-0 z-10">
            <Robot className="-ml-8 -mt-[104px] w-16 drop-shadow-lg" />
          </motion.div>
        </div>
      </div>
    </>
  );
}
