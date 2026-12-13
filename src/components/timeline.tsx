"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useSpring } from "motion/react";
import { timeline } from "@/content/site";

// A blue thread fills the timeline as you read down it.
export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div className="relative">
      <div aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-line sm:left-[calc(9rem+5px)]" />
      <m.div
        aria-hidden
        className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-electric sm:left-[calc(9rem+5px)]"
        style={{ scaleY: reduce ? 1 : progress }}
      />
      <ol ref={ref} className="relative space-y-10">
        {timeline.map((item) => (
          <li key={item.title} className="grid gap-1 pl-8 sm:grid-cols-[9rem_1fr] sm:gap-0 sm:pl-0">
            <p className="text-sm text-text-muted sm:pt-0.5 sm:pr-6 sm:text-right">
              <time>{item.date}</time>
            </p>
            <div className="relative sm:pl-10">
              <span
                aria-hidden
                className="absolute top-[0.55rem] -left-8 size-[11px] rounded-full border-2 border-sky bg-ink sm:left-0"
              />
              <h3 className="text-xl font-bold tracking-[-0.03em] text-text">{item.title}</h3>
              <p className="text-sm text-text-muted">{item.place}</p>
              <p className="mt-2 max-w-prose text-text-muted">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
