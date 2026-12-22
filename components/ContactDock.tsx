"use client";

import { useState } from "react";
import { contact, contactActions } from "@/lib/contact";
import { MaskIcon } from "./icons";

export default function ContactDock() {
  const [open, setOpen] = useState(false);
  const actions = contactActions();

  return (
    <div className={`contact-dock${open ? " open" : ""}`}>
      {open && (
        <div className="contact-dock-panel" role="dialog" aria-label="Contact NDL Logistics">
          <p className="contact-dock-kicker">Talk to NDL</p>
          <p className="contact-dock-title">WhatsApp or email, your choice.</p>
          <div className="contact-dock-list">
            {actions.map((action) => (
              <a
                key={action.name}
                className={`contact-dock-link contact-dock-link--${action.name}`}
                href={action.href}
                {...(action.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <span className="contact-dock-icon">
                  <MaskIcon name={action.name} />
                </span>
                <span>
                  <strong>{action.label}</strong>
                  <em>{action.hint}</em>
                </span>
              </a>
            ))}
          </div>
          {!contact.phone && <p className="contact-dock-note">Email opens your mail app. WhatsApp will appear here once the number is added.</p>}
        </div>
      )}
      <button
        type="button"
        className="contact-dock-toggle"
        aria-expanded={open}
        aria-label={open ? "Close contact options" : "Open contact options"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "CLOSE" : "CHAT"}
      </button>
    </div>
  );
}
