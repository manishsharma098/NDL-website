import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Tag from "./Tag";

const items = ["CAREFUL HANDLING", "CLEAR QUOTES", "PICKUP UPDATES", "SIMPLE PAPERWORK", "ON-TIME FOCUS"];
export const stats = [
  { label: "Company Age", value: "5 MO" },
  { label: "Booking Support", value: "DIRECT" },
  { label: "Quote Style", value: "CLEAR" },
  { label: "Registered", value: "2026" },
];

export function Stat({ label, value, delay = 0 }: { label: string; value: string; delay?: number }) {
  return (
    <Reveal className="stat" y={60} delay={delay}>
      <div>
        <p className="p-lg">{label}</p>
        <h2 className="stat-value">{value}</h2>
      </div>
    </Reveal>
  );
}

export default function Compliance() {
  return (
    <section className="section compliance">
      <img className="hero-bg" src="/images/bg-lines.jpg" alt="" />
      <div className="container" style={{ position: "relative" }}>
        <div className="head">
          <Tag label="OUR WAY" />
          <SplitText className="h1" text={"SIMPLE\nSTANDARDS"} />
        </div>

        <div className="compliance-body">
          <ul className="lines p-lg">
            {items.map((item, i) => (
              <Reveal as="li" key={item} x={-150} delay={i * 0.1}>
                {item}
              </Reveal>
            ))}
          </ul>
          <Reveal x={150}>
            <img className="compliance-img" src="/images/compliance-machine.png" alt="Goods prepared for transport" />
          </Reveal>
        </div>

        <div className="stats">
          {stats.map((s, i) => (
            <Stat key={s.label} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
