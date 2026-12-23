import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import WhatsAppLink from "@/components/WhatsAppLink";
import { contactActions } from "@/lib/contact";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact - NDL Logistics",
  description: "Share pickup, drop, and goods details to get a clear quote from NDL Logistics.",
};

export default function ContactPage() {
  return (
    <header className="contact">
      <div className="container">
        <div className="contact-direct">
          <p className="p-lg">Reach Manish on WhatsApp, Telegram, Facebook, Instagram, or email.</p>
          <div className="contact-direct-actions">
            {contactActions().map((action) =>
              action.name === "whatsapp" ? (
                <WhatsAppLink key={action.name}>{action.label}</WhatsAppLink>
              ) : (
                <a
                  key={action.name}
                  href={action.href}
                  {...(action.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {action.label}
                </a>
              ),
            )}
          </div>
        </div>
        <ContactForm />
      </div>
    </header>
  );
}
