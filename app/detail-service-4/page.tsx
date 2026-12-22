import type { Metadata } from "next";
import ServiceDetail from "@/components/service/ServiceDetail";
import { getService } from "@/lib/services";

export const metadata: Metadata = {
  title: "Pickup & Dispatch - NDL Logistics",
};

export default function Page() {
  return <ServiceDetail service={getService("detail-service-4")} />;
}
