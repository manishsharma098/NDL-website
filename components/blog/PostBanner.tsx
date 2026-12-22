"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ease = [0.44, 0, 0.56, 1] as const;

/**
 * Full-width 800px banner. It rises in on load, and the image zooms from 1.1 to 1 while the page
 * scrolls from the top until the banner is 100px below the viewport top.
 */
export default function PostBanner({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [end, setEnd] = useState(500);
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, end], [1.1, 1], { clamp: true });

  useEffect(() => {
    const measure = () => {
      if (ref.current) setEnd(Math.max(1, ref.current.getBoundingClientRect().top + window.scrollY - 100));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <motion.div
      ref={ref}
      className="post-banner"
      initial={{ opacity: 0, y: 150 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.25, ease }}
    >
      <motion.div className="post-banner-img" style={{ scale }}>
        <img src={src} alt="" />
      </motion.div>
    </motion.div>
  );
}
