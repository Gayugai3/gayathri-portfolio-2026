"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { profile, skills } from "@/lib/data";
import { Robot } from "../Illustrations";
import { CopyEmail, CvButton, Socials } from "../ui";

// Scripted answers, not a live AI. Edit freely.
const QA = [
  { q: "Open to new roles?", a: profile.contact },
  { q: "Willing to work abroad?", a: "Yes! Mainly in the United Arab Emirates, with employer-sponsored relocation." },
  { q: "How soon can you join?", a: `${profile.notice}.` },
  { q: "What's the main stack?", a: `Mostly ${skills.slice(0, 5).map((s) => s.name).join(", ")}. Plus Node.js, GraphQL and AWS.` },
  { q: "Proudest win?", a: "Reducing VAPT findings retrieval from approximately 400 database queries to 2 batched ones on CYONIX.ai." },
  { q: "How do I get in touch?", a: `Email ${profile.email}, or use the buttons right here.` },
];
type Msg = { me?: boolean; text: string };

export function Contact() {
  const [msgs, setMsgs] = useState<Msg[]>([{ text: "Hi! I'm Gayathri's robot. Ask me something." }]);
  const [typing, setTyping] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" }); }, [msgs, typing]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const ask = ({ q, a }: (typeof QA)[number]) => {
    setMsgs((m) => [...m, { me: true, text: q }]);
    setTyping(true);
    timer.current = setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { text: a.replace(/^I'm looking/, "Gayathri is looking") }]); }, 900);
  };

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div>
        <h2 className="title">Let&apos;s Build Something</h2>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">{profile.contact}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary"><Mail size={16} /> Email me</a>
          <CopyEmail email={profile.email} />
          <CvButton />
        </div>
        <p className="my-5 break-all text-sm font-medium">{profile.email}</p>
        <Socials />
      </div>

      <div className="relative mt-24">
        <motion.div aria-hidden animate={typing ? { rotate: [0, -6, 6, 0], y: [0, -10, 0] } : { rotate: 0, y: 0 }} transition={{ duration: 0.8 }} className="absolute -top-[118px] right-8 w-32"><Robot className="w-full" /></motion.div>
        <div className="card relative overflow-hidden rounded-[2rem]">
          <div ref={log} role="log" aria-label="Chat with the robot" tabIndex={0} className="flex h-80 flex-col gap-3 overflow-y-auto bg-linear-to-b from-sky/60 to-card p-5">
            {msgs.map((m, i) => (
              <p key={i} className={`animate-rise max-w-[85%] rounded-3xl px-5 py-3 text-sm leading-relaxed shadow-sm ${m.me ? "self-end rounded-br-md bg-sun text-[#101a44]" : "self-start rounded-bl-md bg-card"}`}>{m.text}</p>
            ))}
            {typing && (
              <div aria-hidden className="flex gap-1.5 self-start rounded-3xl rounded-bl-md bg-card px-5 py-4 shadow-sm">
                {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-accent" style={{ animationDelay: `${d * 120}ms` }} />)}
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2 border-t border-line p-4">
            {QA.map((x) => (
              <button key={x.q} disabled={typing} onClick={() => ask(x)} className="cursor-pointer rounded-full border border-accent/70 px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/10 active:scale-95 disabled:opacity-50">{x.q}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
