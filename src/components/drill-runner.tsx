import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  COMMAND,
  ENGLISH,
  GK,
  GPE,
  INTERVIEW,
  ICT,
  LECTURETTE,
  MATHS,
  NONVERBAL,
  SCT,
  SRT,
  SCIENCE,
  TAT,
  VERBAL,
  WAT,
  type Kind,
  type Mcq,
} from "@/data/bank";
import { saveAttempt } from "@/lib/issb/api";
import { getPracticeTopics, getTopicFilteredQuestions, getQuestionsByIds } from "@/lib/issb/topic-practice";
import { scoreSrt, scoreStory, scoreWat } from "@/lib/issb/score";
import { Btn, Card } from "@/components/shell";
import { useMe } from "@/components/me";
import { getMockConfig, type MockLevel } from "@/data/mock-config";

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j]!;
    copy[j] = tmp!;
  }
  return copy;
}

type Step =
  | { mode: "mcq"; title: string; q: Mcq; seconds?: number }
  | { mode: "wat"; title: string; word: string; hint: string; seconds: number }
  | { mode: "write"; title: string; prompt: string; teach: string; seconds: number; minWords: number; scorer: "story" | "srt" | "lines" };

function buildSteps(kind: Kind, topic?: string, mockLevel: MockLevel = "intermediate", questionIds: string[] = []): Step[] {
  const selected = questionIds.length ? getQuestionsByIds(kind, questionIds) : topic ? getTopicFilteredQuestions(kind, topic) ?? [] : undefined;
  if (kind === "verbal") {
    const questions = selected ?? VERBAL;
    return shuffle(questions).slice(0, topic ? questions.length : 10).map((q) => ({ mode: "mcq", title: "Verbal", q, seconds: 30 }));
  }
  if (kind === "nonverbal") {
    const questions = selected ?? NONVERBAL;
    return shuffle(questions).slice(0, topic ? questions.length : 8).map((q) => ({ mode: "mcq", title: "Non-verbal", q, seconds: 35 }));
  }
  if (kind === "gk") {
    const questions = selected ?? GK;
    return shuffle(questions).slice(0, topic ? questions.length : 10).map((q) => ({ mode: "mcq", title: "General knowledge", q }));
  }
  if (kind === "english") return shuffle(selected ?? ENGLISH).map((q) => ({ mode: "mcq", title: "English", q, seconds: q.passage ? 60 : 30 }));
  if (kind === "maths") return shuffle(selected ?? MATHS).map((q) => ({ mode: "mcq", title: "Mathematics", q, seconds: q.difficulty === "advanced" ? 60 : 45 }));
  if (kind === "science") return shuffle(selected ?? SCIENCE).map((q) => ({ mode: "mcq", title: "Everyday science", q }));
  if (kind === "ict") return shuffle(selected ?? ICT).map((q) => ({ mode: "mcq", title: "ICT & digital literacy", q }));
  if (kind === "wat")
    return shuffle(WAT)
      .slice(0, 10)
      .map((w) => ({ mode: "wat", title: "WAT", word: w.w, hint: w.hint, seconds: 20 }));
  if (kind === "tat") {
    const t = shuffle(TAT)[0]!;
    return [{ mode: "write", title: t.title, prompt: t.scene, teach: t.teach, seconds: 240, minWords: 25, scorer: "story" }];
  }
  if (kind === "srt")
    return shuffle(SRT)
      .slice(0, 6)
      .map((s) => ({ mode: "write", title: "SRT", prompt: s.s, teach: s.teach, seconds: 45, minWords: 4, scorer: "srt" }));
  if (kind === "sct")
    return shuffle(SCT)
      .slice(0, 6)
      .map((s) => ({ mode: "write", title: "Sentence", prompt: s, teach: "Complete the sentence naturally and accurately. Use your own experience; do not invent a story.", seconds: 40, minWords: 4, scorer: "srt" }));
  if (kind === "interview") {
    const q = shuffle(INTERVIEW)[0]!;
    return [{ mode: "write", title: q.title, prompt: q.prompt, teach: q.teach, seconds: 90, minWords: 12, scorer: "lines" }];
  }
  if (kind === "lecturette") {
    const q = shuffle(LECTURETTE)[0]!;
    return [{ mode: "write", title: q.title, prompt: q.prompt, teach: q.teach, seconds: 180, minWords: 20, scorer: "lines" }];
  }
  if (kind === "gpe") {
    const q = shuffle(GPE)[0]!;
    return [{ mode: "write", title: q.title, prompt: q.prompt, teach: q.teach, seconds: 300, minWords: 30, scorer: "story" }];
  }
  if (kind === "command") {
    const q = shuffle(COMMAND)[0]!;
    return [{ mode: "write", title: q.title, prompt: q.prompt, teach: q.teach, seconds: 180, minWords: 20, scorer: "lines" }];
  }
  const counts = getMockConfig(mockLevel);
  const timed = (seconds: number) => Math.max(10, Math.round(seconds * counts.timeMultiplier));
  const verbal = shuffle(VERBAL).slice(0, counts.verbal).map((q) => ({ mode: "mcq" as const, title: "Mock · Verbal", q, seconds: timed(30) }));
  const nonverbal = shuffle(NONVERBAL).slice(0, counts.nonverbal).map((q) => ({ mode: "mcq" as const, title: "Mock · Non-verbal", q, seconds: timed(35) }));
  const gk = shuffle(GK).slice(0, counts.gk).map((q) => ({ mode: "mcq" as const, title: "Mock · General knowledge", q, seconds: timed(30) }));
  const science = shuffle(SCIENCE).slice(0, counts.science).map((q) => ({ mode: "mcq" as const, title: "Mock · Science", q, seconds: timed(30) }));
  const maths = shuffle(MATHS).slice(0, counts.maths).map((q) => ({ mode: "mcq" as const, title: "Mock · Quantitative aptitude", q, seconds: timed(q.difficulty === "advanced" ? 60 : 45) }));
  const wat = shuffle(WAT).slice(0, counts.wat).map((w) => ({ mode: "wat" as const, title: "Mock · WAT", word: w.w, hint: w.hint, seconds: timed(20) }));
  const srt = shuffle(SRT).slice(0, counts.srt).map((s) => ({ mode: "write" as const, title: "Mock · SRT", prompt: s.s, teach: s.teach, seconds: timed(40), minWords: 4, scorer: "srt" as const }));
  return [...verbal, ...nonverbal, ...gk, ...science, ...maths, ...wat, ...srt];
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}:${String(s).padStart(2, "0")}` : `${s}s`;
}

function NonverbalDiagram({ kind }: { kind: NonNullable<Mcq["visual"]> }) {
  const ink = "#315d55";
  const gold = "#d49a43";
  const arrow = (x: number, y: number, direction: "up" | "right" | "down" | "left") => {
    const points = {
      up: `${x},${y-28} ${x-15},${y-7} ${x-6},${y-7} ${x-6},${y+25} ${x+6},${y+25} ${x+6},${y-7} ${x+15},${y-7}`,
      right: `${x+28},${y} ${x+7},${y-15} ${x+7},${y-6} ${x-25},${y-6} ${x-25},${y+6} ${x+7},${y+6} ${x+7},${y+15}`,
      down: `${x},${y+28} ${x-15},${y+7} ${x-6},${y+7} ${x-6},${y-25} ${x+6},${y-25} ${x+6},${y+7} ${x+15},${y+7}`,
      left: `${x-28},${y} ${x-7},${y-15} ${x-7},${y-6} ${x+25},${y-6} ${x+25},${y+6} ${x-7},${y+6} ${x-7},${y+15}`,
    };
    return points[direction];
  };
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-line bg-surface-2 p-2">
      {kind === "shape-sequence" ? (
        <svg viewBox="0 0 640 150" role="img" aria-label="Figure sequence: triangle, square, pentagon, and a missing final shape" className="block w-full">
          {[20,175,330,485].map((x) => <rect key={x} x={x} y="18" width="130" height="114" rx="12" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth={2} />)}
          <polygon points="85,42 48,105 122,105" fill={ink}/>
          <rect x="212" y="42" width="56" height="56" rx="2" fill={ink}/>
          <polygon points="395,38 430,63 417,105 373,105 360,63" fill={ink}/>
          <text x="550" y="91" textAnchor="middle" fontSize="44" fontWeight="700" fill={gold}>?</text>
        </svg>
      ) : null}
      {kind === "arrow-cycle" ? (
        <svg viewBox="0 0 640 150" role="img" aria-label="Four panels showing an upward arrow, rightward arrow, downward arrow, and a missing arrow" className="block w-full">
          {[20,175,330,485].map((x) => <rect key={x} x={x} y="18" width="130" height="114" rx="12" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth={2} />)}
          <polygon points={arrow(85,75,"up")} fill={ink}/>
          <polygon points={arrow(240,75,"right")} fill={ink}/>
          <polygon points={arrow(395,75,"down")} fill={ink}/>
          <text x="550" y="91" textAnchor="middle" fontSize="44" fontWeight="700" fill={gold}>?</text>
        </svg>
      ) : null}
      {kind === "dot-matrix" ? (
        <svg viewBox="0 0 640 150" role="img" aria-label="Four panels with one dot, two dots, three dots, and a missing final group" className="block w-full">
          {[20,175,330,485].map((x) => <rect key={x} x={x} y="18" width="130" height="114" rx="12" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth={2} />)}
          <circle cx="85" cy="75" r="9" fill={ink}/>
          <circle cx="225" cy="60" r="9" fill={ink}/><circle cx="255" cy="90" r="9" fill={ink}/>
          <circle cx="370" cy="60" r="9" fill={ink}/><circle cx="420" cy="60" r="9" fill={ink}/><circle cx="395" cy="94" r="9" fill={ink}/>
          <text x="550" y="91" textAnchor="middle" fontSize="44" fontWeight="700" fill={gold}>?</text>
        </svg>
      ) : null}
      {kind === "mirror-arrow" ? (
        <svg viewBox="0 0 640 170" role="img" aria-label="An upward-right arrow on the left, a vertical mirror line in the centre, and an empty reflection panel on the right" className="block w-full">
          <rect x="35" y="15" width="250" height="140" rx="12" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth={2}/>
          <rect x="355" y="15" width="250" height="140" rx="12" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth={2}/>
          <path d="M320 8 V162" stroke={gold} strokeWidth="4" strokeDasharray="8 7"/>
          <polygon points="190,45 190,91 220,61 207,48" fill={ink}/>
          <path d="M190 91 L125 125" stroke={ink} strokeWidth="12" strokeLinecap="round"/>
          <text x="160" y="140" textAnchor="middle" fontSize="13" fill={ink}>Original</text>
          <text x="480" y="140" textAnchor="middle" fontSize="13" fill={ink}>Reflection?</text>
        </svg>
      ) : null}
      {kind === "corner-path" ? (
        <svg viewBox="0 0 640 170" role="img" aria-label="A square with numbered positions one at top left, two at top right, three at bottom right, and a question at bottom left" className="block w-full">
          <rect x="210" y="18" width="220" height="130" rx="8" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth="3"/>
          <circle cx="210" cy="18" r="15" fill={ink}/><text x="210" y="23" textAnchor="middle" fontSize="14" fill="white">1</text>
          <circle cx="430" cy="18" r="15" fill={ink}/><text x="430" y="23" textAnchor="middle" fontSize="14" fill="white">2</text>
          <circle cx="430" cy="148" r="15" fill={ink}/><text x="430" y="153" textAnchor="middle" fontSize="14" fill="white">3</text>
          <circle cx="210" cy="148" r="15" fill={gold}/><text x="210" y="153" textAnchor="middle" fontSize="14" fill="white">?</text>
        </svg>
      ) : null}
      {kind === "rotation-arrow" ? (
        <svg viewBox="0 0 640 170" role="img" aria-label="An upward arrow with a clockwise curved rotation indicator and an empty result panel" className="block w-full">
          <rect x="35" y="15" width="250" height="140" rx="12" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth={2}/>
          <rect x="355" y="15" width="250" height="140" rx="12" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth={2}/>
          <polygon points={arrow(160,85,"up")} fill={ink}/>
          <path d="M235 55 A62 62 0 0 1 235 115" fill="none" stroke={gold} strokeWidth="5" strokeLinecap="round"/>
          <path d="M222 105 L235 117 L244 101" fill="none" stroke={gold} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
          <text x="160" y="140" textAnchor="middle" fontSize="13" fill={ink}>Before</text>
          <text x="480" y="140" textAnchor="middle" fontSize="13" fill={ink}>After 90° clockwise</text>
        </svg>
      ) : null}

      {kind === "shape-matrix" ? (
        <svg viewBox="0 0 420 300" role="img" aria-label="A three by three shape matrix with the final cell missing" className="block w-full">
          {Array.from({length:9},(_,i)=>{const x=20+(i%3)*130,y=15+Math.floor(i/3)*92;return <rect key={i} x={x} y={y} width="112" height="76" rx="8" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth="2"/>;})}
          <circle cx="76" cy="53" r="16" fill={ink}/>
          <polygon points="206,34 187,69 225,69" fill={ink}/>
          <rect x="317" y="37" width="30" height="30" fill={ink}/>
          <polygon points="76,126 57,161 95,161" fill={ink}/>
          <rect x="187" y="129" width="30" height="30" fill={ink}/>
          <circle cx="336" cy="145" r="16" fill={ink}/>
          <rect x="61" y="221" width="30" height="30" fill={ink}/>
          <circle cx="206" cy="237" r="16" fill={ink}/>
          <text x="336" y="253" textAnchor="middle" fontSize="38" fontWeight="700" fill={gold}>?</text>
        </svg>
      ) : null}
      {kind === "cube-net" ? (
        <svg viewBox="0 0 420 250" role="img" aria-label="A cube net with A in the centre, B above, C below, D left, E right and F attached beyond E" className="block w-full">
          {[
            {x:145,y:78,t:"A"},{x:145,y:10,t:"B"},{x:145,y:146,t:"C"},
            {x:77,y:78,t:"D"},{x:213,y:78,t:"E"},{x:281,y:78,t:"F"}
          ].map((f)=> <g key={f.t}><rect x={f.x} y={f.y} width="66" height="66" fill="#f5f7f6" stroke={ink} strokeWidth="3"/><text x={f.x+33} y={f.y+42} textAnchor="middle" fontSize="24" fontWeight="700" fill={ink}>{f.t}</text></g>)}
        </svg>
      ) : null}
      {kind === "embedded-figure" ? (
        <svg viewBox="0 0 640 190" role="img" aria-label="A target right triangle and four candidate panels; panel C contains the same complete outline" className="block w-full">
          <rect x="10" y="22" width="105" height="145" rx="9" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth="2"/>
          <path d="M35 135 L35 65 L95 135 Z" fill="none" stroke={ink} strokeWidth="5" strokeLinejoin="round"/>
          <text x="62" y="15" textAnchor="middle" fontSize="12" fill={ink}>Target</text>
          {["A","B","C","D"].map((label,i)=><g key={label}>
            <rect x={135+i*124} y="22" width="112" height="145" rx="9" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth="2"/>
            <text x={191+i*124} y="15" textAnchor="middle" fontSize="12" fill={ink}>{label}</text>
          </g>)}
          <path d="M155 135 L155 65 L215 65" fill="none" stroke={ink} strokeWidth="4"/>
          <path d="M279 135 L335 65 L335 135 M279 65 L335 65" fill="none" stroke={ink} strokeWidth="4"/>
          <path d="M403 135 L403 65 L463 135 Z" fill="none" stroke={ink} strokeWidth="5" strokeLinejoin="round"/>
          <path d="M527 135 L587 65 L587 135 M527 135 L587 65" fill="none" stroke={ink} strokeWidth="4"/>
        </svg>
      ) : null}

      {kind === "dice-views" ? (
        <svg viewBox="0 0 620 230" role="img" aria-label="Two labelled die views. View one has top 1, front 2 and right 3. View two has top 1, front 3 and right 4." className="block w-full">
          <text x="155" y="24" textAnchor="middle" fontSize="16" fontWeight="700" fill={ink}>View 1</text>
          <text x="465" y="24" textAnchor="middle" fontSize="16" fontWeight="700" fill={ink}>View 2</text>
          {[
            {x:45,top:"1",front:"2",right:"3"},
            {x:355,top:"1",front:"3",right:"4"}
          ].map((d,i)=><g key={i}>
            <polygon points={d.x+70+",55 "+d.x+130+",85 "+d.x+70+",115 "+d.x+10+",85"} fill="#e8f0ed" stroke={ink} strokeWidth="3"/>
            <polygon points={d.x+10+",85 "+d.x+70+",115 "+d.x+70+",185 "+d.x+10+",155"} fill="#d8e5df" stroke={ink} strokeWidth="3"/>
            <polygon points={d.x+70+",115 "+d.x+130+",85 "+d.x+130+",155 "+d.x+70+",185"} fill="#c7d9d1" stroke={ink} strokeWidth="3"/>
            <text x={d.x+70} y="91" textAnchor="middle" fontSize="23" fontWeight="700" fill={ink}>{d.top}</text>
            <text x={d.x+38} y="143" textAnchor="middle" fontSize="23" fontWeight="700" fill={ink}>{d.front}</text>
            <text x={d.x+100} y="143" textAnchor="middle" fontSize="23" fontWeight="700" fill={ink}>{d.right}</text>
            <text x={d.x+70} y="213" textAnchor="middle" fontSize="13" fill={ink}>Top / Front / Right</text>
          </g>)}
        </svg>
      ) : null}
      {kind === "number-matrix" ? (
        <svg viewBox="0 0 420 300" role="img" aria-label="A three by three dot matrix. Rows show one two three dots, two three four dots, and three four dots followed by a missing cell." className="block w-full">
          {Array.from({length:9},(_,i)=>{const x=20+(i%3)*130,y=15+Math.floor(i/3)*92;return <rect key={i} x={x} y={y} width="112" height="76" rx="8" fill="#f5f7f6" stroke="#a8b8b1" strokeWidth="2"/>;})}
          {Array.from({length:8},(_,i)=>{const row=Math.floor(i/3),col=i%3,count=row+col+1,x=76+col*130,y=53+row*92;return <g key={i}>{Array.from({length:count},(_,j)=><circle key={j} cx={x+((j%3)-1)*13} cy={y+(Math.floor(j/3)-1)*13} r="5.5" fill={ink}/>)}</g>;})}
          <text x="336" y="253" textAnchor="middle" fontSize="38" fontWeight="700" fill={gold}>?</text>
        </svg>
      ) : null}


    </div>
  );
}

function StoryIllustration({ title }: { title: string }) {
  const scene = title.toLowerCase();
  const library = scene.includes("library") || scene.includes("heritage");
  const science = scene.includes("science") || scene.includes("project");
  const sports = scene.includes("sports") || scene.includes("team");
  const caption = library ? "A shared learning space" : science ? "A student project" : sports ? "A team planning a next step" : "A collaborative learning activity";
  return (
    <figure className="mb-4 overflow-hidden rounded-2xl border border-line bg-surface-2">
      <svg viewBox="0 0 720 260" role="img" aria-label={`Original illustration: ${caption}`} className="block w-full">
        <rect width="720" height="260" rx="22" fill="#e9f0ee" />
        <circle cx="620" cy="48" r="22" fill="#f3cf83" />
        <path d="M0 190 Q150 142 290 188 T720 176 V260 H0Z" fill="#cbded7" />
        <rect x="0" y="224" width="720" height="36" fill="#b6cec5" />
        {library ? (
          <g>
            <rect x="48" y="48" width="158" height="142" rx="10" fill="#faf7ee" stroke="#8ca79b" strokeWidth="5"/>
            {[0,1,2].map((row) => <g key={row}><path d={`M62 ${88+row*42} H190`} stroke="#8ca79b" strokeWidth="5"/>{[0,1,2,3,4].map((book) => <rect key={book} x={66+book*24} y={56+row*42} width="17" height="28" rx="3" fill={["#6f9b8d","#d9a85e","#7a91b7","#bd806d","#8aa3a0"][book]} />)}</g>)}
          </g>
        ) : science ? (
          <g>
            <rect x="68" y="64" width="150" height="88" rx="9" fill="#fbfaf5" stroke="#8ca79b" strokeWidth="4"/>
            <path d="M92 124 L124 96 L150 110 L180 78" fill="none" stroke="#6b8fa0" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="124" cy="96" r="6" fill="#dba75e"/><circle cx="180" cy="78" r="6" fill="#dba75e"/>
            <rect x="238" y="130" width="64" height="64" rx="10" fill="#f7f4e9" stroke="#8ca79b" strokeWidth="4"/>
            <path d="M252 141 H288 M261 142 L261 160 L248 181 Q270 195 292 181 L278 160 V142" fill="#b9d7e2" stroke="#6b8fa0" strokeWidth="4" strokeLinejoin="round"/>
          </g>
        ) : sports ? (
          <g>
            <rect x="65" y="58" width="150" height="116" rx="10" fill="#f9f7ef" stroke="#8ca79b" strokeWidth="4"/>
            <path d="M88 146 L116 113 L143 131 L184 85" fill="none" stroke="#6b8fa0" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M95 158 H188" stroke="#9bb2a8" strokeWidth="4"/>
          </g>
        ) : (
          <g>
            <rect x="78" y="75" width="150" height="96" rx="10" fill="#faf7ee" stroke="#8ca79b" strokeWidth="4"/>
            <path d="M99 104 H207 M99 128 H190 M99 151 H174" stroke="#a4b9ae" strokeWidth="6" strokeLinecap="round"/>
          </g>
        )}
        <rect x="260" y="174" width="245" height="15" rx="7" fill="#8ca79b"/>
        <path d="M286 189 L278 226 M480 189 L490 226" stroke="#8ca79b" strokeWidth="9" strokeLinecap="round"/>
        <g>
          <circle cx="330" cy="100" r="21" fill="#bd896d"/><path d="M302 163 Q305 124 330 124 Q357 124 360 163Z" fill="#527f77"/>
          <path d="M315 137 L298 165 M344 137 L365 164" stroke="#bd896d" strokeWidth="10" strokeLinecap="round"/>
          <circle cx="552" cy="103" r="21" fill="#d1a184"/><path d="M525 167 Q528 127 552 127 Q580 127 581 167Z" fill="#6685a0"/>
          <path d="M537 140 L519 167 M568 140 L586 165" stroke="#d1a184" strokeWidth="10" strokeLinecap="round"/>
          <circle cx="440" cy="85" r="18" fill="#bd896d"/><path d="M416 140 Q419 108 440 108 Q465 108 466 140Z" fill="#d5a45c"/>
        </g>
        <rect x="366" y="154" width="70" height="13" rx="4" fill="#d8b879"/>
        <path d="M376 153 V130 Q400 118 424 130 V153" fill="#f7f4e9" stroke="#b4a27e" strokeWidth="3"/>
        <path d="M400 130 V153" stroke="#b4a27e" strokeWidth="2"/>
      </svg>
      <figcaption className="px-3 py-2 text-xs font-semibold text-muted">{caption} · Original academy artwork</figcaption>
    </figure>
  );
}

export function DrillRunner({ kind, initialTopic = "", initialMockLevel = "intermediate", initialQuestionIds = [] }: { kind: Kind; initialTopic?: string; initialMockLevel?: MockLevel; initialQuestionIds?: string[] }) {
  const [topic, setTopic] = useState(initialTopic);
  const [mockLevel, setMockLevel] = useState<MockLevel>(initialMockLevel);
  const steps = useMemo(() => buildSteps(kind, topic || undefined, mockLevel, initialQuestionIds), [kind, topic, mockLevel, initialQuestionIds]);
  const { signedIn } = useMe();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [left, setLeft] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [notes, setNotes] = useState<string[]>([]);
  const [teach, setTeach] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const saved = useRef(false);
  const questionOutcomes = useRef<string[]>([]);
  const step = steps[i];
  const topics = getPracticeTopics(kind);
  const canChooseTopic = initialQuestionIds.length === 0 && topics.length > 0 && i === 0 && scores.length === 0 && picked === null && text.trim() === "" && !done;

  useEffect(() => {
    if (!step || done) return;
    const secs = step.mode === "mcq" ? (step.seconds ?? 0) : step.seconds;
    setLeft(secs);
    if (!secs) return;
    const id = window.setInterval(() => {
      setLeft((n) => {
        if (n <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return n - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [i, done, step]);

  function pushScore(score: number, note?: string) {
    const next = [...scores, score];
    setScores(next);
    if (note) setNotes((n) => [...n, note]);
    setText("");
    setPicked(null);
    setTeach(null);
    if (i + 1 >= steps.length) finish(next);
    else setI(i + 1);
  }

  async function finish(all: number[]) {
    setDone(true);
    if (saved.current) return;
    saved.current = true;
    const avg = all.length ? Math.round(all.reduce((a, b) => a + b, 0) / all.length) : 0;
    if (!signedIn) {
      setSaveMsg("Your score is shown here. Sign in to save it to your learning record.");
      return;
    }
    try {
      await saveAttempt({
        data: { kind, score: avg, total: all.length, detail: (topic ? "topic:" + topic + "\n" : "") + notes.slice(0, 6).join(" ") + (questionOutcomes.current.length ? "\nquestion_results:" + questionOutcomes.current.join(",") : "") },
      });
      setSaveMsg("Your result has been saved to your learning record.");
    } catch {
      setSaveMsg("Your result could not be saved. Please sign in and try again.");
    }
  }

  if (done) {
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    return (
      <Card>
        <p className="text-xs tracking-widest text-gold">RESULT</p>
        <p className="mt-2 font-display text-4xl">{avg}%</p>
        <p className="mt-2 text-sm text-muted">
          {scores.length} questions completed. This is a practice result, not an official ISSB score.
        </p>
        {notes.length ? (
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {notes.slice(0, 5).map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ) : null}
        <p className="mt-4 text-sm">{saveMsg}</p>
        <div className="mt-4 grid gap-2">
          <Link to="/practice" className="min-h-11 rounded-xl bg-gold px-4 py-3 text-center text-sm font-semibold text-gold-ink">
            Practice list
          </Link>
          <Link to="/progress" className="min-h-11 rounded-xl border border-line px-4 py-3 text-center text-sm">
            Record
          </Link>
        </div>
      </Card>
    );
  }

  if (!step) return <Card><p className="font-semibold">These practice questions are no longer available.</p><p className="mt-2 text-sm text-muted">Return to the Practice Centre and choose an available subject or topic.</p><Link to="/practice" className="btn-secondary mt-4 w-full">Open Practice Centre</Link></Card>;

  return (
    <div>
      {kind === "mock" && i === 0 && scores.length === 0 ? (
        <div className="surface-card mb-4 p-3">
          <label htmlFor="mock-level" className="mb-2 block text-xs font-bold uppercase tracking-wide text-muted">Mock difficulty</label>
          <select id="mock-level" value={mockLevel} onChange={(event) => setMockLevel(event.target.value as MockLevel)} className="form-control">
            <option value="foundation">Foundation · 17 tasks · more time</option>
            <option value="intermediate">Intermediate · 22 tasks</option>
            <option value="advanced">Advanced · 29 tasks · tighter time</option>
          </select>
          <p className="mt-2 text-xs text-muted">Academy practice variants, not official ISSB paper formats or scoring standards.</p>
        </div>
      ) : null}
      {canChooseTopic ? (
        <div className="surface-card mb-4 p-3">
          <label htmlFor="practice-topic" className="mb-2 block text-xs font-bold uppercase tracking-wide text-muted">Choose a practice topic</label>
          <select id="practice-topic" value={topic} onChange={(event) => setTopic(event.target.value)} className="form-control">
            <option value="">All topics · mixed practice</option>
            {topics.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <p className="mt-2 text-xs text-muted">Choose a focused topic before answering. Your mixed-practice default remains unchanged.</p>
        </div>
      ) : null}
      <div className="mb-3 flex items-center justify-between text-xs text-muted">
        <span>
          {step.title} · {i + 1}/{steps.length}
        </span>
        {step.mode !== "mcq" || step.seconds != null ? (
          <span className={left <= 5 ? "text-bad" : "text-gold"}>{fmt(left)}</span>
        ) : null}
      </div>
      <div className="mb-4 h-1 overflow-hidden rounded bg-surface-2">
        <div className="h-full bg-gold" style={{ width: `${(i / steps.length) * 100}%` }} />
      </div>

      {step.mode === "mcq" ? (
        <Card>
          {step.q.passage ? <div className="mb-4 rounded-xl border border-line bg-surface-2 p-4 text-sm leading-relaxed"><p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">Reading passage</p>{step.q.passage}</div> : null}
          <p className="font-display text-xl leading-snug">{step.q.q}</p>
          {step.q.visual ? <NonverbalDiagram kind={step.q.visual} /> : null}
          {step.q.topic || step.q.difficulty ? <div className="mt-3 flex flex-wrap gap-2">
            {step.q.topic ? <span className="pill">{step.q.topic}</span> : null}
            {step.q.difficulty ? <span className="pill">{step.q.difficulty}</span> : null}
          </div> : null}
          <div className="mt-4 grid gap-2">
            {step.q.options.map((opt, idx) => {
              const show = picked != null;
              const correct = idx === step.q.answer;
              const mine = idx === picked;
              const cls = !show
                ? "border-line bg-surface-2"
                : correct
                  ? "border-good bg-surface-2 text-good"
                  : mine
                    ? "border-bad bg-surface-2 text-bad"
                    : "border-line opacity-60";
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={picked != null || (step.seconds != null && left === 0)}
                  onClick={() => setPicked(idx)}
                  className={`min-h-11 rounded-xl border px-3 py-3 text-left text-sm ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {step.seconds != null && left === 0 && picked == null ? <div className="mt-4"><p className="text-sm text-bad">Time is up for this question.</p><div className="mt-3"><Btn onClick={() => { questionOutcomes.current.push(`${step.q.id ?? "legacy"}:timeout`); pushScore(0, `Timed out: ${step.q.topic ?? step.title}`); }}>Continue</Btn></div></div> : null}
          {picked != null ? (
            <>
              <p className="mt-4 text-sm text-muted">{step.q.why}</p>
              {step.q.sources?.length ? <div className="mt-3 border-t border-line pt-3">
                <p className="text-xs font-bold uppercase tracking-wide text-muted">Reference sources</p>
                <ul className="mt-2 space-y-1">{step.q.sources.map((source) => <li key={source.url}><a className="text-xs font-semibold text-primary underline" href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul>
              </div> : null}
              <div className="mt-4">
                <Btn onClick={() => { const correct = picked === step.q.answer; questionOutcomes.current.push(`${step.q.id ?? "legacy"}:${correct ? "correct" : "incorrect"}`); pushScore(correct ? 100 : 0); }}>Next</Btn>
              </div>
            </>
          ) : null}
        </Card>
      ) : null}

      {step.mode === "wat" ? (
        <Card>
          <p className="text-xs text-muted">Write one clear sentence that connects to the word.</p>
          <p className="mt-2 font-display text-3xl">{step.word}</p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-4 min-h-24 w-full rounded-xl border border-line bg-bg px-3 py-3 text-sm outline-none focus:border-gold"
            placeholder='For example: "I learn from careful preparation."'
          />
          <div className="mt-3">
            <Btn
              onClick={() => {
                const r = scoreWat(text, step.word);
                setNotes((n) => [...n, ...r.notes.map((x) => `${step.word}: ${x}`)]);
                pushScore(text.trim() ? r.score : 0);
              }}
            >
              {left === 0 ? "Time is up — save response" : "Save sentence"}
            </Btn>
          </div>
          <p className="mt-3 text-xs text-muted">{step.hint}</p>
        </Card>
      ) : null}

      {step.mode === "write" ? (
        <Card>
          <p className="font-display text-xl">{step.title}</p>
          {kind === "tat" ? <StoryIllustration title={step.title} /> : null}
          <p className="mt-3 text-sm leading-relaxed">{step.prompt}</p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-4 min-h-36 w-full rounded-xl border border-line bg-bg px-3 py-3 text-sm outline-none focus:border-gold"
            placeholder="Write your response here..."
          />
          {teach ? <p className="mt-3 text-sm text-muted">{teach}</p> : null}
          <div className="mt-3">
            <Btn
              onClick={() => {
                if (!teach) {
                  setTeach(step.teach);
                  return;
                }
                const words = text.trim().split(/\s+/).filter(Boolean).length;
                if (step.scorer === "story") {
                  const r = scoreStory(text);
                  setNotes((n) => [...n, ...r.notes]);
                  pushScore(words >= step.minWords ? r.score : Math.min(r.score, 40));
                } else if (step.scorer === "srt") {
                  const r = scoreSrt(text);
                  setNotes((n) => [...n, ...r.notes]);
                  pushScore(text.trim() ? r.score : 0);
                } else {
                  const score = words >= step.minWords ? 80 : words >= 8 ? 55 : 30;
                  pushScore(score, words < step.minWords ? "Add a little more detail in your next response." : undefined);
                }
              }}
            >
              {teach ? "Save response score" : "Review guidance, then submit"}
            </Btn>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
