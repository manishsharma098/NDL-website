"use client";

import { motion } from "motion/react";

const labels = ["LOCAL SHOPS", "TRADERS", "SMALL BUSINESS", "PART LOAD", "FULL TRUCK"];

/** Endless strip of the businesses and services NDL Logistics currently supports. */
export default function LogoStrip() {
  return (
    <section className="ab-logos">
      <motion.div
        className="ab-logos-track"
        animate={{ x: [0, -1600] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {[...labels, ...labels, ...labels, ...labels].map((l, i) => (
          <div className="ab-logo-card" key={i}>
            <div>
              <p className="logo-label">{l}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
