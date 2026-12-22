"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

type Tag = "div" | "p" | "li" | "h2" | "h3" | "span" | "section" | "ul" | "a";

type Props = {
  children?: ReactNode;
  as?: Tag;
  className?: string;
  style?: CSSProperties;
  x?: number;
  y?: number;
  blur?: number;
  delay?: number;
  duration?: number;
  /** animate on mount instead of on scroll into view */
  immediate?: boolean;
};

const ease = [0.44, 0, 0.56, 1] as const;

/** Fades an element in from an offset when it scrolls into view. */
export default function Reveal({
  children,
  as = "div",
  className,
  style,
  x = 0,
  y = 0,
  blur,
  delay = 0,
  duration = 0.8,
  immediate,
}: Props) {
  const M = motion[as] as typeof motion.div;
  const hidden = { opacity: 0, x, y, ...(blur ? { filter: `blur(${blur}px)` } : {}) };
  const shown = { opacity: 1, x: 0, y: 0, ...(blur ? { filter: "blur(0px)" } : {}) };
  return (
    <M
      className={className}
      style={style}
      initial={hidden}
      {...(immediate ? { animate: shown } : { whileInView: shown, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
      transition={{ duration, delay, ease }}
    >
      {children}
    </M>
  );
}
