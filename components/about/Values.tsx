"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Reveal from "../Reveal";
import SplitText from "../SplitText";
import Tag from "../Tag";

const values = [
  {
    title: "CARE",
    text: "Every load is packed, lifted, and dropped with attention, whether it is a few cartons or a full vehicle.",
    icon: "M 44.293 30 L 59 44.707 L 59 59 L 44.826 59 L 37.356 51.415 L 37.348 51.406 L 30 44.288 L 30 30 Z M 14.293 30 L 29 44.707 L 29 59 L 14.826 59 L 7.356 51.415 L 7.348 51.406 L 0 44.288 L 0 30 Z M 44.293 0 L 59 14.707 L 59 29 L 44.826 29 L 37.356 21.415 L 37.348 21.406 L 30 14.288 L 30 0 Z M 14.293 0 L 29 14.707 L 29 29 L 14.826 29 L 7.356 21.415 L 7.348 21.406 L 0 14.288 L 0 0 Z",
  },
  {
    title: "CLARITY",
    text: "We share the quote, pickup time, and trip plan before the booking is confirmed.",
    icon: "M 44.293 30 L 59 44.707 L 59 59 L 44.826 59 L 37.356 51.415 L 37.348 51.406 L 30 44.288 L 30 30 Z M 44.293 0 L 59 14.707 L 59 29 L 44.826 29 L 37.356 21.415 L 37.348 21.406 L 29.848 14.141 L 29.5 13.804 L 29.152 14.141 L 21.652 21.406 L 21.644 21.415 L 14.026 29.149 L 13.188 30 L 14.293 30 L 29 44.707 L 29 59 L 14.826 59 L 7.356 51.415 L 7.348 51.406 L 0 44.288 L 0 14.707 L 14.707 0 Z",
  },
  {
    title: "HONESTY",
    text: "If a route or load is outside what we can handle right now, we say so before you book.",
    icon: "M 59 30 L 59 44.288 L 51.652 51.406 L 51.644 51.415 L 44.174 59 L 30 59 L 30 44.707 L 44.707 30 Z M 14.293 0 L 29 14.707 L 29 15.811 L 29.851 14.974 L 37.585 7.356 L 37.594 7.348 L 44.712 0 L 59 0 L 59 14.293 L 44.293 29 L 29 29 L 29 44.288 L 21.652 51.406 L 21.644 51.415 L 14.174 59 L 0 59 L 0 44.707 L 14.707 30 L 15.811 30 L 14.974 29.149 L 7.356 21.415 L 7.348 21.406 L 0 14.288 L 0 0 Z",
  },
  {
    title: "FOLLOW-UP",
    text: "We stay reachable from pickup to drop and confirm delivery once the goods arrive.",
    icon: "M 25.25 0 L 25.25 6.5 L 11.096 6.5 L 29.5 24.904 L 47.904 6.5 L 33.75 6.5 L 33.75 0 L 59 0 L 59 25.25 L 52.5 25.25 L 52.5 11.096 L 34.096 29.5 L 52.5 47.904 L 52.5 33.75 L 59 33.75 L 59 59 L 33.75 59 L 33.75 52.5 L 47.904 52.5 L 29.5 34.096 L 11.096 52.5 L 25.25 52.5 L 25.25 59 L 0 59 L 0 33.75 L 6.5 33.75 L 6.5 47.904 L 24.904 29.5 L 6.5 11.096 L 6.5 25.25 L 0 25.25 L 0 0 Z",
  },
];

type Value = (typeof values)[number];

function Card({ v }: { v: Value }) {
  return (
    <div className="ab-value">
      <div className="ab-value-inner">
        <svg className="ab-value-icon" viewBox="0 0 60 60" fill="none" aria-hidden>
          <path d={v.icon} transform="translate(0.5 0.5)" stroke="#e51e31" />
        </svg>
        <div className="ab-value-text">
          <h3 className="h3">{v.title}</h3>
          <p className="p">{v.text}</p>
        </div>
      </div>
    </div>
  );
}

export default function Values() {
  // desktop: odd cards travel -300 → 150, even 300 → 0 while the row scrolls fully into view
  const row = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: row, offset: ["start end", "end end"] });
  const odd = useTransform(scrollYProgress, [0, 1], [-300, 150]);
  const even = useTransform(scrollYProgress, [0, 1], [300, 0]);

  return (
    <section className="ab-values">
      <svg className="ab-values-mark" viewBox="0 0 692 701" fill="none" aria-hidden>
        <path
          opacity="0.3"
          d="M259.5 0C259.5 145.182 143.318 262.875 0 262.875V438.125H259.5V701H432.5C432.5 555.818 548.682 438.125 692 438.125V262.875H432.5V0H259.5Z"
          fill="black"
        />
      </svg>
      <div className="head ab-wrap">
        <Tag label="OUR VALUES" />
        <SplitText className="h1" text={"HOW WE\nWORK"} />
      </div>

      <div ref={row} className="ab-values-row ab-only-desktop">
        {values.map((v, i) => (
          <motion.div key={v.title} className="ab-value-cell" style={{ y: i % 2 ? even : odd }}>
            <Card v={v} />
          </motion.div>
        ))}
      </div>

      <div className="ab-values-row ab-only-mobile">
        {values.map((v) => (
          <Reveal key={v.title} className="ab-value-cell ab-value-reveal" y={150}>
            <Card v={v} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
