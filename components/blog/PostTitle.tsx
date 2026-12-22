"use client";

import { motion } from "motion/react";

const ease = [0.44, 0, 0.56, 1] as const;

/**
 * Post heading with letters sliding in from the left. Like the original, every word is kept whole
 * except the last one, which may break between letters (e.g. "TRANSPORT / ATION").
 */
export default function PostTitle({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  let i = 0;
  return (
    <h1 className="h2 post-title" aria-label={text}>
      <motion.span aria-hidden initial="hidden" animate="show">
        {words.map((word, w) => (
          <span key={w}>
            <span className={w < words.length - 1 ? "split-word" : undefined}>
              {[...word].map((ch, c) => {
                const idx = i++;
                return (
                  <motion.span
                    key={c}
                    className="split-char"
                    variants={{
                      hidden: { opacity: 0.001, x: -30 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.4, ease, delay: delay + idx * 0.02 } },
                    }}
                  >
                    {ch}
                  </motion.span>
                );
              })}
            </span>
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </motion.span>
    </h1>
  );
}
