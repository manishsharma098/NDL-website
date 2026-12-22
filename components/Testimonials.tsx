import { Stat } from "./Compliance";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Tag from "./Tag";

const items = [
  {
    name: "CLEAR BOOKING",
    role: "BEFORE THE TRIP STARTS",
    img: "/images/testimonial-1.jpg",
    quote:
      "“SHARE THE PICKUP, DROP, GOODS, AND DATE. WE CONFIRM THE VEHICLE, TIMING, AND QUOTE BEFORE THE LOAD MOVES, SO YOU KNOW WHAT TO EXPECT.”",
    stats: [
      { label: "Quote", value: "CLEAR" },
      { label: "Booking", value: "DIRECT" },
    ],
  },
  {
    name: "CAREFUL HANDOVER",
    role: "FROM PICKUP TO DROP",
    img: "/images/testimonial-2.jpg",
    quote:
      "“WE PICK UP FROM YOUR LOCATION, KEEP YOU UPDATED WHILE THE GOODS ARE MOVING, AND CONFIRM DELIVERY ONCE THE DROP IS COMPLETE.”",
    stats: [
      { label: "Updates", value: "REGULAR" },
      { label: "Handover", value: "CONFIRMED" },
    ],
  },
];

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="head">
          <Tag label="WHAT YOU GET" />
          <SplitText className="h1" text={"SIMPLE\nSERVICE"} />
        </div>
        <div className="t-list">
          {items.map((t) => (
            <Reveal key={t.name} className="t-card" y={60}>
              <div className="t-inner">
                <div className="t-profile">
                  <img src={t.img} alt={t.name} />
                  <p className="p-lg t-name">{t.name}</p>
                  <p className="p t-role">{t.role}</p>
                </div>
                <div className="t-right">
                  <SplitText as="p" className="t-quote" text={t.quote} mode="words-y" stagger={0.03} />
                  <div className="t-stats">
                    {t.stats.map((s, i) => (
                      <Stat key={s.label} {...s} delay={i * 0.1} />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
