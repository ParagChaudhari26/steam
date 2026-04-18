import PageHero from "../sections/PageHero";
import TrainingCards from "../sections/TrainingCards";
import BigCTA from "../sections/BigCTA";

export default function TrainingPage() {
  return (
    <div className="pt-20">
      <PageHero
        eyebrow="Training"
        title="Industrial capability development."
        subtitle="Targeted programs for boiler operations, utility efficiency, reliability practices, and troubleshooting—built for plant teams."
      />
      <TrainingCards />
      <BigCTA
        title="Build plant capability—faster."
        subtitle="Book corporate training tailored to your boiler and utility systems."
        primaryLabel="Book Corporate Training"
        primaryTo="/contact"
      />
    </div>
  );
}

