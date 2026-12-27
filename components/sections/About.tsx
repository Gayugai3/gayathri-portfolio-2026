"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Gauge, GraduationCap } from "lucide-react";
import { about } from "@/lib/data";
import { AboutArt } from "../Illustrations";
import { Reveal } from "../ui";

const icons = [Code, Gauge, GraduationCap];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [scene, setScene] = useState(0);
  const [tour, setTour] = useState(true); // shows each scene once, until someone takes over

  useEffect(() => {
    if (!inView || !tour || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => { setScene((scene + 1) % 3); if (scene === 2) setTour(false); }, 3200);
    return () => clearTimeout(t);
  }, [inView, tour, scene]);

  const pick = (i: number) => { setTour(false); setScene(i); };

  return (
    <div ref={ref} className="items-center lg:grid lg:grid-cols-[6fr_5fr] lg:gap-14">
      {/* on phones she stays in view while the points scroll */}
      <motion.div initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: "easeOut" }}
        className="z-10 -mx-5 mb-6 bg-bg px-5 pb-3 sm:-mx-8 sm:px-8 lg:static lg:m-0 lg:bg-transparent lg:p-0 max-lg:[@media(min-height:600px)]:sticky max-lg:top-16">
        <AboutArt scene={scene} className="mx-auto w-full max-w-[19rem] sm:max-w-md lg:max-w-none" />
      </motion.div>

      <div>
        <Reveal>
          <h2 className="title !leading-tight">{about.heading}</h2>
          <div aria-hidden className="mt-4 h-1 w-16 rounded-full bg-sun" />
          <p className="mt-5 text-lg leading-relaxed text-muted">{about.text}</p>
        </Reveal>
        <ul className="mt-7 space-y-2">
          {about.points.map((p, i) => {
            const Icon = icons[i], on = scene === i;
            return (
              <li key={p.title}>
                <button onClick={() => pick(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse") pick(i); }} aria-pressed={on} className="relative flex w-full cursor-pointer items-start gap-4 rounded-3xl p-4 text-left">
                  {on && <motion.span layoutId="about-pill" className="absolute inset-0 rounded-3xl bg-card shadow-lg" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                  <span aria-hidden className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-[#101a44] transition-all duration-500 ${on ? "-rotate-6 scale-110 bg-[#f8cc68]" : "bg-[#a9cbfc]"}`}><Icon size={22} /></span>
                  <span className="relative">
                    <span className="block text-xl font-bold">{p.title}</span>
                    <span className="mt-1 block leading-relaxed text-muted">{p.text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
