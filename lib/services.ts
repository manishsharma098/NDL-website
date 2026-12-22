export type Service = {
  slug: string;
  title: string;
  image: string;
  duration: string;
  serviceType: string;
  bestFor: string[];
  overview: string;
  /** paragraph lines; the original separates them with a <br> */
  whatWeDo: string[];
  howWeWork: string[];
  benefits: string[];
  /** where the "NEXT SERVICES" button goes */
  next: string;
  /** label size of that button (the original uses 18px on one page) */
  nextFontSize?: number;
};

export const services: Service[] = [
  {
    slug: "detail-service-1",
    title: "FULL TRUCK LOAD",
    image: "/images/service/heavy-cargo.png",
    duration: "Usually same day to 3 days, depending on pickup time, distance, and unloading.",
    serviceType: "A dedicated vehicle for your goods, moving directly from pickup to drop.",
    bestFor: ["Shops", "Traders", "Small Godowns"],
    overview:
      "NDL Logistics offers full truck load for businesses that need a dedicated vehicle. This works well when the load is large enough to fill most of the truck, or when you want your goods to travel without sharing space. We confirm the vehicle, pickup time, and quote before the trip starts, then stay in touch until delivery is confirmed.",
    whatWeDo: [
      "We pick up packed goods from your shop, godown, or other agreed location and move them on a dedicated vehicle.",
      "You get a clear quote, a planned pickup window, and confirmation once the goods are delivered.",
    ],
    howWeWork: [
      "Share the goods, pickup point, drop point, and preferred date.",
      "We confirm the vehicle, timing, and quote.",
      "We pick up, move the load, and confirm delivery with you.",
    ],
    benefits: [
      "Dedicated vehicle for your goods",
      "Direct trip from pickup to drop",
      "Clear quote before dispatch",
      "Useful for larger business loads",
      "Delivery confirmation after drop",
    ],
    next: "/detail-service-2",
  },
  {
    slug: "detail-service-2",
    title: "PART LOAD",
    image: "/images/service/mining-logistics.jpg",
    duration: "Usually 1 to 4 days, depending on route planning and other loads on the same trip.",
    serviceType: "Shared truck space for smaller loads that do not need a full vehicle.",
    bestFor: ["Small Traders", "Retail Stock", "Carton Loads"],
    overview:
      "Part load is for businesses that need to move goods without paying for a full truck. NDL Logistics plans pickup and drop in advance, explains the timing clearly, and keeps you updated while the load is moving. This is a practical option for cartons, mixed stock, and regular smaller shipments.",
    whatWeDo: [
      "We collect smaller loads, plan them with the route, and move them with other compatible goods when a full truck is not needed.",
    ],
    howWeWork: [
      "Share carton count, weight if known, pickup, and drop details.",
      "We confirm whether part load is suitable and share the quote.",
      "We pick up the goods and confirm delivery after drop.",
    ],
    benefits: [
      "Lower cost for smaller loads",
      "Good for cartons and mixed goods",
      "Pickup planned in advance",
      "Clear timing before booking",
      "Delivery confirmation after drop",
    ],
    next: "/detail-service-3",
  },
  {
    slug: "detail-service-3",
    title: "LOCAL DELIVERY",
    image: "/images/service/oil-gas.jpg",
    duration: "Same day or next day, depending on booking time and local route load.",
    serviceType: "City and nearby deliveries for shops, offices, and homes.",
    bestFor: ["Local Shops", "Offices", "Home Drops"],
    overview:
      "Local delivery is for goods that need to move within the city or nearby areas. NDL Logistics keeps this simple: you share the pickup and drop, we confirm the timing, and we complete the delivery with a confirmation. This suits daily stock movement, customer drops, and short business trips.",
    whatWeDo: [
      "We handle short-distance pickups and drops for local businesses that need goods moved without a long planning cycle.",
    ],
    howWeWork: [
      "Share pickup, drop, goods details, and preferred time.",
      "We confirm availability and the quote.",
      "We complete the local delivery and confirm with you.",
    ],
    benefits: [
      "City and nearby route coverage",
      "Same-day or next-day planning",
      "Simple booking process",
      "Useful for shops and offices",
      "Delivery confirmation after drop",
    ],
    next: "/detail-service-4",
    nextFontSize: 18,
  },
  {
    slug: "detail-service-4",
    title: "PICKUP & DISPATCH",
    image: "/images/service/load-transport.jpg",
    duration: "Pickup is planned around your ready time; dispatch depends on the route and drop city.",
    serviceType: "Pickup from your location, then dispatch to the next city or drop point.",
    bestFor: ["Shops", "Small Businesses", "Regular Dispatch"],
    overview:
      "Pickup and dispatch is for businesses that want goods collected from their location and sent onward. NDL Logistics checks basic packing, loads the goods carefully, and keeps you informed from pickup to drop. This is useful when you cannot send someone to a transport office yourself.",
    whatWeDo: [
      "We collect goods from your shop, office, or godown, check that packing is ready for the trip, and dispatch them to the agreed drop point.",
    ],
    howWeWork: [
      "Share when the goods will be ready and where they need to go.",
      "We confirm pickup time, vehicle, and quote.",
      "We collect, dispatch, and confirm delivery.",
    ],
    benefits: [
      "Pickup from your location",
      "Basic packing check before loading",
      "Less running around for your team",
      "Clear quote before dispatch",
      "Delivery confirmation after drop",
    ],
    next: "/detail-service-1",
  },
];

export function getService(slug: string): Service {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
}
