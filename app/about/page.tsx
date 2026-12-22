import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import LogoStrip from "@/components/about/LogoStrip";
import Values from "@/components/about/Values";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import Tag from "@/components/Tag";
import "./about.css";

export const metadata: Metadata = {
  title: "About - NDL Logistics",
  description: "NDL Logistics is a newly registered logistics company helping local businesses move goods with care.",
};

const cards = [
  {
    title: "OUR VISION",
    text: "We want local businesses to have a logistics partner that is easy to reach, clear about the quote, and careful with every load. As NDL Logistics grows, we want to stay close to the shops, traders, and small teams we serve.",
  },
  {
    title: "OUR MISSION",
    text: "Our mission is to move goods for local and regional businesses with simple booking, careful handling, and honest updates. We started recently, so every trip matters and every client conversation stays personal.",
  },
];

const team = [
  { name: "FOUNDER", role: "Company Lead", img: "julio.jpg" },
  { name: "OPERATIONS", role: "Trip Planning", img: "alexander.jpg" },
  { name: "DISPATCH", role: "Pickup Coordination", img: "daniel.jpg" },
  { name: "SUPPORT", role: "Client Updates", img: "sophia.jpg" },
];

export default function AboutPage() {
  return (
    <div className="ab">
      <AboutHero />
      <Values />
      <LogoStrip />

      <section className="ab-vision">
        <img className="ab-vision-bg" src="/images/about/vision-bg.jpg" alt="" />
        <div className="ab-vision-inner">
          <div className="head">
            <Tag label="FUTURE DIRECTION" />
            <SplitText className="h1" text={"STEADY\nGROWTH"} />
          </div>
          <Reveal className="ab-vision-img" y={100}>
            <img src="/images/about/worker.webp" alt="Worker in a hard hat holding lifting chains" />
          </Reveal>
          <div className="ab-vision-cards">
            {cards.map((c) => (
              <Reveal key={c.title} className="ab-vm" y={100}>
                <div className="ab-vm-inner">
                  <p className="ab-vm-title">{c.title}</p>
                  <p className="ab-vm-text">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-team">
        <img className="ab-team-bg" src="/images/about/teams-bg.jpg" alt="" />
        <div className="head ab-wrap">
          <Tag label="TEAMS" />
          <SplitText className="h1" text={"SMALL\nTEAM"} />
        </div>
        <div className="ab-team-cards ab-wrap">
          {team.map((m, i) => (
            <Reveal key={m.name} className="ab-member" y={150} delay={i * 0.1}>
              <div className="ab-member-img">
                <img src={`/images/about/${m.img}`} alt={m.name} />
              </div>
              <div className="ab-person">
                <p className="p-lg">{m.name}</p>
                <p className="ab-role">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
