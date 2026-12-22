import { contactActions } from "@/lib/contact";
import { MaskIcon } from "./icons";

export const socials = contactActions().map((action) => ({
  name: action.name,
  href: action.href,
}));

export default function Social({ name, href }: { name: string; href: string }) {
  const external = href.startsWith("http");
  return (
    <a className="social" href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} aria-label={name}>
      <span className="social-box">
        <MaskIcon name={name} />
      </span>
    </a>
  );
}
