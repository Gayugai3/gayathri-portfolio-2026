"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Download, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export function Reveal({ children, delay = 0, y = 30, className }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

export function Heading({ title, sub }: { title: string; sub?: string }) {
  return (
    <Reveal className="mb-14 text-center">
      <h2 className="title">{title}</h2>
      <div aria-hidden className="mx-auto mt-3 h-1 w-16 rounded-full bg-sun" />
      {sub && <p className="mx-auto mt-4 max-w-xl text-muted">{sub}</p>}
    </Reveal>
  );
}

/** Types each word, pauses, deletes it, moves on. Shows the first word, still, under reduced motion. */
export function Typewriter({ words }: { words: string[] }) {
  const [{ word, len, back }, set] = useState({ word: 0, len: words[0].length, back: false });
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = len === words[word].length;
    const t = setTimeout(() => {
      if (!back) set(full ? { word, len, back: true } : { word, len: len + 1, back });
      else set(len > 0 ? { word, len: len - 1, back } : { word: (word + 1) % words.length, len: 0, back: false });
    }, back ? 30 : full ? 1800 : 65);
    return () => clearTimeout(t);
  }, [word, len, back, words]);
  return (
    <p className="mt-4 h-8 text-lg font-semibold text-accent sm:text-2xl">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>{words[word].slice(0, len)}<span className="ml-0.5 inline-block h-[1em] w-[3px] animate-pulse rounded bg-sun align-[-0.12em]" /></span>
    </p>
  );
}

export function CvButton({ onDownload }: { onDownload?: () => void }) {
  const [done, setDone] = useState(false);
  const click = () => { setDone(true); onDownload?.(); setTimeout(() => setDone(false), 2500); };
  return (
    <a href={profile.cv} download onClick={click} className="btn-outline group">
      {done ? <Check size={16} /> : <Download size={16} className="transition-transform group-hover:translate-y-0.5" />}{done ? "Thank you!" : "Download CV"}
    </a>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); } catch { return; } // address is also shown as text
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return <button onClick={copy} aria-live="polite" className="btn-outline">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? "Copied" : "Copy email"}</button>;
}

export const GitHubIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" /></svg>
);
export const LinkedInIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Zm1.8 13.1H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" /></svg>
);

export function Socials() {
  const cls = "grid h-11 w-11 place-items-center rounded-full border border-line bg-card transition hover:-translate-y-0.5 hover:text-accent";
  return (
    <div className="flex gap-3">
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={cls}><GitHubIcon width={19} height={19} /></a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={cls}><LinkedInIcon width={18} height={18} /></a>
      <a href={`mailto:${profile.email}`} aria-label="Email" className={cls}><Mail size={19} /></a>
    </div>
  );
}
