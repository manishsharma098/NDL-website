import Button from "./Button";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Tag from "./Tag";

const speed = [
  "(01) Pickup from shop, godown, or home",
  "(02) Clear quote before the trip starts",
  "(03) Regular updates while goods are moving",
  "(04) Careful loading and unloading",
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-head">
          <div>
            <Tag label="ABOUT US" />
          </div>
          <SplitText
            className="h2"
            mode="words-x"
            stagger={0.08}
            text="A NEW LOGISTICS COMPANY HELPING LOCAL BUSINESSES MOVE GOODS WITH CARE."
          />
        </div>

        <div className="about-cards">
          <Reveal y={150} className="about-speed">
            <div className="about-speed-inner">
              <img src="/images/about-warehouse.png" alt="" />
              <h3 className="h3">CARE</h3>
              <ul className="lines p-lg">
                {speed.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal y={150} delay={0.1} className="about-mid">
            <img src="/images/about-tunnel.png" alt="Truck leaving a tunnel" />
            <p className="p-lg">NDL Logistics started recently and works closely with every booking, from first call to final delivery.</p>
            <Button label="LEARN MORE" href="/about" />
          </Reveal>

          <Reveal y={150} delay={0.2} className="about-proven">
            <div className="about-proven-inner">
              <img className="glow" src="/images/about-ellipse.png" alt="" />
              <img className="gear" src="/images/about-gear.png" alt="" />
              <p className="proven-title">Honest</p>
              <p className="p-lg">
                We keep the process simple: understand the load, share a clear quote, pick up on time, and confirm
                delivery with you.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
