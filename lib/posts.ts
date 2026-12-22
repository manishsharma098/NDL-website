// Blog posts shown on the home page, the /blog index and the post pages.
// Bodies live in lib/post-content.ts.
export type Post = {
  slug: string;
  title: string;
  /** date and category shown on the cards */
  date: string;
  cat: string;
  img: string;
};

export const posts: Post[] = [
  {
    slug: "how-to-pack-goods-for-local-transport",
    title: "HOW TO PACK GOODS FOR LOCAL TRANSPORT",
    date: "Aug 18, 2026",
    cat: "Packing",
    img: "/images/blog-1.webp",
  },
  {
    slug: "full-truck-load-or-part-load",
    title: "FULL TRUCK LOAD OR PART LOAD: WHICH ONE FITS YOUR SHIPMENT",
    date: "Sep 9, 2026",
    cat: "Booking",
    img: "/images/blog-2.webp",
  },
  {
    slug: "what-to-share-when-booking-a-pickup",
    title: "WHAT TO SHARE WHEN BOOKING A PICKUP",
    date: "Oct 14, 2026",
    cat: "Pickup",
    img: "/images/blog-3.webp",
  },
  {
    slug: "how-small-businesses-can-plan-deliveries",
    title: "HOW SMALL BUSINESSES CAN PLAN DELIVERIES BETTER",
    date: "Nov 6, 2026",
    cat: "Planning",
    img: "/images/blog-4.webp",
  },
  {
    slug: "choosing-a-local-logistics-partner",
    title: "CHOOSING A LOCAL LOGISTICS PARTNER FOR YOUR BUSINESS",
    date: "Nov 24, 2026",
    cat: "Business",
    img: "/images/blog/choosing-the-right-logistics-partner-for-industrial-projects.jpg",
  },
  {
    slug: "simple-ways-to-keep-delivery-costs-clear",
    title: "SIMPLE WAYS TO KEEP DELIVERY COSTS CLEAR",
    date: "Dec 10, 2026",
    cat: "Costs",
    img: "/images/blog/sustainable-logistics-practices-for-modern-industry.webp",
  },
];

/** The /blog index lists the first four posts, like the home page. */
export const indexPosts = posts.slice(0, 4);
