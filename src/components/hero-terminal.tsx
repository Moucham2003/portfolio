"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

type Line = { kind: "cmd" | "out" | "dim" | "ok"; text: string; pause?: number };

// An illustrative hwassist session; the test count is the real one.
const SCRIPT: Line[] = [
  { kind: "cmd", text: 'hwassist "is there a free RAM slot?"' },
  { kind: "dim", text: "calling memory_slots (allow-listed, read-only)", pause: 450 },
  { kind: "out", text: "2 of 4 slots are in use. A2 and B2 are free.", pause: 650 },
  { kind: "dim", text: "evidence: dmidecode, collected this turn", pause: 250 },
  { kind: "cmd", text: "pytest -q", pause: 900 },
  { kind: "dim", text: "..............................", pause: 300 },
  { kind: "ok", text: "77 passed", pause: 350 },
];

const START_DELAY = 900; // let the headline land first
const TYPE_SPEED = 38;

const color: Record<Line["kind"], string> = {
  cmd: "text-[#ececf1]",
  out: "text-[#ececf1]",
  dim: "text-[#8b93a7]",
  ok: "text-[#7d95ff]",
};

export function HeroTerminal() {
  const reduce = useReducedMotion();
  // `line` is the index being revealed; `chars` how much of a command is typed.
  const [line, setLine] = useState(-1);
  const [chars, setChars] = useState(0);
  // With reduced motion the finished session is shown straight away.
  const done = Boolean(reduce) || line >= SCRIPT.length;

  useEffect(() => {
    if (done) return;

    // Start, then walk the script one line at a time.
    if (line === -1) {
      const t = setTimeout(() => setLine(0), START_DELAY);
      return () => clearTimeout(t);
    }

    const current = SCRIPT[line];
    const typed = current.kind === "cmd" || current.text.startsWith(".");
    if (typed && chars < current.text.length) {
      const speed = current.kind === "cmd" ? TYPE_SPEED : 12;
      const t = setTimeout(() => setChars((c) => c + 1), speed);
      return () => clearTimeout(t);
    }

    const next = SCRIPT[line + 1];
    const t = setTimeout(() => {
      setChars(0);
      setLine((l) => l + 1);
    }, next?.pause ?? 0);
    return () => clearTimeout(t);
  }, [line, chars, done]);

  return (
    <figure className="fade-in [animation-delay:500ms]">
      <div className="overflow-hidden rounded-3xl border-[1.5px] border-text bg-[#0d0f14] shadow-[0_3px_0_#111]">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
          <span className="font-mono text-xs text-[#8b93a7]">~/hwassist</span>
          <span className="font-mono text-xs text-[#8b93a7]">zsh</span>
        </div>
        {/* Every line is always rendered so the box never changes height. */}
        <pre
          aria-hidden="true"
          className="overflow-x-hidden px-4 py-4 font-mono text-[13px] leading-6 whitespace-pre-wrap [overflow-wrap:anywhere] sm:px-5 sm:text-sm"
        >
          {SCRIPT.map((l, i) => {
            const visible = i < line || done;
            const active = i === line && !done;
            const typed = l.kind === "cmd" || l.text.startsWith(".");
            const shown = active ? (typed ? chars : l.text.length) : visible ? l.text.length : 0;
            return (
              <div key={i} className={`${color[l.kind]} pl-[2ch] -indent-[2ch]`}>
                {l.kind === "cmd" && (
                  <span className={visible || active ? "text-[#7d95ff]" : "invisible"}>$ </span>
                )}
                {l.kind !== "cmd" && <span className="invisible">$ </span>}
                <span>{l.text.slice(0, shown)}</span>
                {active && typed && chars < l.text.length && <span className="caret" />}
                <span className="invisible">{l.text.slice(shown)}</span>
              </div>
            );
          })}
          <div>
            <span className={done ? "text-[#7d95ff]" : "invisible"}>$ </span>
            {done && <span className="caret" />}
          </div>
        </pre>
      </div>
      <figcaption className="mt-3 text-sm text-text-muted">
        A sketch of hwassist, my local-LLM hardware assistant. The 77 tests are real.
      </figcaption>
      <p className="sr-only">
        Terminal demo: hwassist answers whether a RAM slot is free by calling an allow-listed tool and
        citing its evidence, then the test suite runs with 77 tests passing.
      </p>
    </figure>
  );
}
