import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Founder } from "@/components/sections/Founder";
import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { Confidentiality } from "@/components/sections/Confidentiality";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Founder />
      <WhoWeServe />
      <Confidentiality />
      <Contact />
    </>
  );
}
