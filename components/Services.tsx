"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import Button from "./Button";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Tag from "./Tag";

const ease = [0.44, 0, 0.56, 1] as const;

const services = [
  {
    title: "FULL TRUCK LOAD",
    href: "/detail-service-1",
    chips: [
      "(01) Dedicated vehicle for your goods",
      "(02) Direct trip from pickup to drop",
      "(03) Useful for larger shop or godown loads",
      "(04) Clear quote before dispatch",
    ],
  },
  {
    title: "PART LOAD",
    href: "/detail-service-2",
    chips: [
      "(01) Shared truck space for smaller loads",
      "(02) Practical for cartons and mixed goods",
      "(03) Lower cost when a full truck is not needed",
      "(04) Pickup and drop planned in advance",
    ],
  },
  {
    title: "LOCAL DELIVERY",
    href: "/detail-service-3",
    chips: [
      "(01) City and nearby route deliveries",
      "(02) Same-day or next-day planning",
      "(03) Shop, office, and home drops",
      "(04) Simple booking over call or form",
    ],
  },
  {
    title: "PICKUP & DISPATCH",
    href: "/detail-service-4",
    chips: [
      "(01) Pickup from your location",
      "(02) Basic packing check before loading",
      "(03) Dispatch to the next city or hub",
      "(04) Delivery confirmation after drop",
    ],
  },
];

export default function Services() {
  const [active, setActive] = useState<number | null>(0);

  // on phones every card starts closed, as on the original
  useEffect(() => {
    if (window.matchMedia("(max-width: 809px)").matches) setActive(null);
  }, []);

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="head">
          <Tag label="SERVICES" />
          <SplitText className="h1" text={"GOODS\nMOVEMENT"} />
        </div>

        <div className="services-list">
          {services.map((s, i) => {
            const open = i === active;
            return (
              <Reveal key={s.title} y={100} delay={i * 0.1}>
                <div
                  className={`service${open ? " open" : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <div className="service-inner">
                    <h3 className="h3 service-num">{String(i + 1).padStart(2, "0")}</h3>
                    <div>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.img
                            className="service-img"
                            src="/images/service-cargo.jpg"
                            alt=""
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 282 }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.5, ease }}
                          />
                        )}
                      </AnimatePresence>
                    </div>
                    <div>
                      <SplitText as="h3" className="service-title" mode="chars-y" stagger={0.03} text={s.title} />
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.5, ease }}
                            style={{ overflow: "hidden" }}
                          >
                            <div className="service-body">
                              <div className="chips">
                                {s.chips.map((c) => (
                                  <span className="chip" key={c}>
                                    {c}
                                  </span>
                                ))}
                              </div>
                              <Button label="LEARN MORE" href={s.href} />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
