"use client";

import { motion } from "motion/react";
import Button from "./Button";
import Social, { socials } from "./Social";

const ease = [0.44, 0, 0.56, 1] as const;
const labels = ["LOCAL SHOPS", "TRADERS", "SMALL BUSINESS", "PART LOAD", "FULL TRUCK"];

export default function Hero() {
  return (
    <>
      <header className="hero" id="top">
        <img className="hero-bg" src="/images/bg-lines.jpg" alt="" />
        <div className="container hero-inner">
          <motion.p
            className="hero-title"
            initial={{ opacity: 0.001, y: -250 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0.4, duration: 1.6 }}
          >
            NDL LOGISTICS
          </motion.p>

          <motion.div
            className="hero-img"
            initial={{ y: -700 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", damping: 20, mass: 2.8, stiffness: 150, delay: 0.4 }}
          >
            <img src="/images/hero-container.png" alt="Shipping container lifted by a crane" />
          </motion.div>

          <div className="hero-bottom">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0.001, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
            >
              <h1 className="h3">RELIABLE GOODS MOVEMENT FOR LOCAL AND REGIONAL BUSINESSES</h1>
              <Button label="GET A QUOTE" />
            </motion.div>
            <div className="socials">
              {socials.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0.001, y: 80 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 * (i + 1), ease }}
                >
                  <Social {...s} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="logos">
        <motion.div
          className="logos-track"
          animate={{ x: [-155, -155 - 1600] }}
          transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        >
          {[...labels, ...labels, ...labels, ...labels].map((l, i) => (
            <div className="logo-card" key={i}>
              <div>
                <p className="logo-label">{l}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </>
  );
}
