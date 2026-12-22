"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.44, 0, 0.56, 1] as const;

/** Info card that rises in on page load (disabled on phones via CSS, as on the original). */
export default function AppearCard({ delay, children }: { delay: number; children: ReactNode }) {
  return (
    <motion.div
      className="sd-card"
      initial={{ opacity: 0.001, y: 150 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
