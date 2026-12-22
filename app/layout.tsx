import type { Metadata } from "next";
import ContactDock from "@/components/ContactDock";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "NDL Logistics - Local and Regional Goods Transport",
  description:
    "NDL Logistics is a newly registered logistics company helping shops, traders, and small businesses move goods with clear quotes and careful handling.",
  icons: { icon: "/images/favicon-a.png", apple: "/images/apple-touch.png" },
  openGraph: { images: ["/images/og.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/stack-sans-notch.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/stack-sans-text.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
        <ContactDock />
      </body>
    </html>
  );
}
