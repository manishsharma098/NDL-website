import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import Tag from "@/components/Tag";
import type { Service } from "@/lib/services";
import type { CSSProperties, ReactNode } from "react";
import AppearCard from "./AppearCard";
import { BestForIcon, DurationIcon, ServiceTypeIcon } from "./icons";
import ServiceForm from "./ServiceForm";
import "./service.css";

function InfoCard({ icon, title, delay, children }: { icon: ReactNode; title: string; delay: number; children: ReactNode }) {
  return (
    <AppearCard delay={delay}>
      <div className="sd-card-inner">
        <div className="sd-card-top">
          <span className="sd-card-icon">{icon}</span>
          <h3 className="sd-h3">{title}</h3>
        </div>
        {children}
      </div>
    </AppearCard>
  );
}

function TextBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="sd-box">
      <h2 className="sd-h2">{title}</h2>
      {children}
    </div>
  );
}

/** Shared layout of the four service detail pages. */
export default function ServiceDetail({ service: s }: { service: Service }) {
  return (
    <>
      <header className={`sd-hero sd-hero--${s.slug}`}>
        <img className="sd-hero-bg" src={s.image} alt="" />
        <div className="sd-hero-overlay" />
        <div className="sd-hero-content">
          <Tag label="SERVICE" />
          <SplitText text={s.title} as="h1" className="sd-h1" immediate />
        </div>
      </header>

      <div className="sd-main">
        <div className="sd-cards">
          <InfoCard icon={<DurationIcon />} title="DURATION" delay={0}>
            <p className="sd-small">{s.duration}</p>
          </InfoCard>
          <InfoCard icon={<ServiceTypeIcon />} title="SERVICE TYPE" delay={0.1}>
            <p className="sd-small">{s.serviceType}</p>
          </InfoCard>
          <InfoCard icon={<BestForIcon />} title="BEST FOR" delay={0.2}>
            <div className="sd-badges">
              {s.bestFor.map((b) => (
                <span key={b} className="sd-badge sd-small">
                  {b}
                </span>
              ))}
            </div>
          </InfoCard>
        </div>

        <div className="sd-body">
          <Reveal className="sd-content" y={150}>
            <TextBox title="OVERVIEW">
              <p className="sd-text">{s.overview}</p>
            </TextBox>
            <TextBox title="WHAT WE DO">
              <p className="sd-text">
                {s.whatWeDo.map((line, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </TextBox>
            <TextBox title="HOW WE WORK">
              <ul className="sd-list sd-text">
                {s.howWeWork.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </TextBox>
            <TextBox title="KEY BENEFITS">
              <ul className="sd-list sd-benefits">
                {s.benefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </TextBox>
            <div className="sd-next" style={{ "--sd-next-fs": `${s.nextFontSize ?? 20}px` } as CSSProperties}>
              <Button label="NEXT SERVICES" href={s.next} />
            </div>
          </Reveal>
          <ServiceForm />
        </div>
      </div>
    </>
  );
}
