import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Lock,
  Play,
  RotateCcw,
  Shuffle,
  Unlock,
} from "lucide-react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { NeuroNoise } from "@paper-design/shaders-react";
import { useDarkTheme } from "@/hooks/useDarkTheme";


const EASE = [0.22, 1, 0.36, 1];

const C = {
  void: "#05060a",
  yellow: "#fcee09",
  cyan: "#00f0ff",
  magenta: "#ff2a6d",
};

const LITE =
  typeof navigator !== "undefined" &&
  ((navigator.hardwareConcurrency ?? 8) <= 4 ||
    (navigator.deviceMemory ?? 8) <= 4);

const SHADER_MAX_PIXELS = LITE ? 320_000 : 720_000;

const ROLE_ROTATION = [
  "AI automation and backend developer at Equifax",
  "LLM pipelines with Claude and Groq, FastAPI and Tesseract OCR",
  "RAG systems and vector search over multiple sources",
  "Serverless AWS: Lambda, API Gateway, S3 and CloudFront",
  "Terraform, Docker and CI/CD",
  "Full stack in React, Python, C# and .NET",
  "Cut case processing time by 35% at Shyft Global Services",
];

const FACTS = [
  { label: "Now", value: "AI automation, Equifax" },
  { label: "Based in", value: "San José, Costa Rica" },
  { label: "Languages", value: "English, Spanish" },
];

/* ------------------------------------------------------------------ */
/* Breach puzzles                                                      */
/* Each puzzle is built from a seed: a route through the matrix that   */
/* follows the game rules (first pick in row 1, then alternate column  */
/* and row), and sequences cut from that route, so every puzzle is     */
/* solvable. Rewards only reuse facts that are already on the page.    */
/* ------------------------------------------------------------------ */

const BUFFER_SIZE = 6;
const BREACH_SECONDS = 25;
const CODES = ["1C", "BD", "55", "E9", "7A", "FF"];
const EMAIL = "davidcm2803@gmail.com";

// Which slice of the route each sequence uses (end exclusive).
const SLICES = [
  [[0, 2], [2, 5], [3, 6]],
  [[0, 2], [1, 4], [3, 6]],
  [[0, 3], [3, 6]],
  [[0, 3], [2, 6]],
];

// Each daemon unlocks a real working action once its hex sequence is uploaded.
// action: { label, href?, external?, copy? }
const DEFS = [
  {
    t: 0,
    d: [
      [
        "DATAMINE_V1 · Direct Contact",
        "Unlock direct email access to David Castillo.",
        { label: "Copy email", copy: EMAIL },
      ],
      [
        "DATAMINE_V2 · PharmaSphere",
        "Multi-branch Pharmacy ERP + Dual Qdrant RAG Copilots.",
        {
          label: "Launch demo",
          href: "https://pharmasphere-hazel.vercel.app/",
          external: true,
        },
      ],
      [
        "ICEPICK_V3 · Full Resume",
        "3+ years of AI automation & full-stack engineering.",
        { label: "Open CV", href: "/David_Castillo_Resume.pdf", external: true },
      ],
    ],
    reward: "Full recruiter quick-access unlocked.",
    shortcut: { label: "Go to about", href: "#about" },
  },
  {
    t: 1,
    d: [
      [
        "DATAMINE_V1 · 506Tracker Cloud",
        "AWS Lambda, API Gateway, CloudFront & Terraform IaC.",
        {
          label: "Launch demo",
          href: "https://d1ybo6ldrc0wgn.cloudfront.net/",
          external: true,
        },
      ],
      [
        "DATAMINE_V2 · WAF Code Tester",
        "AI-assisted SAST scanner (Bandit/Semgrep) + RAG chat.",
        {
          label: "Launch demo",
          href: "https://waf-code-tester.vercel.app/",
          external: true,
        },
      ],
      [
        "ICEPICK_V3 · Cloud & Sec Stack",
        "Inspect AWS, Terraform, Docker & AppSec capabilities.",
        { label: "View skills", href: "#skills" },
      ],
    ],
    reward: "Cloud & AppSec live endpoints decrypted.",
    shortcut: { label: "Go to projects", href: "#projects" },
  },
  {
    t: 2,
    d: [
      [
        "DATAMINE_V1 · One Thunder",
        "2D pixel-art Sekiro-parry combat in Godot 4.7 / C#.",
        {
          label: "Play in browser",
          href: "https://davidcm2803.github.io/Godot-CS-game/",
          external: true,
        },
      ],
      [
        "ICEPICK_V2 · Source Code",
        "Explore all 28 public repositories on GitHub.",
        {
          label: "Open GitHub",
          href: "https://github.com/Davidcm2803?tab=repositories",
          external: true,
        },
      ],
    ],
    reward: "WebAssembly game build & GitHub unlocked.",
    shortcut: { label: "Go to projects", href: "#projects" },
  },
  {
    t: 3,
    d: [
      [
        "DATAMINE_V1 · Chatbox AI RAG",
        "Zero-hallucination Weaviate vector search over classics.",
        {
          label: "Launch demo",
          href: "https://bot-literario.vercel.app/",
          external: true,
        },
      ],
      [
        "ICEPICK_V2 · QHIT Quiz",
        "RAG quiz generator with live WebSockets gameplay.",
        {
          label: "Launch demo",
          href: "https://quiz-proyect-seven.vercel.app/",
          external: true,
        },
      ],
    ],
    reward: "RAG & Vector Search demos decrypted.",
    shortcut: { label: "Go to projects", href: "#projects" },
  },
  {
    t: 0,
    d: [
      [
        "DATAMINE_V1 · Equifax & Bio",
        "AI automation pipelines, OCR and LLM normalization.",
        { label: "Read bio", href: "#about" },
      ],
      [
        "DATAMINE_V2 · Direct Message",
        "Jump straight to the contact channel.",
        { label: "Open contact", href: "#contact" },
      ],
      [
        "ICEPICK_V3 · LinkedIn Profile",
        "Connect directly with David Castillo Mora.",
        {
          label: "Open LinkedIn",
          href: "https://www.linkedin.com/in/davidcastillom2803/",
          external: true,
        },
      ],
    ],
    reward: "Direct hiring channels unlocked.",
    shortcut: { label: "Go to contact", href: "#contact" },
  },
];

function lcg(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function buildPuzzle(def, i) {
  const rnd = lcg(1013 + i * 7919);
  for (let w = 0; w < 6; w += 1) rnd(); // warm up the generator
  const pick = (n) => Math.floor(rnd() * n);

  const route = [{ r: 0, c: pick(5) }];
  while (route.length < BUFFER_SIZE) {
    const last = route[route.length - 1];
    const sameColumn = route.length % 2 === 1;
    const free = [];
    for (let k = 0; k < 5; k += 1) {
      const cell = sameColumn ? { r: k, c: last.c } : { r: last.r, c: k };
      if (!route.some((p) => p.r === cell.r && p.c === cell.c)) free.push(cell);
    }
    route.push(free[pick(free.length)]);
  }

  // Neighbouring route codes always differ, so sequences never look like "E9 E9 E9".
  const routeCodes = [];
  route.forEach((_, k) => {
    let code;
    do code = CODES[pick(CODES.length)];
    while (code === routeCodes[k - 1]);
    routeCodes.push(code);
  });
  const grid = Array.from({ length: 5 }, () =>
    Array.from({ length: 5 }, () => CODES[pick(CODES.length)])
  );
  route.forEach((p, k) => {
    grid[p.r][p.c] = routeCodes[k];
  });

  const slices = SLICES[def.t];
  const daemons = def.d.map(([title, text, action], k) => ({
    title,
    text,
    action,
    seq: routeCodes.slice(slices[k][0], slices[k][1]),
  }));

  return {
    id: i,
    route,
    grid,
    daemons,
    reward: def.reward,
    shortcut: def.shortcut,
  };
}

const PUZZLES = DEFS.map(buildPuzzle);

// Random order without repeats; the first entry never equals `avoid`.
function shuffled(n, avoid = -1) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  if (a[0] === avoid && n > 1) [a[0], a[1]] = [a[1], a[0]];
  return a;
}

// Authentic Cyberpunk 2077 daemon matcher:
// checks full contiguous upload, active prefix progress, or impossible/failed state.
function analyzeDaemon(codes, seq, remainingSlots, ended) {
  const padded = ` ${codes.join(" ")} `;
  if (padded.includes(` ${seq.join(" ")} `)) {
    return { status: "uploaded", matched: seq.length };
  }

  let matched = 0;
  const maxPrefix = Math.min(codes.length, seq.length - 1);
  for (let len = maxPrefix; len >= 1; len -= 1) {
    let ok = true;
    for (let k = 0; k < len; k += 1) {
      if (codes[codes.length - len + k] !== seq[k]) {
        ok = false;
        break;
      }
    }
    if (ok) {
      matched = len;
      break;
    }
  }

  const needed = seq.length - matched;
  if (ended || needed > remainingSlots) {
    return { status: "failed", matched: 0 };
  }
  return { status: matched > 0 ? "progress" : "pending", matched };
}

/* ------------------------------------------------------------------ */
/* Breach panel                                                        */
/* ------------------------------------------------------------------ */

function BreachGame({ reduce, inView, isDark }) {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [ready, setReady] = useState(false);
  const [buffer, setBuffer] = useState([]);
  const [mode, setMode] = useState("idle"); // idle, demo, play, done
  const [hoveredCell, setHoveredCell] = useState(null);
  const [timeLeftMs, setTimeLeftMs] = useState(BREACH_SECONDS * 1000);
  const [copiedKey, setCopiedKey] = useState(null);
  const [breachCount, setBreachCount] = useState(() => {
    if (typeof window === "undefined") return 0;
    try {
      return Number(localStorage.getItem("cp_breach_count") || "0") || 0;
    } catch {
      return 0;
    }
  });
  const deck = useRef([]);
  const rewardedRef = useRef(false);

  const puzzle = PUZZLES[puzzleIdx];
  const { grid, route, daemons } = puzzle;
  const total = daemons.length;

  // Pick a random puzzle on the client only, so SSR / hydration stay stable.
  useEffect(() => {
    deck.current = shuffled(PUZZLES.length);
    const first = deck.current.shift();
    setPuzzleIdx(first);
    if (reduce) {
      setBuffer(PUZZLES[first].route);
      setMode("done");
    } else {
      setReady(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (mode === "idle" && ready && inView && !reduce) setMode("demo");
  }, [mode, ready, inView, reduce]);

  // Auto-solve once, then rest.
  useEffect(() => {
    if (mode !== "demo") return;
    const finished = buffer.length >= BUFFER_SIZE;
    const delay = finished ? 900 : buffer.length === 0 ? 800 : 620;
    const id = setTimeout(() => {
      if (finished) setMode("done");
      else setBuffer((b) => [...b, route[b.length]]);
    }, delay);
    return () => clearTimeout(id);
  }, [mode, buffer, route]);

  const codes = buffer.map((p) => grid[p.r][p.c]);
  const step = buffer.length;
  const remainingSlots = Math.max(0, BUFFER_SIZE - step);
  const timeExpired = mode === "play" && timeLeftMs <= 0;
  const isFinished =
    mode === "done" ||
    timeExpired ||
    (mode === "play" && step >= BUFFER_SIZE);

  const daemonStates = daemons.map((d) =>
    analyzeDaemon(codes, d.seq, remainingSlots, isFinished)
  );
  const doneCount = daemonStates.filter((s) => s.status === "uploaded").length;
  const allDone = doneCount === total;
  const anyDone = doneCount > 0;

  // Real Cyberpunk 2077 Breach Timer: starts ticking ONLY after the player's first pick.
  const timerRunning =
    mode === "play" && step > 0 && !allDone && step < BUFFER_SIZE && timeLeftMs > 0;

  useEffect(() => {
    if (!timerRunning) return;
    const startedAt = performance.now();
    const startRemaining = timeLeftMs;
    const id = setInterval(() => {
      const next = Math.max(0, startRemaining - (performance.now() - startedAt));
      setTimeLeftMs(next);
      if (next <= 0) {
        clearInterval(id);
        setMode("done");
      }
    }, 50);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerRunning]);

  // Stop play automatically when all daemons are uploaded or buffer fills.
  useEffect(() => {
    if (mode !== "play") return;
    if (allDone || step >= BUFFER_SIZE) {
      setMode("done");
      if (allDone && !rewardedRef.current) {
        rewardedRef.current = true;
        setBreachCount((prev) => {
          const next = prev + 1;
          try {
            localStorage.setItem("cp_breach_count", String(next));
          } catch {
            // ignore storage errors
          }
          return next;
        });
      }
    }
  }, [mode, allDone, step]);

  const band =
    isFinished || step >= BUFFER_SIZE
      ? null
      : step % 2 === 0
      ? { type: "row", i: step === 0 ? 0 : buffer[step - 1].r }
      : { type: "col", i: buffer[step - 1].c };

  const inBand = (r, c) =>
    Boolean(band && (band.type === "row" ? r === band.i : c === band.i));
  const pickedIndex = (r, c) => buffer.findIndex((p) => p.r === r && p.c === c);

  // Instant play: clicking any Row 1 cell during demo/done starts a live Breach immediately.
  const pick = (r, c) => {
    if (mode !== "play") {
      if (r !== 0) return;
      rewardedRef.current = false;
      setTimeLeftMs(BREACH_SECONDS * 1000);
      setBuffer([{ r, c }]);
      setMode("play");
      return;
    }
    if (!inBand(r, c) || pickedIndex(r, c) >= 0 || allDone || timeLeftMs <= 0) {
      return;
    }
    setBuffer((b) => [...b, { r, c }]);
  };

  const tryIt = () => {
    rewardedRef.current = false;
    setHoveredCell(null);
    setTimeLeftMs(BREACH_SECONDS * 1000);
    setBuffer([]);
    setMode("play");
  };

  const watch = () => {
    rewardedRef.current = false;
    setHoveredCell(null);
    setTimeLeftMs(BREACH_SECONDS * 1000);
    setBuffer([]);
    setMode("demo");
  };

  const nextPuzzle = () => {
    if (deck.current.length === 0)
      deck.current = shuffled(PUZZLES.length, puzzleIdx);
    rewardedRef.current = false;
    setHoveredCell(null);
    setTimeLeftMs(BREACH_SECONDS * 1000);
    setPuzzleIdx(deck.current.shift());
    setBuffer([]);
    setMode("play");
  };

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // clipboard blocked fallback
    }
  };

  const auto = mode === "idle" || mode === "demo";
  const hoveredCode = hoveredCell ? grid[hoveredCell.r][hoveredCell.c] : null;
  const nextBandPreview =
    hoveredCell && mode === "play" && band
      ? band.type === "row"
        ? { type: "col", i: hoveredCell.c }
        : { type: "row", i: hoveredCell.r }
      : null;

  let status;
  if (auto) status = "Auto-demo active — click row 1 anytime to breach.";
  else if (allDone) status = `Breach complete. All ${total} daemons uploaded.`;
  else if (timeLeftMs <= 0)
    status = `Time expired. ${doneCount} of ${total} uploaded.`;
  else if (step >= BUFFER_SIZE)
    status = `Buffer full. ${doneCount} of ${total} uploaded.`;
  else if (step === 0)
    status = "Plan your route — timer starts on your first pick in row 1.";
  else if (band?.type === "col")
    status = "Pick next hex in the highlighted column.";
  else status = "Pick next hex in the highlighted row.";

  const formattedTime = (timeLeftMs / 1000).toFixed(2);
  const lowTime = mode === "play" && step > 0 && timeLeftMs < 6000;
  const dividerColor = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.1)";
  const accentCyan = isDark ? C.cyan : "#0284c7";
  const accentMagenta = isDark ? C.magenta : "#e11d48";

  return (
    <>
      {/* Header */}
      <div
        className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-5 sm:py-3.5"
        style={{ borderColor: dividerColor }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="h-2 w-2"
            style={{ background: isDark ? C.yellow : "#09090b" }}
          />
          <h2
            className={`cp-display text-base font-semibold ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            Breach protocol
          </h2>
        </div>
        <div className="flex items-center gap-3">
          {mode === "play" && (
            <span
              className="cp-mono text-xs tabular-nums"
              style={{ color: lowTime ? accentMagenta : accentCyan }}
              title="Breach time remaining"
            >
              {formattedTime}s
            </span>
          )}
          <span
            className={`cp-mono text-xs ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {doneCount}/{total} uploaded
          </span>
        </div>
      </div>

      <div className="relative z-20 grid gap-6 p-4 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-6">
        {/* Buffer + matrix */}
        <div className="mx-auto max-w-full sm:mx-0">
          <div className="mb-2 flex items-center justify-between">
            <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Buffer
            </p>
            <span
              className={`cp-mono text-[11px] ${
                isDark ? "text-slate-500" : "text-slate-500"
              }`}
            >
              {step}/{BUFFER_SIZE}
            </span>
          </div>
          <div className="mb-5 flex gap-1 sm:gap-1.5" aria-label="Buffer">
            {Array.from({ length: BUFFER_SIZE }).map((_, i) => {
              const code = codes[i];
              const isNextSlot = mode === "play" && i === step && !isFinished;
              const previewCode = isNextSlot && hoveredCode ? hoveredCode : null;
              return (
                <div
                  key={i}
                  className="cp-mono flex h-8 w-8 items-center justify-center border text-xs font-medium transition-colors duration-200 sm:h-10 sm:w-10 sm:text-sm"
                  style={
                    isDark
                      ? {
                          borderColor: code
                            ? C.yellow
                            : previewCode
                            ? C.cyan
                            : "rgba(255,255,255,0.12)",
                          color: code
                            ? C.yellow
                            : previewCode
                            ? "rgba(0,240,255,0.65)"
                            : "rgba(255,255,255,0.2)",
                        }
                      : {
                          borderColor: code
                            ? "#09090b"
                            : previewCode
                            ? "#0284c7"
                            : "rgba(15,23,42,0.16)",
                          background: code ? "#09090b" : "transparent",
                          color: code
                            ? C.yellow
                            : previewCode
                            ? "#0284c7"
                            : "rgba(15,23,42,0.28)",
                        }
                  }
                >
                  {code ?? previewCode ?? "\u2013"}
                </div>
              );
            })}
          </div>

          <p className={`mb-2 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            Code matrix
          </p>
          <div
            className="grid grid-cols-5 gap-1 sm:gap-1.5"
            role="group"
            aria-label="Code matrix"
            onMouseLeave={() => setHoveredCell(null)}
          >
            {grid.map((row, r) =>
              row.map((code, c) => {
                const picked = pickedIndex(r, c) >= 0;
                const live = inBand(r, c) && !picked;
                const canDirectStart = mode !== "play" && r === 0;
                const clickable =
                  (mode === "play" && live && !allDone && timeLeftMs > 0) ||
                  canDirectStart;
                const inNextPreview =
                  nextBandPreview &&
                  !picked &&
                  (nextBandPreview.type === "col"
                    ? c === nextBandPreview.i
                    : r === nextBandPreview.i) &&
                  !(hoveredCell && hoveredCell.r === r && hoveredCell.c === c);
                const sameAsHovered =
                  Boolean(hoveredCode && code === hoveredCode && !picked);

                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    disabled={!clickable}
                    onClick={() => pick(r, c)}
                    onMouseEnter={() =>
                      clickable ? setHoveredCell({ r, c }) : setHoveredCell(null)
                    }
                    aria-label={`Row ${r + 1}, column ${c + 1}, code ${code}${
                      picked ? ", selected" : ""
                    }`}
                    className="cp-cell cp-mono flex h-9 w-9 items-center justify-center border text-xs sm:h-11 sm:w-11 sm:text-sm"
                    data-live={live ? "1" : undefined}
                    data-picked={picked ? "1" : undefined}
                    data-clickable={clickable ? "1" : undefined}
                    data-next={inNextPreview ? "1" : undefined}
                    data-same={sameAsHovered ? "1" : undefined}
                  >
                    {code}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Required sequences (Daemons with real unlocks) */}
        <div className="min-w-0 text-left">
          <p className={`mb-3 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            Daemons to upload
          </p>
          <ul className="divide-y" style={{ borderColor: dividerColor }}>
            {daemons.map((d, i) => {
              const st = daemonStates[i];
              const ok = st.status === "uploaded";
              const failed = st.status === "failed";
              const copyId = `${puzzle.id}-${i}`;

              return (
                <li
                  key={copyId}
                  className="py-3 first:pt-0 last:pb-0"
                  style={{ borderColor: dividerColor }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className="cp-display text-base font-semibold transition-colors duration-300"
                      style={{
                        color: ok
                          ? isDark
                            ? "#fff"
                            : "#09090b"
                          : failed
                          ? accentMagenta
                          : isDark
                          ? "rgba(255,255,255,0.75)"
                          : "rgba(15,23,42,0.78)",
                      }}
                    >
                      {d.title}
                    </h3>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="cp-mono flex gap-1 text-xs">
                        {d.seq.map((s, k) => {
                          const tokenMatched = ok || k < st.matched;
                          const tokenHighlight =
                            !ok &&
                            !failed &&
                            k === st.matched &&
                            hoveredCode === s;
                          return (
                            <span
                              key={k}
                              className="px-1 transition-colors duration-200"
                              style={
                                isDark
                                  ? {
                                      color: ok
                                        ? C.yellow
                                        : failed
                                        ? "rgba(255,42,109,0.55)"
                                        : tokenMatched
                                        ? C.cyan
                                        : tokenHighlight
                                        ? "#fff"
                                        : "rgba(255,255,255,0.38)",
                                      background: tokenHighlight
                                        ? "rgba(0,240,255,0.16)"
                                        : "transparent",
                                    }
                                  : {
                                      color: ok
                                        ? C.yellow
                                        : failed
                                        ? "rgba(225,29,72,0.65)"
                                        : tokenMatched
                                        ? "#0284c7"
                                        : tokenHighlight
                                        ? "#09090b"
                                        : "rgba(15,23,42,0.42)",
                                      background: ok
                                        ? "#09090b"
                                        : tokenHighlight
                                        ? "rgba(2,132,199,0.14)"
                                        : "transparent",
                                    }
                              }
                            >
                              {s}
                            </span>
                          );
                        })}
                      </div>
                      <span className="flex h-4 w-4 items-center justify-center">
                        {ok && (
                          <Check
                            className="h-4 w-4"
                            style={{ color: isDark ? C.yellow : "#09090b" }}
                            aria-label="Uploaded"
                          />
                        )}
                      </span>
                    </div>
                  </div>

                  <p
                    className={`mt-1 text-xs leading-snug ${
                      isDark ? "text-slate-300/70" : "text-slate-600"
                    }`}
                  >
                    {d.text}
                  </p>

                  {/* Real unlocked action per daemon */}
                  <div className="mt-1.5 flex items-center justify-between">
                    {ok ? (
                      d.action.copy ? (
                        <button
                          type="button"
                          onClick={() => handleCopy(d.action.copy, copyId)}
                          className="cp-link cp-mono inline-flex items-center gap-1 text-xs font-medium cursor-pointer"
                        >
                          {copiedKey === copyId ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5"
                                style={{ color: isDark ? C.yellow : "#09090b" }}
                              />
                              Copied {d.action.copy}
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              {d.action.label}
                            </>
                          )}
                        </button>
                      ) : (
                        <a
                          href={d.action.href}
                          target={d.action.external ? "_blank" : undefined}
                          rel={d.action.external ? "noopener noreferrer" : undefined}
                          className="cp-link cp-mono inline-flex items-center gap-1 text-xs font-medium"
                        >
                          <Unlock
                            className="h-3 w-3"
                            style={{ color: isDark ? C.yellow : "#09090b" }}
                          />
                          {d.action.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )
                    ) : failed ? (
                      <span
                        className="cp-mono text-[11px] uppercase tracking-wider"
                        style={{ color: accentMagenta }}
                      >
                        Sequence failed
                      </span>
                    ) : (
                      <span
                        className={`cp-mono inline-flex items-center gap-1 text-[11px] ${
                          isDark ? "text-slate-500" : "text-slate-500"
                        }`}
                      >
                        <Lock className="h-3 w-3" />
                        Upload sequence to unlock {d.action.label.toLowerCase()}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Reward Bar — Functional Unlocks */}
      <div
        className="relative z-20 flex min-h-[3.5rem] flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t px-5 py-3 text-left transition-colors duration-300"
        style={
          isDark
            ? {
                borderColor: allDone
                  ? "rgba(252,238,9,0.4)"
                  : anyDone
                  ? "rgba(0,240,255,0.28)"
                  : "rgba(255,255,255,0.08)",
                background: allDone
                  ? "rgba(252,238,9,0.07)"
                  : anyDone
                  ? "rgba(0,240,255,0.04)"
                  : "transparent",
              }
            : {
                borderColor: allDone
                  ? "rgba(9,9,11,0.28)"
                  : anyDone
                  ? "rgba(2,132,199,0.28)"
                  : "rgba(15,23,42,0.1)",
                background: allDone
                  ? "rgba(252,238,9,0.24)"
                  : anyDone
                  ? "rgba(2,132,199,0.06)"
                  : "transparent",
              }
        }
      >
        {allDone ? (
          <>
            <p
              className={`flex items-center gap-2 text-sm ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              <Unlock
                className="h-4 w-4 shrink-0"
                style={{ color: isDark ? C.yellow : "#09090b" }}
              />
              <span>
                <span
                  className="font-semibold"
                  style={{ color: isDark ? C.yellow : "#09090b" }}
                >
                  Breach complete{breachCount > 0 ? ` (#${breachCount})` : ""}.
                </span>{" "}
                {puzzle.reward}
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopy(EMAIL, "reward-email")}
                className="cp-link cp-mono inline-flex items-center gap-1 text-xs font-medium cursor-pointer"
              >
                {copiedKey === "reward-email" ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5"
                      style={{ color: isDark ? C.yellow : "#09090b" }}
                    />
                    Email copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy email
                  </>
                )}
              </button>
              <a
                href={puzzle.shortcut.href}
                className="cp-link inline-flex items-center gap-1 text-sm font-medium"
              >
                {puzzle.shortcut.label}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </>
        ) : anyDone ? (
          <>
            <p
              className={`flex items-center gap-2 text-sm ${
                isDark ? "text-slate-200" : "text-slate-800"
              }`}
            >
              <Unlock
                className="h-4 w-4 shrink-0"
                style={{ color: accentCyan }}
              />
              <span>
                {doneCount} of {total} daemon{doneCount > 1 ? "s" : ""} unlocked
                above — upload remaining to complete breach.
              </span>
            </p>
            <a
              href={puzzle.shortcut.href}
              className="cp-link inline-flex items-center gap-1 text-sm font-medium"
            >
              {puzzle.shortcut.label}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </>
        ) : (
          <p
            className={`flex items-center gap-2 text-sm ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            <Lock className="h-4 w-4 shrink-0" />
            Upload any daemon sequence to unlock live demos, CV &amp; direct
            contact.
          </p>
        )}
      </div>

      {/* Footer */}
      <div
        className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3 text-left"
        style={{ borderColor: dividerColor }}
      >
        <p
          className={`text-sm ${isDark ? "text-slate-300" : "text-slate-700"}`}
          aria-live="polite"
        >
          {status}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {mode === "play" && buffer.length > 0 && (
            <button
              type="button"
              onClick={tryIt}
              className="cp-link inline-flex items-center gap-1.5 text-sm cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          )}
          {mode === "play" ? (
            <button
              type="button"
              onClick={watch}
              className="cp-link inline-flex items-center gap-1.5 text-sm cursor-pointer"
            >
              <Play className="h-4 w-4" />
              Watch solution
            </button>
          ) : (
            <button
              type="button"
              onClick={tryIt}
              className="cp-link inline-flex items-center gap-1.5 text-sm cursor-pointer"
            >
              <Play className="h-4 w-4" />
              Try it yourself
            </button>
          )}
          <button
            type="button"
            onClick={nextPuzzle}
            className="cp-link inline-flex items-center gap-1.5 text-sm cursor-pointer"
          >
            <Shuffle className="h-4 w-4" />
            New puzzle
          </button>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const HeroSection = () => {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const isDark = useDarkTheme();
  const inView = useInView(sectionRef, { margin: "120px 0px" });

  const [roleIdx, setRoleIdx] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1024px)").matches
      : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Rotating capability line
  useEffect(() => {
    if (reduce || !inView) return;
    const id = setInterval(
      () => setRoleIdx((p) => (p + 1) % ROLE_ROTATION.length),
      3600
    );
    return () => clearInterval(id);
  }, [reduce, inView]);

  // Scroll exit
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  // Panel tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 80, damping: 18, mass: 0.5 });
  const rotY = useTransform(sx, (v) => v * 6);
  const rotX = useTransform(sy, (v) => v * -5);

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse" || !sectionRef.current) return;
    const r = sectionRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const fade = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`cp-root relative isolate flex min-h-[100svh] items-center overflow-hidden px-4 pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pb-28 transition-colors duration-300 ${
        isDark ? "text-white" : "cp-light text-slate-950"
      }`}
    >
      {/* ---------------- Background stack (fixed bottom feather so mobile Breach never fades) ---------------- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 overflow-hidden"
        style={{
          background: isDark ? C.void : "#f8fafc",
          maskImage:
            "linear-gradient(to bottom, black 0%, black calc(100% - 140px), rgba(0,0,0,0.55) calc(100% - 60px), transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black calc(100% - 140px), rgba(0,0,0,0.55) calc(100% - 60px), transparent 100%)",
        }}
      >
        <NeuroNoise
          key={isDark ? "hero-cp-dark" : "hero-cp-light"}
          width="100%"
          height="100%"
          colorBack={isDark ? C.void : "#ffffff"}
          colorMid={isDark ? "#7b1646" : "#18181b"}
          colorFront={isDark ? "#00c2d1" : "#0284c7"}
          brightness={isDark ? 0.11 : 0.12}
          contrast={isDark ? 0.4 : 0.34}
          scale={1.1}
          minPixelRatio={1}
          maxPixelCount={SHADER_MAX_PIXELS}
          speed={reduce || !inView ? 0 : LITE ? 0.26 : 0.4}
          className="h-full w-full"
        />

        <div
          className={`absolute inset-0 transition-colors duration-300 ${
            isDark ? "bg-[#05060a]/40" : "bg-white/78"
          }`}
        />

        <div
          className="absolute inset-x-[-20%] bottom-0 h-[45%] opacity-30"
          style={{
            backgroundImage: isDark
              ? "linear-gradient(rgba(0,240,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.5) 1px, transparent 1px)"
              : "linear-gradient(rgba(15,23,42,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.28) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            transform: "perspective(420px) rotateX(62deg)",
            transformOrigin: "bottom",
            maskImage: "linear-gradient(to top, black, transparent 85%)",
            WebkitMaskImage: "linear-gradient(to top, black, transparent 85%)",
          }}
        />

        <div className="cp-scan absolute inset-0" />
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.65) 100%)"
              : "radial-gradient(ellipse at center, transparent 50%, rgba(248,250,252,0.8) 100%)",
          }}
        />
      </div>

      {/* ---------------- Content ---------------- */}
      <motion.div
        style={
          reduce || !isDesktop
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="container relative z-10 mx-auto max-w-6xl"
      >
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT */}
          <div className="min-w-0 text-center lg:col-span-6 lg:text-left">
            <motion.p
              {...fade(0.08)}
              className={`cp-display text-xl sm:text-2xl font-medium ${
                isDark ? "text-slate-200" : "text-slate-600"
              }`}
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              {...fade(0.12)}
              data-text={"David\nCastillo"}
              className="cp-glitch cp-display mt-1 text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
            >
              <span className="block">David</span>
              <span className="block">Castillo</span>
            </motion.h1>

            <motion.p
              {...fade(0.28)}
              className={`cp-display mt-4 text-2xl font-semibold leading-tight sm:text-4xl ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              Full-stack developer and AI engineer
            </motion.p>

            <div className="mt-4 min-h-[3.5rem]">
              <motion.p
                key={roleIdx}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="cp-mono text-base leading-relaxed sm:text-lg"
                style={{ color: isDark ? C.cyan : "#0369a1" }}
              >
                <span style={{ color: isDark ? C.magenta : "#e11d48" }}>&gt;</span>{" "}
                {ROLE_ROTATION[roleIdx]}
                <span
                  className="cp-caret ml-1 inline-block h-5 w-2.5 translate-y-1"
                  style={{ background: isDark ? C.cyan : "#0369a1" }}
                />
              </motion.p>
            </div>

            <motion.div
              {...fade(0.4)}
              className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <a
                href="/David_Castillo_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="cp-btn cp-display group inline-flex items-center justify-center gap-2 px-8 py-4 text-xl font-bold uppercase tracking-wide text-black"
                style={{
                  background: C.yellow,
                  boxShadow: isDark ? undefined : "inset 0 0 0 1px rgba(9,9,11,0.22)",
                }}
              >
                <Download className="h-5 w-5" />
                Download CV
              </a>
              <a
                href="#projects"
                className="cp-btn cp-btn-ghost cp-display group inline-flex items-center justify-center gap-2 px-8 py-4 text-xl font-bold uppercase tracking-wide"
                style={{ color: isDark ? C.cyan : "#09090b" }}
              >
                View my work
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            <motion.div
              {...fade(0.5)}
              className="mt-6 flex justify-center gap-3 lg:justify-start"
            >
              {[
                { href: "https://www.linkedin.com/in/davidcastillom2803/", label: "LinkedIn profile", Icon: Linkedin },
                { href: "https://github.com/Davidcm2803", label: "GitHub profile", Icon: Github },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`cp-icon border p-3 transition-colors ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </motion.div>

            <motion.dl
              {...fade(0.58)}
              className="mx-auto mt-10 grid max-w-xl grid-cols-1 gap-5 border-t pt-6 text-left sm:grid-cols-3 lg:mx-0"
              style={{
                borderColor: isDark
                  ? "rgba(255,255,255,0.12)"
                  : "rgba(15,23,42,0.14)",
              }}
            >
              {FACTS.map((f) => (
                <div key={f.label}>
                  <dt
                    className={`text-sm ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {f.label}
                  </dt>
                  <dd
                    className={`mt-1 text-base font-medium ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {f.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* RIGHT: Breach panel */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
            style={
              reduce || !isDesktop
                ? undefined
                : { rotateX: rotX, rotateY: rotY, transformPerspective: 1200 }
            }
            className="relative mx-auto w-full max-w-xl min-w-0 lg:col-span-6"
          >
            <div className="cp-clip cp-border p-px">
              <div
                className="cp-clip-in relative overflow-hidden backdrop-blur-md transition-colors duration-300"
                style={{
                  background: isDark
                    ? "rgba(7,10,18,0.9)"
                    : "rgba(255,255,255,0.92)",
                }}
              >
                <BreachGame reduce={reduce} inView={inView} isDark={isDark} />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        {...fade(0.8)}
        className={`cp-mono absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs tracking-[0.3em] transition-colors md:flex ${
          isDark
            ? "text-slate-300 hover:text-[#fcee09]"
            : "text-slate-600 hover:text-slate-950"
        }`}
      >
        SCROLL
        <motion.span
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown
            className="h-4 w-4"
            style={{ color: isDark ? C.yellow : "#09090b" }}
          />
        </motion.span>
      </motion.a>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');

        .cp-root { --cp-y:${C.yellow}; --cp-c:${C.cyan}; --cp-m:${C.magenta}; }
        .cp-display { font-family: 'Chakra Petch', system-ui, sans-serif; }
        .cp-mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace; }

        /* Panel frame: one clipped corner, static hairline border */
        .cp-clip {
          clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%);
        }
        .cp-clip-in {
          clip-path: polygon(0 0, calc(100% - 19px) 0, 100% 19px, 100% 100%, 0 100%);
        }
        .cp-border { background: rgba(0,240,255,0.32); }

        /* Matrix cells */
        .cp-cell {
          background: transparent;
          border-color: rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.45);
          transition: background .15s, border-color .15s, color .15s;
        }
        .cp-cell[data-live="1"] {
          border-color: rgba(252,238,9,0.55);
          background: rgba(252,238,9,0.06);
          color: #fff;
        }
        .cp-cell[data-next="1"] {
          border-color: rgba(0,240,255,0.34);
          background: rgba(0,240,255,0.05);
          color: rgba(255,255,255,0.8);
        }
        .cp-cell[data-same="1"] {
          border-color: rgba(0,240,255,0.62);
          color: var(--cp-c);
        }
        .cp-cell[data-picked="1"] {
          background: var(--cp-y);
          border-color: var(--cp-y);
          color: #000;
          font-weight: 700;
        }
        .cp-cell[data-clickable="1"] { cursor: pointer; }
        .cp-cell[data-clickable="1"]:hover {
          border-color: var(--cp-c);
          background: rgba(0,240,255,0.14);
        }
        .cp-cell:focus-visible, .cp-link:focus-visible {
          outline: 2px solid var(--cp-c);
          outline-offset: 3px;
        }
        .cp-link { color: var(--cp-c); transition: color .15s; }
        .cp-link:hover { color: var(--cp-y); }

        /* Buttons */
        .cp-btn {
          clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
          transition: transform .15s, box-shadow .2s, background .2s, color .2s;
        }
        .cp-btn:hover { transform: translate(-2px, -2px); filter: drop-shadow(4px 4px 0 var(--cp-m)); }
        .cp-btn:focus-visible { outline: 2px solid var(--cp-c); outline-offset: 3px; }
        .cp-btn-ghost { background: rgba(0,240,255,0.08); box-shadow: inset 0 0 0 1px rgba(0,240,255,0.6); }
        .cp-btn-ghost:hover { background: rgba(0,240,255,0.18); }
        .cp-icon { border-color: rgba(0,240,255,0.3); background: rgba(0,0,0,0.35); }
        .cp-icon:hover { border-color: var(--cp-y); color: var(--cp-y); box-shadow: 0 0 18px rgba(252,238,9,0.35); }
        .cp-icon:focus-visible { outline: 2px solid var(--cp-c); outline-offset: 2px; }

        /* Name: yellow with RGB-split glitch bursts */
        .cp-glitch {
          position: relative;
          color: var(--cp-y);
          text-shadow: 0 0 22px rgba(252,238,9,0.35);
        }
        .cp-glitch::before,
        .cp-glitch::after {
          content: attr(data-text);
          white-space: pre-line;
          position: absolute;
          inset: 0;
          opacity: 0;
          pointer-events: none;
        }
        .cp-glitch::before { color: var(--cp-c); animation: cp-g1 3s infinite steps(1); }
        .cp-glitch::after  { color: var(--cp-m); animation: cp-g2 3s infinite steps(1); }
        @keyframes cp-g1 {
          0%, 78%, 100% { opacity: 0; transform: none; clip-path: inset(0); }
          80% { opacity: .9; transform: translate(-5px, 0); clip-path: inset(8% 0 62% 0); }
          84% { opacity: .9; transform: translate(4px, 0);  clip-path: inset(52% 0 14% 0); }
          88% { opacity: .9; transform: translate(-3px, 0); clip-path: inset(28% 0 44% 0); }
          92% { opacity: .9; transform: translate(5px, 0);  clip-path: inset(70% 0 4% 0); }
          96% { opacity: 0; }
        }
        @keyframes cp-g2 {
          0%, 78%, 100% { opacity: 0; transform: none; clip-path: inset(0); }
          82% { opacity: .9; transform: translate(5px, 0);  clip-path: inset(40% 0 30% 0); }
          86% { opacity: .9; transform: translate(-4px, 0); clip-path: inset(10% 0 66% 0); }
          90% { opacity: .9; transform: translate(3px, 0);  clip-path: inset(66% 0 6% 0); }
          94% { opacity: .9; transform: translate(-5px, 0); clip-path: inset(20% 0 52% 0); }
          97% { opacity: 0; }
        }

        .cp-scan {
          pointer-events: none;
          background: repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 3px);
        }

        /* Light mode overrides for HeroSection (Dark mode stays 100% untouched) */
        .cp-light { --cp-c: #0284c7; --cp-m: #e11d48; }
        .cp-light .cp-border { background: rgba(15,23,42,0.24); }
        .cp-light .cp-cell {
          border-color: rgba(15,23,42,0.14);
          color: rgba(15,23,42,0.48);
        }
        .cp-light .cp-cell[data-live="1"] {
          border-color: rgba(9,9,11,0.65);
          background: rgba(9,9,11,0.05);
          color: #09090b;
          font-weight: 600;
        }
        .cp-light .cp-cell[data-next="1"] {
          border-color: rgba(2,132,199,0.45);
          background: rgba(2,132,199,0.08);
          color: #0f172a;
        }
        .cp-light .cp-cell[data-same="1"] {
          border-color: rgba(2,132,199,0.75);
          color: #0369a1;
        }
        .cp-light .cp-cell[data-picked="1"] {
          background: #09090b;
          border-color: #09090b;
          color: var(--cp-y);
          font-weight: 700;
        }
        .cp-light .cp-cell[data-clickable="1"]:hover {
          border-color: #0284c7;
          background: rgba(2,132,199,0.14);
        }
        .cp-light .cp-link { color: #0369a1; }
        .cp-light .cp-link:hover { color: #09090b; }
        .cp-light .cp-btn-ghost {
          background: rgba(15,23,42,0.05);
          box-shadow: inset 0 0 0 1px rgba(15,23,42,0.45);
        }
        .cp-light .cp-btn-ghost:hover { background: rgba(15,23,42,0.12); }
        .cp-light .cp-icon {
          border-color: rgba(15,23,42,0.22);
          background: rgba(255,255,255,0.8);
        }
        .cp-light .cp-icon:hover {
          border-color: #09090b;
          background: #09090b;
          color: var(--cp-y);
          box-shadow: 0 0 14px rgba(15,23,42,0.2);
        }
        .cp-light .cp-glitch {
          color: #09090b;
          text-shadow: 0 2px 18px rgba(15,23,42,0.1);
        }
        .cp-light .cp-scan {
          background: repeating-linear-gradient(0deg, rgba(15,23,42,0.03) 0 1px, transparent 1px 3px);
        }

        .cp-caret { animation: cp-caret 0.95s steps(1) infinite; }
        @keyframes cp-caret { 50% { opacity: 0; } }

        @media (prefers-reduced-motion: reduce) {
          .cp-glitch::before, .cp-glitch::after, .cp-caret { animation: none !important; }
        }
      `}</style>
    </section>
  );
};