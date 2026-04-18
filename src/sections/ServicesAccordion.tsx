import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "../components/Reveal";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { cn } from "../lib/cn";

type Service = {
  title: string;
  bullets: string[];
};

const allServices: Service[] = [
  {
    title: "Integrated Utility System Optimization",
    bullets: [
      "Plant-wide utility mapping and performance baselining",
      "Steam/condensate balance, BFW management, pressure optimization",
      "Loss identification with actionable CAPEX/OPEX roadmap",
    ],
  },
  {
    title: "Boiler & Steam System Excellence",
    bullets: [
      "Combustion optimization, heat loss reduction, efficiency testing",
      "Steam distribution improvements, trap audits, insulation strategy",
      "Commissioning support and performance acceptance testing",
    ],
  },
  {
    title: "Energy Audit & Cost Reduction",
    bullets: [
      "Structured audits with savings potential and prioritization",
      "Measurement plan, M&V logic, and ROI-ready documentation",
      "Implementation support with KPI tracking",
    ],
  },
  {
    title: "Cogeneration Advisory",
    bullets: [
      "Feasibility review and utility integration",
      "Steam/power balance and operational strategy",
      "Performance benchmarking and optimization scope",
    ],
  },
  {
    title: "Reliability Engineering",
    bullets: [
      "Root cause analysis (RCA) and failure elimination",
      "Critical asset strategy, MTBF/MTTR improvements",
      "Reliability-centered maintenance (RCM) approach",
    ],
  },
  {
    title: "Chemical Cleaning Support",
    bullets: [
      "Boiler/HRSG cleaning strategy and planning",
      "Safety, procedure review, and vendor coordination",
      "Post-cleaning performance validation",
    ],
  },
  {
    title: "Utility Equipment Optimization",
    bullets: [
      "Pumps, heat exchangers, PRVs, deaerators, blowdown optimization",
      "Instrumentation and control upgrades (scope definition)",
      "Standardization and operational best practices",
    ],
  },
  {
    title: "Engineering Design Support",
    bullets: [
      "P&ID review, hydraulic checks, utility sizing guidance",
      "Design verification with operational realism",
      "Documentation support for projects and modifications",
    ],
  },
  {
    title: "Safety & Compliance",
    bullets: [
      "Boiler safety reviews and compliance readiness",
      "Operational discipline and SOP strengthening",
      "Audit support and corrective action tracking",
    ],
  },
  {
    title: "Training Programs",
    bullets: [
      "Boiler operations and efficiency training",
      "Reliability and troubleshooting workshops",
      "Plant utility KPI and best practice programs",
    ],
  },
  {
    title: "Sustainability Advisory",
    bullets: [
      "Efficiency-led decarbonization pathways",
      "Waste heat and recovery opportunities",
      "Practical implementation sequencing",
    ],
  },
  {
    title: "Crisis Support",
    bullets: [
      "Rapid troubleshooting for steam/boiler/utility instability",
      "On-site diagnostics and stabilization plan",
      "Root cause closure and prevention actions",
    ],
  },
];

function ServiceItem({
  s,
  open,
  onToggle,
}: {
  s: Service;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "w-full text-left rounded-3xl border border-white/10 bg-white/5 p-6 transition",
        open && "bg-white/7",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-base font-semibold tracking-tight text-white">{s.title}</div>
          <div className="mt-2 text-sm text-white/65">
            Expand for scope, deliverables, and typical outcomes.
          </div>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="mt-1 grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-[#07111F]/50"
        >
          <ChevronDown className="h-5 w-5 text-white/70" />
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-5 grid gap-3">
              {s.bullets.map((b) => (
                <div
                  key={b}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#07111F]/45 px-4 py-3"
                >
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-[#F97316]" />
                  <div className="text-sm text-white/80">{b}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}

export default function ServicesAccordion() {
  const [openTitle, setOpenTitle] = useState<string>(allServices[0]?.title ?? "");
  const groups = useMemo(() => allServices, []);

  return (
    <section className="relative bg-[#07111F]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Detailed, plant-ready scopes
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
            Each engagement is designed to move from diagnosis → action → verified result.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4">
          {groups.map((s, i) => (
            <Reveal key={s.title} delay={0.06 + i * 0.02}>
              <ServiceItem
                s={s}
                open={openTitle === s.title}
                onToggle={() => setOpenTitle((cur) => (cur === s.title ? "" : s.title))}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

