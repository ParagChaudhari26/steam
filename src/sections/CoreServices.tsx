import { Activity, BadgeCheck, Flame, Gauge, ShieldAlert, Wrench } from "lucide-react";
import Reveal from "../components/Reveal";
import { motion } from "framer-motion";

const services = [
  {
    title: "Boiler & Steam Excellence",
    desc: "Performance diagnostics, tuning, testing, and actionable improvement roadmaps.",
    icon: Flame,
  },
  {
    title: "Utility Optimization",
    desc: "Holistic utility balance: steam, BFW, condensate, compressed air, cooling, and fuels.",
    icon: Gauge,
  },
  {
    title: "Energy Audits",
    desc: "Cost-reduction programs with measurable KPIs and plant-ready implementation plans.",
    icon: BadgeCheck,
  },
  {
    title: "Reliability Engineering",
    desc: "Root-cause driven reliability improvements to stabilize uptime and reduce failures.",
    icon: Activity,
  },
  {
    title: "Maintenance Systems",
    desc: "Preventive maintenance systems, critical spares strategy, and shutdown readiness.",
    icon: Wrench,
  },
  {
    title: "Crisis Troubleshooting",
    desc: "Fast, on-ground engineering support for chronic utility problems and emergencies.",
    icon: ShieldAlert,
  },
] as const;

export default function CoreServices() {
  return (
    <section className="relative overflow-hidden bg-[#07111F]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(15,61,145,0.22),transparent_48%),radial-gradient(circle_at_20%_80%,rgba(249,115,22,0.14),transparent_50%)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            Core Engineering Services
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Precision in diagnosis. Speed in execution. Outcomes you can measure.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={0.06 + i * 0.04}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_45%)]" />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-[#07111F]/50">
                      <s.icon className="h-5 w-5 text-[#F97316]" />
                    </div>
                    <div className="text-base font-semibold tracking-tight text-white">
                      {s.title}
                    </div>
                  </div>
                  <div className="mt-4 text-sm leading-6 text-white/70">{s.desc}</div>
                  <div className="mt-6 h-px w-full bg-gradient-to-r from-white/0 via-white/12 to-white/0" />
                  <div className="mt-4 text-xs text-white/55">
                    Hover for detail-focused interaction polish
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

