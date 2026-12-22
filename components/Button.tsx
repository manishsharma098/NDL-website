import Link from "next/link";

type Props = { label: string; href?: string; block?: boolean; type?: "submit" };

/** Black button with red arrow square; arrow and label roll on hover. */
export default function Button({ label, href = "/contact", block, type }: Props) {
  const inner = (
    <span className="btn-inner">
      <span className="btn-arrow">
        <i />
        <i />
      </span>
      <span className="btn-text">
        <span>{label}</span>
        <span aria-hidden>{label}</span>
      </span>
    </span>
  );
  const cls = `btn${block ? " btn--block" : ""}`;
  if (type) {
    return (
      <button type={type} className={cls}>
        {inner}
      </button>
    );
  }
  return (
    <Link className={cls} href={href}>
      {inner}
    </Link>
  );
}
