import type { Metadata } from "next";
import PlanCard, { type Plan } from "@/components/pricing/PlanCard";
import SplitText from "@/components/SplitText";
import Tag from "@/components/Tag";
import "./pricing.css";

export const metadata: Metadata = {
  title: "Pricing - NDL Logistics",
  description: "Clear quotes for local delivery, part load, and full truck bookings with NDL Logistics.",
};

const plans: Plan[] = [
  {
    name: "LOCAL",
    price: "QUOTE",
    unit: "/trip",
    text: "For city and nearby deliveries when goods need to move from one local point to another.",
    features: ["Pickup from your location", "Local route planning", "Clear quote before booking", "Delivery confirmation"],
  },
  {
    name: "PART LOAD",
    price: "QUOTE",
    unit: "/load",
    text: "For smaller carton loads that do not need a full truck and can move on a planned shared trip.",
    features: ["Shared truck space", "Pickup planning", "Suitable for smaller stock", "Updates during the trip"],
    highlight: true,
  },
  {
    name: "FULL TRUCK",
    price: "QUOTE",
    text: "For larger loads that need a dedicated vehicle from pickup to drop.",
    features: ["Dedicated vehicle", "Direct trip planning", "Clear quote before dispatch", "Delivery confirmation"],
    highlight: true,
    wide: true,
  },
];

export default function PricingPage() {
  return (
    <header className="pricing">
      <img className="pricing-bg" src="/images/pricing/pricing-bg.jpg" alt="" />
      <div className="head head--center pricing-head">
        <Tag label="PRICING" />
        <SplitText as="h1" className="h1" text={"CLEAR\nQUOTES"} immediate />
      </div>
      <div className="pricing-list">
        {plans.map((p, i) => (
          <PlanCard key={p.name} plan={p} immediate={i === 0} />
        ))}
      </div>
    </header>
  );
}
