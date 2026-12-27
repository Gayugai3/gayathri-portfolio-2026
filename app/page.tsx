import { Sparkle } from "lucide-react";
import Navbar from "@/components/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { profile, skills } from "@/lib/data";

const section = "mx-auto max-w-6xl scroll-mt-10 px-5 py-14 sm:px-8 md:py-20";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />

        {/* scrolling ribbon: the list is doubled so the loop is seamless */}
        <div aria-hidden className="-mx-4 my-10 -rotate-2 overflow-hidden bg-sun py-4 text-[#101a44] shadow-lg">
          <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
            {[...skills, ...skills].map((s, i) => <span key={i} className="flex items-center gap-6 pr-6 text-lg font-bold">{s.name}<Sparkle size={16} className="fill-current" /></span>)}
          </div>
        </div>

        <section id="about" className={section}><About /></section>
        <section id="experience" className={section}><Experience /></section>
        <section id="skills" className={section}><Skills /></section>
        <section id="projects" className={section}><Projects /></section>
        <section id="education" className={section}><Education /></section>
        <section id="contact" className={section}><Contact /></section>
      </main>
      <footer className="border-t border-line px-5 py-8 text-center text-sm text-muted">© {profile.fullName}</footer>
    </>
  );
}
