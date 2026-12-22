"use client";

import { motion } from "motion/react";
import { useState, type FormEvent } from "react";

const ease = [0.44, 0, 0.56, 1] as const;

/** "Start your project" request form (client-side only, nothing is sent). */
export default function ServiceForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <motion.form
      className="sd-form"
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 150 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease }}
    >
      <h3 className="sd-h3">BOOK A PICKUP</h3>
      <label className="sd-field">
        <span className="sd-text">Full Name*</span>
        <input className="sd-input" type="text" name="name" placeholder="Your name" required />
      </label>
      <label className="sd-field">
        <span className="sd-text">Business Email*</span>
        <input className="sd-input" type="email" name="email" placeholder="Your email address" required />
      </label>
      <label className="sd-field">
        <span className="sd-text">Shipment Detail*</span>
        <textarea className="sd-input sd-textarea" name="detail" placeholder="Pickup, drop, goods, and preferred date" required />
      </label>
      <button type="submit" className="sd-submit">
        <span className="sd-submit-inner sd-text">{sent ? "THANK YOU" : "SUBMIT"}</span>
      </button>
    </motion.form>
  );
}
