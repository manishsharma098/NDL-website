"use client";

import { useEffect, useRef } from "react";
import { whatsappHref } from "@/lib/contact";

export default function WhatsAppLink({
  className,
  children,
  "aria-label": ariaLabel,
}: {
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.href = whatsappHref(new Date());
  }, []);

  return (
    <a
      ref={ref}
      className={className}
      href={whatsappHref()}
      target="_blank"
      rel="noreferrer"
      aria-label={ariaLabel}
      onClick={(event) => {
        event.currentTarget.href = whatsappHref(new Date());
      }}
    >
      {children}
    </a>
  );
}
