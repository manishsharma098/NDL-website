"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import Button from "./Button";
import { BrandMark } from "./icons";

const links = [
  { label: "SERVICES", href: "/#services" },
  { label: "ABOUT US", href: "/about" },
  { label: "PRICING", href: "/pricing" },
  { label: "BLOG", href: "/blog" },
];

const ease = [0.44, 0, 0.56, 1] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  // hide while scrolling down, show again on any scroll up
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 78 && !open);
  });

  return (
    <>
      <motion.div
        className="nav-wrap"
        style={{ position: "fixed", inset: "0 0 auto 0", zIndex: 50 }}
        initial={{ opacity: 0.001, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1, ease }}
      >
        <motion.header
          className="nav"
          animate={{ y: hidden ? -100 : 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <div className="container nav-inner">
            <Link href="/" className="brand">
              <BrandMark />
              NDL LOGISTICS
            </Link>
            <nav className="nav-links">
              {links.map((l) => (
                <Link key={l.label} href={l.href} className="nav-link roll">
                  <span>{l.label}</span>
                  <span aria-hidden>{l.label}</span>
                </Link>
              ))}
              <Button label="LET’S TALK" href="/contact" />
            </nav>
            <button
              className={`nav-burger${open ? " open" : ""}`}
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <i />
              <i />
              <i />
            </button>
          </div>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                className="nav-menu"
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                transition={{ duration: 0.5, ease }}
              >
                <motion.div
                  className="nav-menu-inner"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: 0.15, ease }}
                >
                  {links.map((l) => (
                    <Link key={l.label} href={l.href} className="nav-link" onClick={() => setOpen(false)}>
                      {l.label}
                    </Link>
                  ))}
                  <Button label="LET’S TALK" href="/contact" block />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      </motion.div>
    </>
  );
}
