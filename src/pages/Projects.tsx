import PageHero from "../sections/PageHero";
import ProjectsGrid from "../sections/ProjectsGrid";
import BigCTA from "../sections/BigCTA";

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      <PageHero
        eyebrow="Projects / Case Studies"
        title="Real performance improvements—documented."
        subtitle="A preview of outcomes across steam systems, boiler projects, waste heat recovery, and utility balancing."
      />
      <ProjectsGrid />
      <BigCTA />
    </div>
  );
}

