"use client";

import { useEffect, useState } from "react";
import { contact, mailHref, socialActions, whatsappHref } from "@/lib/contact";
import BrandIcon from "./BrandIcon";

export default function ContactDock() {
  const [open, setOpen] = useState(false);
  const [actions, setActions] = useState(socialActions());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setActions(socialActions(new Date()));
  }, []);

  if (!mounted) return null;

  return (
    <div className={`contact-dock${open ? " open" : ""}`}>
      {open && (
        <div className="contact-dock-panel" role="dialog" aria-label={`Contact ${contact.name}`}>
          <p className="contact-dock-kicker">NDL Logistics</p>
          <p className="contact-dock-title">Chat with {contact.name}</p>
          <p className="contact-dock-phone">{contact.displayPhone}</p>
          <div className="contact-dock-list">
            {actions.map((action) => (
              <a
                key={action.name}
                className={`contact-dock-link contact-dock-link--${action.name}`}
                href={action.href}
                {...(action.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                onClick={(event) => {
                  if (action.name === "whatsapp") event.currentTarget.href = whatsappHref(new Date());
                  if (action.name === "mail") event.currentTarget.href = mailHref(new Date());
                }}
              >
                <span className="contact-dock-icon">
                  <BrandIcon name={action.name} />
                </span>
                <span>
                  <strong>{action.label}</strong>
                  <em>{action.hint}</em>
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
      <button
        type="button"
        className="contact-dock-toggle"
        aria-expanded={open}
        aria-label={open ? "Close contact options" : `Contact ${contact.name}`}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "CLOSE" : "LET’S TALK"}
      </button>
    </div>
  );
}
