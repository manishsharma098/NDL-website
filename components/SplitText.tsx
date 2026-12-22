"use client";

import { motion } from "motion/react";
import type { ElementType } from "react";

/**
 * Text that fades in piece by piece when scrolled into view, matching the Framer text effects:
 * - "chars-x": letters slide in from 30px left (big headings)
 * - "chars-y": letters rise 10px (service titles)
 * - "words-y": words rise 30px (quotes)
 * - "words-x": words slide in from 30px left (about heading)
 */
type Mode = "chars-x" | "chars-y" | "words-y" | "words-x";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  mode?: Mode;
  stagger?: number;
  duration?: number;
  delay?: number;
  /** animate on mount instead of on scroll into view */
  immediate?: boolean;
};

const ease = [0.44, 0, 0.56, 1] as const;

export default function SplitText({
  text,
  as: Tag = "h2",
  className,
  mode = "chars-x",
  stagger,
  duration = 0.6,
  delay = 0,
  immediate,
}: Props) {
  const byChar = mode.startsWith("chars");
  const from = mode.endsWith("x") ? { x: -30, y: 0 } : { x: 0, y: mode === "chars-y" ? 10 : 30 };
  const step = stagger ?? (byChar ? 0.05 : 0.03);
  // "\n" in the text forces a line break, as the original headings break after each phrase
  const lines = text.split("\n");
  let i = 0;

  const piece = (content: string, key: number) => {
    const idx = i++;
    return (
      <motion.span
        key={key}
        className="split-char"
        variants={{
          hidden: { opacity: 0.001, ...from },
          show: { opacity: 1, x: 0, y: 0, transition: { duration, ease, delay: delay + idx * step } },
        }}
      >
        {content}
      </motion.span>
    );
  };

  const trigger = immediate
    ? { initial: "hidden", animate: "show" }
    : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag className={className} aria-label={text.replace(/\n/g, " ")}>
      <motion.span className="split" aria-hidden {...trigger}>
        {lines.map((line, l) => {
          const words = line.split(" ");
          return (
            <span key={l} className={lines.length > 1 ? "split-line" : undefined}>
              {words.map((word, w) => (
                <span key={w}>
                  {byChar ? (
                    <span className="split-word">{[...word].map((ch, c) => piece(ch, c))}</span>
                  ) : (
                    piece(word, w)
                  )}
                  {w < words.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}
