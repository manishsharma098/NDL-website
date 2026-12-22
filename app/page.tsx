import About from "@/components/About";
import Blog from "@/components/Blog";
import Compliance from "@/components/Compliance";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import "./home.css";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Compliance />
      <Process />
      <Testimonials />
      <Faq />
      <Blog />
    </>
  );
}
