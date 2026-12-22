"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Button from "./Button";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Tag from "./Tag";

const faqs = [
  {
    q: "01. What does NDL Logistics do?",
    a: "NDL Logistics helps shops, traders, and small businesses move goods through full truck load, part load, local delivery, and pickup and dispatch. We are a newly registered company and keep every booking personal and easy to follow.",
  },
  {
    q: "02. What kind of goods can you move?",
    a: "We handle everyday business goods such as cartons, packed stock, shop supplies, and similar loads. Share the item type, quantity, pickup point, and drop point, and we will tell you clearly if we can take the booking.",
  },
  {
    q: "03. Do you only work in one city?",
    a: "We focus on local and nearby regional routes. If your drop is outside our current coverage, we will say so before you book, so you are not left waiting.",
  },
  {
    q: "04. How do you keep goods safe?",
    a: "We check packing before loading, handle cartons carefully, and confirm pickup and delivery with you. If a load needs extra care, tell us at the time of booking.",
  },
  {
    q: "05. How do I get a quote?",
    a: "Send the pickup location, drop location, goods details, and preferred date through the contact form or by reaching out. We reply with a clear quote before the trip is confirmed.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section faq" id="faq">
      <img className="faq-bg" src="/images/faq-bg.jpg" alt="" />
      <div className="container" style={{ position: "relative" }}>
        <div className="head head--center">
          <Tag label="FAQ" />
          <SplitText className="h1" text={"COMMON\nQUESTIONS"} />
        </div>

        <div className="faq-wrap">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} y={60} delay={i * 0.08}>
                <div className={`faq-item${isOpen ? " open" : ""}`}>
                  <div className="faq-item-inner">
                    <button className="faq-q" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                      {f.q}
                      <span className="faq-icon" />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          className="faq-a"
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ type: "spring", bounce: 0, duration: 0.6 }}
                        >
                          <motion.p
                            className="p"
                            initial={{ opacity: 0.001, y: "-50%", filter: "blur(5px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0.001, y: "-50%", filter: "blur(5px)" }}
                            transition={{ type: "spring", bounce: 0, duration: 0.6, delay: 0.2 }}
                          >
                            {f.a}
                          </motion.p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>
            );
          })}

          <Reveal className="faq-cta" y={100}>
            <div className="faq-cta-text">
              <h3 className="h3">HAVE ANY QUESTIONS?</h3>
              <p className="p">WhatsApp or email us, or send pickup, drop, and goods details. We will reply with a clear next step.</p>
            </div>
            <Button label="REACH OUT" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
