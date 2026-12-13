"use client";

import { m } from "motion/react";

// One gentle entrance for items in a list, staggered by position.
export function RevealItem({
  children,
  index = 0,
  className,
}: {
  children: React.ReactNode;
  index?: number;
  className?: string;
}) {
  return (
    <m.li
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.25, 1, 0.5, 1] }}
    >
      {children}
    </m.li>
  );
}
