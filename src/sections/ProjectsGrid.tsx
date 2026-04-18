import Reveal from "../components/Reveal";
import { motion } from "framer-motion";

type CaseStudy = {
  title: string;
  summary: string;
  kpis: { label: string; value: string }[];
};

const studies: CaseStudy[] = [
  {
    title: "Waste Heat Recovery",
    summary:
      "Identified recoverable heat streams and engineered a recovery strategy aligned to utility demand.",
    kpis: [
      { label: "Savings", value: "~7% energy" },
      { label: "Efficiency", value: "↑ utility" },
      { label: "Outcome", value: "validated" },
    ],
  },
  {
    title: "16 TPH Boiler Project",
    summary:
      "End-to-end execution support: commissioning, performance testing, and operations handover readiness.",
    kpis: [
      { label: "Commissioning", value: "complete" },
      { label: "Testing", value: "verified" },
      { label: "Documentation", value: "handover" },
    ],
  },
  {
    title: "Steam Trap Optimization",
    summary:
      "Plant-wide trap audit strategy to cut steam loss, reduce wet steam issues, and improve distribution stability.",
    kpis: [
      { label: "Losses", value: "↓ reduced" },
      { label: "Stability", value: "↑ improved" },
      { label: "Payback", value: "fast" },
    ],
  },
  {
    title: "Plant Utility Balancing",
    summary:
      "Utility demand-supply balancing and control improvements to stabilize pressure, flows, and uptime.",
    kpis: [
      { label: "Downtime", value: "↓ reduced" },
      { label: "Control", value: "↑ tighter" },
      { label: "Uptime", value: "↑ stable" },
    ],
  },
];

function KpiPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#07111F]/55 px-3 py-2">
      <div className="text-[11px] text-white/55">{label}</div>
      <div className="text-sm font-semibold text-white">{value}</div>
    </div>
  );
}

export default function ProjectsGrid() {
  return (
    <section className="relative bg-[#07111F]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Case studies
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
            KPI-focused documentation that translates engineering work into business outcomes.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {studies.map((s, i) => (
            <Reveal key={s.title} delay={0.06 + i * 0.05}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.06),transparent_45%)] opacity-75" />
                <div className="relative">
                  <div className="text-lg font-semibold tracking-tight text-white">
                    {s.title}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-white/70">{s.summary}</div>
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {s.kpis.map((k) => (
                      <KpiPill key={k.label} label={k.label} value={k.value} />
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

