import Link from "next/link";
import { contact, contactActions, mailHref } from "@/lib/contact";
import { PixelArrow } from "./icons";
import Reveal from "./Reveal";
import WhatsAppLink from "./WhatsAppLink";

const cols = [
  {
    title: "Quick Links",
    links: [
      { label: "ABOUT US", href: "/about" },
      { label: "SERVICE", href: "/detail-service-1" },
      { label: "CONTACT US", href: "/contact" },
      { label: "HOW WE WORK", href: "/#process" },
    ],
  },
  {
    title: "Talk to us",
    links: contactActions().map((action) => ({
      label: action.label.toUpperCase(),
      href: action.href,
    })),
  },
  { title: "Others", links: [{ label: "404 PAGE", href: "/404" }] },
];

export default function Footer() {
  const actions = contactActions();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-chat">
          <div>
            <p className="footer-chat-kicker">Need a truck or a quote?</p>
            <h2 className="h2">Message NDL directly.</h2>
            <p className="p-lg">WhatsApp, Telegram, Facebook, Instagram, or email. Chat with Manish on the app you already use.</p>
          </div>
          <div className="footer-chat-actions">
            {actions.map((action) =>
              action.name === "whatsapp" ? (
                <WhatsAppLink key={action.name} className={`footer-chat-btn footer-chat-btn--${action.name}`}>
                  {action.label}
                </WhatsAppLink>
              ) : (
                <a
                  key={action.name}
                  className={`footer-chat-btn footer-chat-btn--${action.name}`}
                  href={action.href}
                  {...(action.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {action.label}
                </a>
              ),
            )}
          </div>
        </div>

        <div className="footer-box">
          <div className="footer-top">
            <div className="footer-top-left">
              <Reveal as="h2" className="h2 red" x={-150}>
                CONTACT US
              </Reveal>
              <Reveal as="p" className="p-lg" x={-150} delay={0.1}>
                Local and regional goods transport for shops, traders, and small businesses.
              </Reveal>
              <Reveal as="p" className="p-lg" x={-150} delay={0.15}>
                <a href={mailHref()}>{contact.email}</a>
              </Reveal>
            </div>
            <Reveal x={-150} delay={0.2}>
              <Link href="/contact" className="footer-arrow" aria-label="Contact us" style={{ display: "block" }}>
                <PixelArrow />
              </Link>
            </Reveal>
          </div>
          <div className="footer-cols">
            {cols.map((c) => (
              <div className="footer-col" key={c.title}>
                <Reveal as="p" className="footer-col-title" x={-100}>
                  {c.title}
                </Reveal>
                {c.links.map((l, i) => (
                  <Reveal key={l.label} x={-100} delay={0.08 * (i + 1)}>
                    {l.href.startsWith("https://wa.me") ? (
                      <WhatsAppLink className="footer-link roll">
                        <span>{l.label}</span>
                        <span aria-hidden>{l.label}</span>
                      </WhatsAppLink>
                    ) : (
                      <Link
                        href={l.href}
                        className="footer-link roll"
                        {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      >
                        <span>{l.label}</span>
                        <span aria-hidden>{l.label}</span>
                      </Link>
                    )}
                  </Reveal>
                ))}
              </div>
            ))}
          </div>
        </div>
        <Reveal y={100}>
          <p className="footer-logo footer-wordmark">NDL LOGISTICS</p>
        </Reveal>
        <div className="footer-bottom p-lg">© 2026 NDL Logistics. All Rights Reserved.</div>
      </div>
    </footer>
  );
}
