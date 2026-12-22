"use client";

import { motion } from "motion/react";
import { MarkIcon } from "./icons";

/** Small section label with the spinning notch mark. */
export default function Tag({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <motion.span
      className={`tag${light ? " tag--light" : ""}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.44, 0, 0.56, 1] }}
    >
      <motion.span
        className="tag-icon"
        animate={{ rotate: 360 }}
        transition={{ duration: 4, ease: "linear", repeat: Infinity }}
      >
        <MarkIcon color={light ? "#fff" : "#e51e31"} />
      </motion.span>
      {label}
    </motion.span>
  );
}
