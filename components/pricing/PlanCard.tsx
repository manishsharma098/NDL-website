import Button from "@/components/Button";
import Reveal from "@/components/Reveal";

export type Plan = {
  name: string;
  price: string;
  unit?: string;
  text: string;
  features: string[];
  /** red label panel instead of dark */
  highlight?: boolean;
  /** full-width layout: label panel on top, details below */
  wide?: boolean;
};

function Check() {
  return (
    <svg className="plan-check" viewBox="0 0 24 24" aria-hidden>
      <path
        d="M 5.59 10.58 L 1.42 6.41 L 0 7.82 L 5.59 13.41 L 17.59 1.41 L 16.18 0 Z"
        transform="translate(3.205 5.295)"
        fill="#fff"
      />
    </svg>
  );
}

/** Pricing card: label + price panel beside (or above) the description, feature list and CTA. */
export default function PlanCard({ plan, immediate }: { plan: Plan; immediate?: boolean }) {
  const cls = `plan fade-border${plan.wide ? " plan--wide" : ""}${plan.highlight ? " plan--red" : ""}`;
  return (
    <Reveal y={150} immediate={immediate}>
      <article className={cls}>
        <div className="plan-inner">
          <div className="plan-label">
            <h3 className="pr-h3">{plan.name}</h3>
            <div className="plan-price">
              <h2 className="plan-amount">{plan.price}</h2>
              {plan.unit && <p className="p-lg">{plan.unit}</p>}
            </div>
          </div>
          <div className="plan-body">
            <p className="p">{plan.text}</p>
            <ul className="plan-list">
              {plan.features.map((f) => (
                <li key={f} className="plan-item">
                  <Check />
                  <span className="p">{f}</span>
                </li>
              ))}
            </ul>
            <Button label="GET STARTED" href="/contact" block />
          </div>
        </div>
      </article>
    </Reveal>
  );
}
