"use client";

import { useEffect, useRef } from "react";
import { mailHref, socialActions, whatsappHref } from "@/lib/contact";
import BrandIcon from "./BrandIcon";

export const socials = socialActions().map((action) => ({
  name: action.name,
  href: action.href,
}));

export default function Social({ name, href }: { name: string; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const external = href.startsWith("http");

  useEffect(() => {
    if (!ref.current) return;
    if (name === "whatsapp") ref.current.href = whatsappHref(new Date());
    if (name === "mail") ref.current.href = mailHref(new Date());
  }, [name]);

  return (
    <a
      ref={ref}
      className="social"
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      aria-label={name}
      onClick={(event) => {
        if (name === "whatsapp") event.currentTarget.href = whatsappHref(new Date());
        if (name === "mail") event.currentTarget.href = mailHref(new Date());
      }}
    >
      <span className="social-box">
        <BrandIcon name={name} />
      </span>
    </a>
  );
}
