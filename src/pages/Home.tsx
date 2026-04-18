import Hero from "../sections/Hero";
import TrustMarquee from "../sections/TrustMarquee";
import AboutSnapshot from "../sections/AboutSnapshot";
import CoreServices from "../sections/CoreServices";
import WhyChoose from "../sections/WhyChoose";
import Founder from "../sections/Founder";
import CaseStudyPreview from "../sections/CaseStudyPreview";
import BigCTA from "../sections/BigCTA";

export default function HomePage() {
  return (
    <div className="pt-20">
      <Hero />
      <TrustMarquee />
      <AboutSnapshot />
      <CoreServices />
      <WhyChoose />
      <Founder />
      <CaseStudyPreview />
      <BigCTA />
    </div>
  );
}

