import Reveal from "../components/Reveal";
import { motion } from "framer-motion";
import { GraduationCap, Flame, Activity, Wrench, Siren } from "lucide-react";

const cards = [
  {
    title: "Boiler Operation Training",
    desc: "Operations discipline, efficiency levers, safety checks, and stable performance practices.",
    icon: Flame,
  },
  {
    title: "BOE Exam Guidance",
    desc: "Structured guidance aligned to boiler proficiency requirements and practical plant learning.",
    icon: GraduationCap,
  },
  {
    title: "Utility Efficiency Programs",
    desc: "KPI-driven programs to reduce waste, stabilize steam, and improve energy economics.",
    icon: Activity,
  },
  {
    title: "Maintenance Workshops",
    desc: "Preventive maintenance systems, shutdown planning, and reliability execution basics.",
    icon: Wrench,
  },
  {
    title: "Troubleshooting Sessions",
    desc: "Structured troubleshooting thinking for recurring steam/boiler/utility problems.",
    icon: Siren,
  },
] as const;

export default function TrainingCards() {
  return (
    <section className="relative bg-[#07111F]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Training programs
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
            Practical sessions designed for operators, maintenance teams, and facility leadership.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={0.06 + i * 0.04}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.06),transparent_45%)] opacity-70" />
                <div className="relative">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-[#07111F]/55">
                    <c.icon className="h-5 w-5 text-[#F97316]" />
                  </div>
                  <div className="mt-5 text-base font-semibold tracking-tight text-white">
                    {c.title}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-white/70">{c.desc}</div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

