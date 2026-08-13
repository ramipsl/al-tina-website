import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { AuditReadiness } from "@/components/sections/AuditReadiness";
import { Approach } from "@/components/sections/Approach";
import { Founder } from "@/components/sections/Founder";
import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { Confidentiality } from "@/components/sections/Confidentiality";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <AuditReadiness />
      <Approach />
      <Founder />
      <WhoWeServe />
      <Confidentiality />
      <Contact />
    </>
  );
}
