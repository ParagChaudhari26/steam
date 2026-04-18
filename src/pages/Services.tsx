import PageHero from "../sections/PageHero";
import ServicesAccordion from "../sections/ServicesAccordion";
import BigCTA from "../sections/BigCTA";

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <PageHero
        eyebrow="Services"
        title="Engineering services built for performance."
        subtitle="Utility optimization, boiler & steam excellence, energy audits, reliability engineering, compliance, and crisis support—delivered with plant-real pragmatism."
      />
      <ServicesAccordion />
      <BigCTA />
    </div>
  );
}

