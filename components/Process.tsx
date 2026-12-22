"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import SplitText from "./SplitText";
import Tag from "./Tag";

const steps = [
  { title: "SHARE YOUR LOAD", text: "Tell us what you need to move, from where, and by when.", img: "/images/process-1.svg" },
  { title: "PLAN THE TRIP", text: "We confirm the vehicle, pickup time, and a clear quote.", img: "/images/process-2.png" },
  { title: "DELIVER & CONFIRM", text: "Goods are dropped, and we confirm delivery with you.", img: "/images/process-3.png" },
];

// tilt a card settles into once the next one stacks over it
const tilt = [-8, 8, 0];
const STICKY_TOP = 224;

function Card({ step, index }: { step: (typeof steps)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);
  // progress of this card from entering the viewport to reaching its sticky position
  const { scrollYProgress: enter } = useScroll({
    target: ref,
    offset: ["start end", `start ${STICKY_TOP}px`],
  });
  const last = index === steps.length - 1;
  // the last card swings in tilted; the others enter flat and tilt once covered
  const enterRotate = useTransform(enter, [0, 1], [last ? -15 : 0, 0]);
  const { scrollYProgress: covered } = useScroll({
    target: ref,
    offset: [`start ${STICKY_TOP}px`, `start ${STICKY_TOP - 462}px`],
  });
  const coverRotate = useTransform(covered, [0, 1], [0, tilt[index]]);
  const rotate = useTransform(() => enterRotate.get() + (last ? 0 : coverRotate.get()));

  return (
    <div className="process-slot" ref={(el) => { ref.current = el; nextRef.current = el; }} style={{ zIndex: index + 1 }}>
      <motion.div className="process-card" style={{ rotate }}>
        <div className="process-card-inner">
          <img src={step.img} alt="" />
          <div className="process-text">
            <p className="p-lg red">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="h3">{step.title}</h3>
            <p className="p-lg">{step.text}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="process-lines" />
      <div className="container" style={{ position: "relative" }}>
        <div className="head head--center">
          <Tag label="PROCESS" light />
          <SplitText className="h1" text={"HOW WE\nWORK"} />
        </div>
        <div className="process-cards">
          {steps.map((s, i) => (
            <Card key={s.title} step={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
