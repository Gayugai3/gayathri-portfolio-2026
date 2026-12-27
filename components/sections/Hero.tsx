"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";
import { ArrowRight, CalendarCheck, MapPin, Plane, Sparkle } from "lucide-react";
import { profile } from "@/lib/data";
import { HeroArt } from "../Illustrations";
import { CvButton, Socials, Typewriter } from "../ui";

const LINES = ["Let's build!", "Beep boop!", "Ship it!", "All green!", "Say hello!"];
// Words in profile.intro that make the robot react. Keep replies under 14 characters so they fit its bubble.
const REPLIES: Record<string, string> = {
  React: "Since 2021!",
  "Next.js": "v16 ready!",
  TypeScript: "Type safe!",
  "cybersecurity SaaS": "CYONIX.ai!",
  "insurance platforms": "5 projects!",
};
const intro = profile.intro.split(new RegExp(`(${Object.keys(REPLIES).map((k) => k.replace(".", "\\.")).join("|")})`));
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Leans towards the cursor while hovered. */
function Magnetic({ children }: { children: React.ReactNode }) {
  const x = useSpring(0, { stiffness: 250, damping: 15 }), y = useSpring(0, { stiffness: 250, damping: 15 });
  return (
    <motion.div style={{ x, y }} onPointerLeave={() => { x.set(0); y.set(0); }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || calm()) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}>
      {children}
    </motion.div>
  );
}

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" }));
    const first = setTimeout(tick, 0), t = setInterval(tick, 10_000);
    return () => { clearTimeout(first); clearInterval(t); };
  }, []);
  return time && <span className="animate-rise"> · {time} there now</span>;
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const next = useRef(1);
  const [says, setSays] = useState(LINES[0]);

  // Cursor position goes into CSS variables (the glow), so moving the mouse never re-renders.
  useEffect(() => {
    if (calm()) return;
    const onMove = (e: PointerEvent) => {
      if (!section.current) return;
      const s = section.current.getBoundingClientRect(), css = section.current.style;
      css.setProperty("--glow-x", `${e.clientX - s.left}px`);
      css.setProperty("--glow-y", `${e.clientY - s.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section ref={section} id="home" className="relative bg-linear-to-b from-sky to-bg">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(420px_circle_at_var(--glow-x,-500px)_var(--glow-y,-500px),color-mix(in_oklab,var(--card)_65%,transparent),transparent)]" />
      <div className="relative mx-auto grid min-h-[min(100svh,820px)] max-w-6xl items-center gap-10 px-5 pb-28 pt-28 sm:px-8 md:grid-cols-[5fr_6fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            <p className="animate-rise inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium shadow-sm"><Sparkle size={16} className="fill-sun text-sun" /> Frontend &amp; Full-Stack Engineer</p>
            <a href="#contact" onMouseEnter={() => setSays("Hello, UAE!")} onFocus={() => setSays("Hello, UAE!")}
              className="animate-rise group inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 text-sm font-semibold text-[#101a44] shadow-sm"><Plane size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> {profile.abroad}</a>
          </div>
          <h1 aria-label={`Hi, I'm ${profile.name}`} className="mt-6 cursor-default text-5xl font-bold tracking-tight lg:text-6xl">
            <span aria-hidden className="whitespace-nowrap">Hi, I&apos;m{" "}</span>
            <span aria-hidden className="inline-block whitespace-nowrap">
              {[...profile.name].map((ch, i) => (
                // hover lives on the still outer span, so the letter cannot hop away from the cursor
                <motion.span key={i} whileHover="hop" whileTap="hop" className="animate-rise inline-block" style={{ animationDelay: `${150 + i * 60}ms` }}>
                  <motion.span className="inline-block" variants={{ hop: { y: -14, rotate: i % 2 ? 10 : -10, color: "var(--accent)" } }} transition={{ type: "spring", stiffness: 500, damping: 12 }}>{ch}</motion.span>
                </motion.span>
              ))}
            </span>
          </h1>
          <Typewriter words={profile.roles} />
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
            {intro.map((part, i) => REPLIES[part] ? (
              <button key={i} onMouseEnter={() => setSays(REPLIES[part])} onFocus={() => setSays(REPLIES[part])} onClick={() => setSays(REPLIES[part])}
                className={`-mx-1 inline cursor-pointer rounded-md px-1 font-semibold text-fg underline decoration-sun decoration-2 underline-offset-4 transition-colors duration-300 hover:bg-sun hover:text-[#101a44] ${says === REPLIES[part] ? "bg-sun !text-[#101a44]" : ""}`}>{part}</button>
            ) : part)}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><a href="#projects" className="btn-primary">See my work <ArrowRight size={16} /></a></Magnetic>
            <Magnetic><CvButton onDownload={() => setSays("Great choice!")} /></Magnetic>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Socials />
            <div className="space-y-1.5 text-sm text-muted">
              <p className="flex items-center gap-1.5 font-semibold text-fg"><CalendarCheck size={16} className="shrink-0 text-accent" />{profile.notice}</p>
              <p className="flex items-center gap-1.5"><MapPin size={16} className="shrink-0 text-accent" /><span>{profile.location}<LocalTime /></span></p>
            </div>
          </div>
        </div>

        <div className="relative">
          <HeroArt className="w-full" robotSays={says} />
          <button onClick={() => setSays(LINES[next.current++ % LINES.length])} aria-label="Make the robot talk"
            className="absolute bottom-[14%] right-[6%] top-[47%] w-[26%] cursor-pointer rounded-[3rem]" />
          <p aria-live="polite" className="sr-only">{says !== LINES[0] && `Robot says: ${says}`}</p>
          <p aria-hidden className="mt-2 text-center text-sm text-muted">Psst, click the robot or try a highlighted word</p>
        </div>
      </div>
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden className="absolute inset-x-0 -bottom-px h-16 w-full fill-bg md:h-24">
        <path d="M0 62 C120 34 230 78 370 62 C450 52 470 12 560 22 C620 28 640 58 730 56 C900 52 990 84 1140 60 C1270 38 1340 42 1440 58 V110 H0Z" />
      </svg>
    </section>
  );
}
