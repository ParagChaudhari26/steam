import PageHero from "../sections/PageHero";
import Timeline from "../sections/Timeline";

export default function AboutPage() {
  return (
    <div className="pt-20">
      <PageHero
        eyebrow="About SteamCore"
        title="Engineering-led consultancy for utility performance."
        subtitle="We help industries improve boiler efficiency, reliability, and energy economics with precise diagnostics, practical solutions, and measurable outcomes."
      />
      <Timeline />
    </div>
  );
}

