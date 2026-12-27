"use client";
import { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Hand-drawn SVG artwork. Colours are fixed on purpose so it looks the same in light and dark mode.
const NAVY = "#141d45";

/** Robot, drawn in a 170 x 270 box. `id` keeps gradient ids unique when it is used more than once. */
function RobotArt({ id }: { id: string }) {
  const u = (n: string) => `url(#${id}-${n})`;
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-w`} cx=".34" cy=".2" r=".95"><stop stopColor="#fff" /><stop offset=".45" stopColor="#f1f5ff" /><stop offset=".8" stopColor="#c3d1f0" /><stop offset="1" stopColor="#9db2e0" /></radialGradient>
        <radialGradient id={`${id}-b`} cx=".35" cy=".25" r=".9"><stop stopColor="#d3e5ff" /><stop offset=".4" stopColor="#86b3f5" /><stop offset="1" stopColor="#3f74cc" /></radialGradient>
        <radialGradient id={`${id}-v`} cx=".4" cy=".15" r="1"><stop stopColor="#3a4a8c" /><stop offset=".5" stopColor="#18224f" /><stop offset="1" stopColor="#0b1130" /></radialGradient>
        <radialGradient id={`${id}-g`}><stop stopColor="#7cc4ff" stopOpacity=".55" /><stop offset="1" stopColor="#7cc4ff" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <path d="M104 34 Q108 20 120 12" stroke="#7fa6e2" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M103 32 Q107 20 118 13" stroke="#dbe9ff" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="123" cy="11" r="10" fill={u("b")} /><circle cx="119.500" cy="7" r="2.500" fill="#fff" opacity=".9" />
      <path d="M36 270 C28 200 42 150 88 150 C136 150 148 200 142 270Z" fill={u("w")} />
      <rect x="66" y="138" width="44" height="24" fill="#8fa5d6" /><path d="M66 151 H110" stroke="#6d86c0" strokeWidth="3" />
      <ellipse cx="18" cy="90" rx="13" ry="23" fill={u("b")} /><ellipse cx="154" cy="90" rx="14" ry="25" fill={u("b")} />
      <rect x="18" y="30" width="136" height="118" rx="54" fill={u("w")} />
      <path d="M42 46 Q62 34 96 36" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
      <rect x="27" y="50" width="108" height="80" rx="36" fill="#b4c4e8" /><rect x="29" y="52" width="104" height="76" rx="34" fill={u("v")} />
      <g style={{ transform: "translate(calc(var(--look-x, 0) * 7px), calc(var(--look-y, 0) * 6px))" }}>
        <ellipse cx="59" cy="86" rx="24" ry="19" fill={u("g")} /><ellipse cx="103" cy="86" rx="24" ry="19" fill={u("g")} />
        <g className="animate-blink" stroke="#d3ecff" strokeWidth="6" fill="none" strokeLinecap="round"><path d="M50 90 q9 -13 18 0" /><path d="M94 90 q9 -13 18 0" /></g>
        <path d="M71 104 q10 10 20 0" stroke="#d3ecff" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
      <path d="M36 84 C36 64 48 57 64 57 H98 C84 62 56 68 36 84Z" fill={u("s")} />
    </g>
  );
}

export function Robot({ className }: { className?: string }) {
  const id = useId();
  return <svg viewBox="0 0 172 215" className={className} aria-hidden><RobotArt id={id} /></svg>;
}

function Bubble({ x, y, w, text, fill, delay }: { x: number; y: number; w: number; text: string; fill: string; delay: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="animate-floaty" style={{ animationDelay: delay }}>
        <path d={`M18 40 L10 70 L46 48Z`} fill={fill} />
        <rect width={w} height="52" rx="24" fill={fill} />
        <text key={text} className="animate-rise" x={w / 2} y="33" textAnchor="middle" fontSize="20" fontWeight="700" fill={NAVY}>{text}</text>
      </g>
    </g>
  );
}

export function HeroArt({ className, robotSays }: { className?: string; robotSays: string }) {
  const robotW = Math.max(128, robotSays.length * 11 + 24);
  return (
    <svg viewBox="30 0 596 432" className={`overflow-visible ${className}`} role="img" aria-label="Illustration of Gayathri in a yellow knitted hoodie, waving beside a friendly robot at a desk">
      {/* dark mode only: a soft light behind her, so dark hair stands out */}
      <defs><radialGradient id="hero-halo"><stop stopColor="#8fb4ff" stopOpacity=".75" /><stop offset=".55" stopColor="#7ba3f5" stopOpacity=".4" /><stop offset="1" stopColor="#7ba3f5" stopOpacity="0" /></radialGradient></defs>
      <circle cx="330" cy="170" r="215" fill="url(#hero-halo)" className="hidden dark:block" />
      <image href="/girl-hero.webp" width="656" height="437.330" />
      <Bubble x={424} y={44} w={98} text="Hello!" fill="#ffffff" delay="0s" />
      {/* right edge stays put; the bubble grows to the left for longer replies */}
      <Bubble x={618 - robotW} y={126} w={robotW} text={robotSays} fill="#f8cc68" delay="-2s" />
    </svg>
  );
}

const POP = { initial: { opacity: 0, scale: 0.3 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.3 }, transition: { type: "spring", stiffness: 260, damping: 18 } } as const;
const origin = { transformBox: "fill-box", transformOrigin: "center" } as const;

/** Props around the girl for each point in the About section: 0 build, 1 improve, 2 explain. */
const SCENES = [
  <g key="build">
    <g className="animate-floaty">
      <rect x="372" y="60" width="176" height="122" rx="18" fill={NAVY} stroke="#4a5b9c" strokeWidth="2" />
      <circle cx="392" cy="80" r="5" fill="#fb8f86" /><circle cx="408" cy="80" r="5" fill="#f8cc68" /><circle cx="424" cy="80" r="5" fill="#8fd6a8" />
      {[[392, 104, 62, "#a9cbfc"], [408, 122, 104, "#f8cc68"], [408, 140, 74, "#cbbdf5"], [392, 158, 40, "#a9cbfc"]].map(([x, y, w, c], i) => (
        <rect key={i} x={x} y={y} width={w} height="8" rx="4" fill={String(c)} className="animate-type" style={{ animationDelay: `${i * 0.35}s` }} />
      ))}
    </g>
    <g className="animate-floaty" style={{ animationDelay: "-2s" }}>
      <rect x="-42" y="92" width="96" height="96" rx="28" fill="#f8cc68" transform="rotate(-10 6 140)" />
      <path d="M-8 122 L-26 142 L-6 158 M20 116 L38 132 L22 152" stroke={NAVY} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>,
  <g key="improve">
    <g className="animate-floaty">
      <rect x="372" y="56" width="176" height="130" rx="26" fill="#ffffff" />
      <path d="M402 150 A58 58 0 0 1 518 150" stroke="#dbe6fa" strokeWidth="16" fill="none" strokeLinecap="round" />
      <path d="M402 150 A58 58 0 0 1 518 150" stroke="#6ea0ea" strokeWidth="16" fill="none" strokeLinecap="round" pathLength={1} className="animate-gauge" />
      <path d="M460 150 L418 128" stroke={NAVY} strokeWidth="7" strokeLinecap="round" className="animate-needle" style={{ transformBox: "view-box", transformOrigin: "460px 150px" }} />
      <circle cx="460" cy="150" r="10" fill={NAVY} />
    </g>
    <g className="animate-floaty" style={{ animationDelay: "-2s" }}>
      <path d="M8 84 L56 102 V142 C56 172 34 190 8 200 C-18 190 -40 172 -40 142 V102Z" fill="#6ea0ea" />
      <path d="M-14 142 L2 158 L32 124" stroke="#fff" strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>,
  <g key="explain">
    <g className="animate-floaty">
      <rect x="366" y="54" width="188" height="130" rx="14" fill="#d9a55f" /><rect x="377" y="65" width="166" height="108" rx="7" fill="#2f6b58" />
      <text x="460" y="108" textAnchor="middle" fontSize="21" fontWeight="700" fill="#fff">Hello, World!</text>
      <path d="M398 128 H522 M398 146 H486" stroke="#fff" strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" />
    </g>
    <g className="animate-floaty" style={{ animationDelay: "-2s" }}>
      <path d="M8 84 C-22 84 -40 106 -40 130 C-40 150 -26 158 -20 172 H36 C42 158 56 150 56 130 C56 106 38 84 8 84Z" fill="#f8cc68" />
      <path d="M-14 184 H30 M-6 198 H22" stroke="#7f8fc4" strokeWidth="9" strokeLinecap="round" /><path d="M-8 132 L8 146 L24 132 M8 146 V170" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>,
];
const BACKDROPS = ["#a9cbfc", "#fbdc91", "#d3c7f8"];

export function AboutArt({ scene, className }: { scene: number; className?: string }) {
  return (
    <svg viewBox="-60 -12 640 524" className={className} role="img" aria-label="Illustration of Gayathri at a desk">
      <circle cx="256" cy="260" r="240" style={{ fill: BACKDROPS[scene], transition: "fill .6s" }} />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.g key={scene} {...POP} style={origin}>{SCENES[scene]}</motion.g>
      </AnimatePresence>
      <image href="/girl-about.webp" x="-2" width="520" height="520" />
      <AnimatePresence>
        {scene === 2 && (
          <motion.g key="glasses" initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} stroke={NAVY} strokeWidth="5" fill="#fff" fillOpacity=".15" strokeLinecap="round">
            <circle cx="224" cy="188" r="29" /><circle cx="296" cy="177" r="29" /><path d="M252 181 Q259 175 267 179 M195 193 L176 194 M325 172 L344 170" fill="none" />
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  );
}
