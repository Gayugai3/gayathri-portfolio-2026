// Small drawings for the project cards (not screenshots). Shapes move while the card is in front: see .scene in globals.css.
const N = "#141d45", B = "#6ea0ea", Y = "#f8cc68", L = "#cbbdf5", W = "#ffffff";

const Window = ({ children }: { children: React.ReactNode }) => (
  <>
    <rect x="70" y="42" width="320" height="196" rx="18" fill={N} opacity=".18" transform="translate(0 10)" />
    <rect x="70" y="42" width="320" height="196" rx="18" fill={W} /><path d="M70 74 V60 Q70 42 88 42 H372 Q390 42 390 60 V74Z" fill={N} />
    <circle cx="90" cy="58" r="5" fill="#fb8f86" /><circle cx="106" cy="58" r="5" fill={Y} /><circle cx="122" cy="58" r="5" fill="#8fd6a8" />
    {children}
  </>
);
const Tick = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y} l7 7 l13 -15`} stroke={W} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />;

/** Same order as `projects` in lib/data.ts. */
export const projectScenes = [
  <g key="cyonix">
    <Window>
      <text x="92" y="104" fontSize="14" fontWeight="700" fill={N}>Database queries</text>
      <rect x="92" y="116" width="170" height="24" rx="8" fill="#fb8f86" className="grow" /><text x="102" y="133" fontSize="13" fontWeight="700" fill={N}>Before: ~400</text>
      <rect x="92" y="152" width="8" height="24" rx="4" fill="#5cc98a" /><text x="110" y="169" fontSize="13" fontWeight="700" fill={N}>After: 2</text>
      <path d="M92 214 h170" stroke="#dbe6fa" strokeWidth="10" strokeLinecap="round" />
    </Window>
    <g className="near"><path d="M338 106 L394 126 V170 C394 204 368 224 338 236 C308 224 282 204 282 170 V126Z" fill={B} /><path d="M338 106 L394 126 V170 C394 204 368 224 338 236Z" fill="#4b80d8" /><path d="M314 170 l17 17 l32 -36" stroke={W} strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="draw" /></g>
  </g>,
  <g key="site">
    <Window>
      <rect x="150" y="51" width="180" height="15" rx="7.500" fill="#33407a" /><text x="240" y="62.500" textAnchor="middle" fontSize="10.500" fill={W}>vcyberiz.com</text>
      <rect x="90" y="92" width="130" height="16" rx="8" fill={N} className="grow" /><rect x="90" y="116" width="100" height="9" rx="4.500" fill="#c9d6f1" className="grow" /><rect x="90" y="138" width="64" height="20" rx="10" fill={Y} className="pop" />
      {[90, 188, 286].map((x, i) => <rect key={x} x={x} y="176" width="84" height="46" rx="10" fill={[B, L, Y][i]} className="pop" style={{ animationDelay: `${0.3 + i * 0.15}s` }} />)}
    </Window>
    <g className="near"><circle cx="338" cy="122" r="46" fill={B} /><path d="M292 122 H384 M338 76 V168 M338 76 C306 100 306 144 338 168 M338 76 C370 100 370 144 338 168" stroke={W} strokeWidth="4" fill="none" /></g>
  </g>,
  <g key="insurance">
    <rect x="0" y="206" width="460" height="54" fill="#33407a" /><path d="M-60 233 H520" stroke={Y} strokeWidth="6" strokeDasharray="34 26" className="road" />
    <g className="near"><path d="M230 34 C150 34 104 84 96 126 Q113 112 130 126 Q147 112 163 126 Q180 112 197 126 Q213 112 230 126 Q247 112 263 126 Q280 112 297 126 Q313 112 330 126 Q347 112 364 126 C356 84 310 34 230 34Z" fill={B} /><path d="M230 34 C202 60 196 100 197 126 Q213 112 230 126 Q247 112 263 126 C264 100 258 60 230 34Z" fill="#a9cbfc" /><path d="M230 26 V150" stroke={N} strokeWidth="5" strokeLinecap="round" /></g>
    <g className="bounce"><path d="M112 206 V182 Q112 170 126 168 L160 164 L186 142 Q192 138 200 138 H266 Q276 138 284 146 L304 164 L336 170 Q350 173 350 188 V206Z" fill={W} /><path d="M178 164 L196 148 H226 V164Z M236 148 H264 Q270 148 275 153 L286 164 H236Z" fill="#a9cbfc" /><rect x="338" y="178" width="12" height="9" rx="4" fill={Y} /><rect x="112" y="180" width="9" height="10" rx="4" fill="#fb8f86" /></g>
    {[164, 298].map((x) => <g key={x}><circle cx={x} cy="207" r="20" fill={N} /><g className="spin"><circle cx={x} cy="207" r="10" fill="#dbe6fa" /><path d={`M${x - 10} 207 h20 M${x} 197 v20`} stroke={N} strokeWidth="3" /></g></g>)}
  </g>,
  <g key="vathiyar">
    <Window>
      <rect x="92" y="92" width="190" height="14" rx="7" fill={N} className="grow" />
      {[0, 1, 2].map((i) => <g key={i} className="pop" style={{ animationDelay: `${0.2 + i * 0.15}s` }}><rect x="92" y={120 + i * 36} width="210" height="28" rx="14" fill={i === 1 ? "#5cc98a" : "#e3ebfb"} /><circle cx="108" cy={134 + i * 36} r="7" fill={W} /><rect x="124" y={130 + i * 36} width={[120, 90, 140][i]} height="8" rx="4" fill={i === 1 ? W : "#b3c3e6"} /></g>)}
      <Tick x={272} y={170} />
    </Window>
    <g className="near"><path d="M348 92 L414 120 L348 148 L282 120Z" fill={N} /><path d="M312 134 V160 Q348 182 384 160 V134 L348 149Z" fill="#33407a" /><path d="M404 124 V160" stroke={Y} strokeWidth="5" strokeLinecap="round" /><circle cx="404" cy="166" r="8" fill={Y} /></g>
  </g>,
  <g key="invicti">
    <Window>
      <rect x="92" y="92" width="150" height="16" rx="8" fill={N} className="grow" /><rect x="92" y="116" width="190" height="9" rx="4.500" fill="#c9d6f1" className="grow" /><rect x="92" y="132" width="150" height="9" rx="4.500" fill="#c9d6f1" className="grow" /><rect x="92" y="158" width="276" height="62" rx="12" fill="#e3ebfb" />
    </Window>
    <g className="pop" style={{ animationDelay: ".4s" }}><rect x="222" y="112" width="186" height="116" rx="18" fill={Y} /><text x="315" y="142" textAnchor="middle" fontSize="16" fontWeight="700" fill={N}>Join the webinar</text><rect x="242" y="154" width="146" height="22" rx="8" fill={W} /><rect x="268" y="188" width="94" height="26" rx="13" fill={N} /><text x="315" y="205.500" textAnchor="middle" fontSize="12.500" fontWeight="700" fill={W}>Register</text></g>
    <g className="near"><path d="M58 176 L118 146 V216 L58 190Z" fill={B} /><rect x="40" y="172" width="26" height="24" rx="8" fill={N} /><path d="M70 196 L78 226 H92 L86 200" fill="#4b80d8" /><path d="M130 164 l16 -8 M132 182 h18 M130 199 l16 8" stroke={N} strokeWidth="5" strokeLinecap="round" /></g>
  </g>,
  <g key="freelance">
    <rect x="150" y="26" width="160" height="250" rx="28" fill={N} /><rect x="160" y="38" width="140" height="240" rx="18" fill="#e3ebfb" /><rect x="206" y="44" width="48" height="8" rx="4" fill={N} />
    <g className="near">
      {[[100, 72, 150, B], [212, 122, 148, Y], [100, 172, 124, L]].map(([x, y, w, c], i) => <g key={i} className="pop" style={{ animationDelay: `${0.15 + i * 0.3}s` }}><rect x={x} y={y} width={w} height="38" rx="19" fill={String(c)} /><rect x={Number(x) + 18} y={Number(y) + 15} width={Number(w) - 36} height="8" rx="4" fill={i === 1 ? N : W} /></g>)}
    </g>
    <g fill={N}>{[0, 1, 2].map((i) => <circle key={i} cx={256 + i * 14} cy="194" r="5" className="animate-floaty" style={{ animationDelay: `${i * 0.2}s`, animationDuration: "1s" }} />)}</g>
  </g>,
];
