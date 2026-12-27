"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { projects } from "@/lib/data";
import { projectScenes } from "../ProjectScenes";
import { Heading } from "../ui";

const skies = ["from-[#dbe9ff] to-[#a9cbfc]", "from-[#fff3d6] to-[#f8d488]", "from-[#efe9ff] to-[#cbbdf5]"];
const all = projects.map((_, i) => i);
const filters = ["All", "Next.js", "React", "Angular", "GraphQL", "Socket.IO"];

/** Looping 3D carousel: swipe, arrow keys, buttons or a click on a side card. The front card opens the details. */
export function Projects() {
  const [tag, setTag] = useState("All");
  const [at, setAt] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const downX = useRef(0); // a press that moved is a swipe, not a click

  const shown = tag === "All" ? all : all.filter((i) => projects[i].tags.includes(tag));
  const n = shown.length, half = Math.floor(n / 2);
  const p = projects[shown[at]];
  const go = (d: number) => setAt((at + d + n) % n);

  return (
    <>
      <Heading title="Projects I've Worked On" sub="Swipe through, or pick a technology to see where I used it." />

      <div role="group" aria-label="Filter by technology" className="-mt-7 mb-4 flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button key={f} aria-pressed={tag === f} onClick={() => { setTag(f); setAt(0); }}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${tag === f ? "bg-sun text-[#101a44]" : "bg-card text-muted hover:text-fg"}`}>
            {f} <span className="opacity-70">{f === "All" ? projects.length : projects.filter((x) => x.tags.includes(f)).length}</span>
          </button>
        ))}
      </div>

      <motion.div role="group" aria-roledescription="carousel" aria-label="Projects" className="relative h-[510px] touch-pan-y select-none [perspective:1400px] sm:h-[540px]"
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        onPointerDown={(e) => { downX.current = e.clientX; }}
        onPanEnd={(_, i) => { if (Math.abs(i.offset.x) > 50 && Math.abs(i.offset.x) > Math.abs(i.offset.y)) go(i.offset.x < 0 ? 1 : -1); }}>
        <AnimatePresence initial={false}>
          {shown.map((id, i) => {
            const d = ((i - at + half + n) % n) - half, front = d === 0, far = Math.abs(d) > 1;
            const job = projects[id];
            return (
              <motion.div key={job.title} inert={far} aria-hidden={far} style={{ zIndex: 10 - Math.abs(d) }}
                className="absolute inset-y-4 left-1/2 -ml-[min(41vw,230px)] w-[min(82vw,460px)]"
                initial={{ opacity: 0, scale: 0.6 }} exit={{ opacity: 0, scale: 0.6 }}
                animate={{ x: `${d * 68}%`, rotateY: d * -24, scale: 1 - Math.abs(d) * 0.18, opacity: far ? 0 : front ? 1 : 0.75 }}
                transition={{ type: "spring", stiffness: 170, damping: 24 }}>
                <button aria-label={front ? `${job.title}: open details` : `Show ${job.title}`}
                  onClick={(e) => { if (e.detail && Math.abs(e.clientX - downX.current) > 10) return; if (front) dialog.current?.showModal(); else setAt(i); }}
                  onPointerMove={(e) => {
                    if (!front || e.pointerType !== "mouse") return;
                    const r = e.currentTarget.getBoundingClientRect(), css = e.currentTarget.style;
                    css.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5) * 2)); css.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5) * 2));
                  }}
                  onPointerLeave={(e) => { e.currentTarget.style.removeProperty("--mx"); e.currentTarget.style.removeProperty("--my"); }}
                  className={`project-card group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-line bg-card text-left shadow-2xl shadow-[#2b4a8f]/25 ${front ? "front" : ""}`}>
                  <span className={`relative block shrink-0 bg-linear-to-br ${skies[id % 3]}`}>
                    <svg viewBox="0 0 460 260" aria-hidden className="scene block w-full">{projectScenes[id]}</svg>
                    <span aria-hidden className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[#141d45] text-sm font-bold text-white">0{id + 1}</span>
                  </span>
                  <span className="flex flex-1 flex-col p-5 sm:p-6">
                    <span className="text-sm font-medium text-muted">{job.tagline}</span>
                    <span className="mt-1 text-2xl font-bold sm:text-3xl">{job.title}</span>
                    <span className="mb-3 mt-2 line-clamp-3 text-[15px] leading-relaxed text-muted">{job.desc}</span>
                    <span className="mt-auto flex items-center justify-between gap-3">
                      <span className="rounded-full bg-accent/15 px-3.5 py-1.5 text-sm font-semibold text-accent">{job.metric}</span>
                      <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sun text-[#101a44] transition-transform duration-300 group-hover:-rotate-45"><ArrowRight size={20} /></span>
                    </span>
                  </span>
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <div className={`mt-4 flex items-center justify-center gap-5 ${n < 2 ? "invisible" : ""}`}>
        <button onClick={() => go(-1)} aria-label="Previous project" className="btn-outline !h-12 !w-12 !p-0"><ArrowLeft size={20} /></button>
        <div className="flex">
          {shown.map((id, i) => (
            <button key={id} onClick={() => setAt(i)} aria-label={`Show ${projects[id].title}`} aria-current={i === at} className="grid h-8 cursor-pointer place-items-center px-1">
              <span className={`h-2.5 rounded-full transition-all duration-300 ${i === at ? "w-7 bg-accent" : "w-2.5 bg-accent/30"}`} />
            </button>
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next project" className="btn-outline !h-12 !w-12 !p-0"><ArrowRight size={20} /></button>
      </div>
      <p aria-live="polite" className="sr-only">{p.title}, {at + 1} of {n}</p>

      {/* a click on the backdrop lands on the dialog itself */}
      <dialog ref={dialog} aria-labelledby="project-title" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        className="m-auto max-h-[88svh] w-[min(92vw,680px)] overflow-y-auto overscroll-contain rounded-[2rem] bg-card p-0 text-fg shadow-2xl backdrop:bg-[#0b1130]/60 open:animate-rise">
        <div className="p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted">{p.tagline}</p>
              <h3 id="project-title" className="mt-1 text-3xl font-bold">{p.title}</h3>
            </div>
            <button onClick={() => dialog.current?.close()} aria-label="Close" className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full bg-accent/15 text-accent"><X size={20} /></button>
          </div>
          <p className="mt-4 inline-block rounded-full bg-sun px-4 py-1.5 text-sm font-bold text-[#101a44]">{p.metric}</p>
          <p className="mt-5 text-lg leading-relaxed">{p.desc}</p>
          <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
          <div className="mt-7 flex flex-wrap items-center gap-2">
            {p.tags.map((t) => <span key={t} className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">{t}</span>)}
            {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="btn-primary ml-auto">Visit site <ArrowUpRight size={16} /></a>}
          </div>
        </div>
      </dialog>
    </>
  );
}
