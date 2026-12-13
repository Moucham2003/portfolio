"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

// LazyMotion + `m` components keep the animation bundle small on phones.
// reducedMotion="user" makes every motion component honour the OS setting.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
