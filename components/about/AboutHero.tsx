"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Reveal from "../Reveal";
import SplitText from "../SplitText";
import Tag from "../Tag";

const stats = [
  { label: "Company Age", value: "5 MO" },
  { label: "Registered", value: "2026" },
];

export default function AboutHero() {
  return (
    <>
      <header className="ab-hero">
        <img className="ab-hero-bg" src="/images/about/hero-bg.png" alt="" />
        <div className="ab-hero-row">
          <Reveal className="ab-founder" y={-150} immediate>
            <div className="ab-founder-img">
              <img src="/images/about/julio.jpg" alt="Founder of NDL Logistics" />
            </div>
            <div className="ab-person">
              <p className="ab-founder-name">FOUNDER</p>
              <p className="ab-role">NDL Logistics</p>
            </div>
          </Reveal>

          <div className="ab-center">
            <div className="head">
              <Tag label="ABOUT US" />
              <SplitText className="h2" text="NEW AND FOCUSED" immediate />
            </div>
            <div className="ab-center-body">
              <Reveal as="p" className="ab-intro" y={150} immediate>
                NDL Logistics was registered recently to help local businesses move goods without confusion. We keep
                booking simple, quotes clear, and updates regular, so shops, traders, and small teams know what is
                happening with every load.
              </Reveal>
              <div className="ab-stats">
                {stats.map((s, i) => (
                  <Reveal key={s.label} className="ab-stat" y={150} delay={0.1 * (i + 1)} immediate>
                    <div className="ab-stat-inner">
                      <p className="p-lg">{s.label}</p>
                      <h2 className="h2 red">{s.value}</h2>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <Reveal className="ab-truck" y={150} delay={0.2} immediate>
            <img src="/images/about/truck.png" alt="Truck inside a warehouse" />
          </Reveal>
        </div>
      </header>
      <WarehouseImage />
    </>
  );
}

/** Full-width image that zooms out from 1.12 as it scrolls into view. */
function WarehouseImage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  return (
    <Reveal className="ab-wide" y={150} immediate>
      <div ref={ref} className="ab-wide-clip">
        <motion.img style={{ scale }} src="/images/about/warehouse.webp" alt="Logistics worker at a warehouse desk" />
      </div>
    </Reveal>
  );
}
