"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { experience } from "@/lib/data";
import { Heading } from "../ui";

/** Every job is in the page flow, so you pass all of them before the next section; the pinned list follows along. */
export function Experience() {
  const [active, setActive] = useState(0);
  const jobs = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: jobs, offset: ["start 0.27", "end 0.27"] });

  // the job crossing a thin band just below the top of the screen is the active one
  useEffect(() => {
    const cards = [...(jobs.current?.children ?? [])];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(cards.indexOf(e.target))), { rootMargin: "-25% 0px -70% 0px" });
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Heading title="Where I've Worked" sub="Scroll through each stop, or jump to one." />
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[300px_1fr] lg:items-start">
        <nav aria-label="Companies" className="sticky top-[72px] z-20 rounded-3xl bg-bg p-1 lg:top-24 lg:bg-transparent lg:p-0 lg:pl-5">
          <div aria-hidden className="absolute inset-y-2 left-0 hidden w-1.5 overflow-hidden rounded-full bg-line lg:block">
            <motion.div style={{ scaleY: scrollYProgress }} className="h-full origin-top rounded-full bg-sun" />
          </div>
          <ol className="grid grid-cols-2 gap-1 lg:grid-cols-1 lg:gap-2">
            {experience.map((job, i) => (
              <li key={job.company}>
                <a href={`#job-${i}`} aria-current={active === i ? "step" : undefined} className="group relative block rounded-2xl px-4 py-2.5 lg:px-5 lg:py-4">
                  {/* a plain fade: layout animations jump inside a pinned list while the page scrolls */}
                  <span aria-hidden className={`absolute inset-0 rounded-2xl bg-sun shadow-lg transition-opacity duration-300 ${active === i ? "" : "opacity-0"}`} />
                  <span className={`relative block transition duration-300 ${active === i ? "text-[#101a44] lg:translate-x-1" : "text-muted group-hover:translate-x-1 group-hover:text-fg"}`}>
                    <span className="block text-sm font-bold lg:text-lg">{job.company}</span>
                    <span className="hidden text-sm lg:block">{job.period}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div ref={jobs} className="space-y-8">
          {experience.map((job, i) => (
            <article key={job.company} id={`job-${i}`} className={`card relative scroll-mt-44 overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-2 after:ring-sun after:ring-inset after:transition-opacity after:duration-300 lg:scroll-mt-24 ${active === i ? "" : "after:opacity-0"}`}>
              <div className="bg-linear-to-r from-[#a9cbfc] to-[#ddd4fb] p-7 text-[#101a44] sm:p-9">
                <p className="text-sm font-semibold">{job.period}</p>
                <h3 className="mt-1 text-2xl font-bold sm:text-3xl">{job.role}</h3>
                <p className="mt-2 flex flex-wrap items-center gap-x-2 font-medium">{job.company} <MapPin size={15} /> {job.place}</p>
              </div>
              <div className="space-y-8 p-7 sm:p-9">
                {job.groups.map((g, gi) => (
                  <div key={gi}>
                    {g.title && (
                      <h4 className="mb-4 text-lg font-bold">
                        {g.url ? <a href={g.url} target="_blank" rel="noreferrer" className="hover:text-accent">{g.title} <ArrowUpRight size={16} className="inline" /></a> : g.title}
                      </h4>
                    )}
                    <ul className="space-y-3">
                      {g.points.map((p) => (
                        <li key={p} className="flex gap-3 leading-relaxed text-muted">
                          <span aria-hidden className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent"><Check size={12} strokeWidth={3} /></span>{p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
