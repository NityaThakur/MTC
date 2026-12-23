import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import About from "@/components/About";
import Services from "@/components/Services";
import Offer from "@/components/Offer";
import Process from "@/components/Process";
import Quote from "@/components/Quote";
import Faq from "@/components/Faq";
import Members from "@/components/Members";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Offer />
      <Process />
      <Faq />
      <Members />
      <Contact />
      <Quote />
    </>
  );
}
