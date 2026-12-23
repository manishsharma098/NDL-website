"use client";

import { motion } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import { sendInquiry } from "@/lib/send-inquiry";

const inquiries = [
  "Full Truck Load",
  "Part Load",
  "Local Delivery",
  "Pickup & Dispatch",
  "General Inquiry",
];

type Status = "idle" | "loading" | "success" | "error";

const ease = [0.44, 0, 0.56, 1] as const;

/** Contact form: sends the inquiry to the NDL Logistics inbox. */
export default function ContactForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [valid, setValid] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const check = () => setValid(ref.current?.checkValidity() ?? false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!valid || status === "loading") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("loading");
    try {
      await sendInquiry({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        company: String(data.get("company") ?? ""),
        phone: String(data.get("phone") ?? ""),
        details: String(data.get("details") ?? ""),
        inquiry: data.getAll("inquiry").map(String).join(", "),
        source: "Contact page",
      });
      setStatus("success");
      form.reset();
      setValid(false);
    } catch {
      setStatus("error");
    }
  };

  const variant =
    status === "loading" ? "loading" : status === "success" ? "success" : status === "error" ? "error" : valid ? "default" : "disabled";

  return (
    <form ref={ref} className="ct-form" onSubmit={submit} onInput={check} noValidate>
      <div className="ct-left">
        <h3 className="ct-h3" aria-label="INQUIRY TYPE*">
          <SplitText as="span" text="INQUIRY TYPE" immediate />
          <Reveal as="span" className="red ct-star" x={-30} duration={0.6} delay={0.55} immediate>
            *
          </Reveal>
        </h3>
        {inquiries.map((label, i) => (
          <motion.label
            key={label}
            className="ct-check"
            initial={{ opacity: 0.001, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.1 }}
          >
            <input type="checkbox" name="inquiry" value={label} />
            <span className="p-lg">{label}</span>
          </motion.label>
        ))}
      </div>

      <motion.div
        className="ct-fields"
        initial={{ opacity: 0.001, x: -150 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.2 }}
      >
        <div className="ct-row">
          <Field label="Full Name*" name="name" placeholder="Your name" />
          <Field label="Business Email*" name="email" type="email" placeholder="Your email address" />
        </div>
        <div className="ct-row">
          <Field label="Company Name*" name="company" placeholder="Company name" />
          <Field label="Phone*" name="phone" type="tel" placeholder="Your phone number" />
        </div>
        <div className="ct-row">
          <label className="ct-field">
            <span className="p-lg">Shipment Detail*</span>
            <textarea className="ct-input ct-textarea" name="details" required placeholder="Pickup, drop, goods, and preferred date" />
          </label>
        </div>
        <button
          type="submit"
          className={`ct-submit ct-submit--${variant}`}
          disabled={variant === "disabled" || variant === "loading" || variant === "success"}
          aria-live="polite"
        >
          {variant === "loading" ? (
            <span className="ct-spinner" aria-label="Sending">
              <i />
            </span>
          ) : (
            <span className="ct-submit-inner">
              <span className="p-lg">{variant === "success" ? "Thank you" : variant === "error" ? "TRY AGAIN" : "SUBMIT"}</span>
            </span>
          )}
        </button>
      </motion.div>
    </form>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder: string }) {
  return (
    <label className="ct-field">
      <span className="p-lg">{label}</span>
      <input className="ct-input" type={type} name={name} required placeholder={placeholder} />
    </label>
  );
}
