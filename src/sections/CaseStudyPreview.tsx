import Reveal from "../components/Reveal";
import { motion } from "framer-motion";
import MagneticButton from "../components/MagneticButton";

function CaseCard({
  title,
  desc,
  kpis,
}: {
  title: string;
  desc: string;
  kpis: string[];
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_45%)] opacity-70" />
      <div className="relative">
        <div className="text-lg font-semibold tracking-tight text-white">{title}</div>
        <div className="mt-2 text-sm leading-6 text-white/70">{desc}</div>
        <div className="mt-5 flex flex-wrap gap-2">
          {kpis.map((k) => (
            <div
              key={k}
              className="rounded-full border border-white/10 bg-[#07111F]/50 px-3 py-1 text-xs text-white/70"
            >
              {k}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function CaseStudyPreview() {
  return (
    <section className="relative bg-[#07111F]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Real performance improvements
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
            A glimpse into how focused engineering changes steam economics, reduces losses, and
            stabilizes uptime.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <Reveal delay={0.08}>
            <CaseCard
              title="Waste Heat Recovery"
              desc="Achieved ~7% energy savings and improved utility efficiency."
              kpis={["~7% energy savings", "utility efficiency ↑", "ROI-driven scope"]}
            />
          </Reveal>
          <Reveal delay={0.12}>
            <CaseCard
              title="Boiler Project (16 TPH)"
              desc="Successful end-to-end execution, commissioning, and performance testing."
              kpis={["commissioning", "performance test", "handover-ready docs"]}
            />
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <div className="mt-10">
            <MagneticButton to="/projects" variant="secondary">
              View Case Studies
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

