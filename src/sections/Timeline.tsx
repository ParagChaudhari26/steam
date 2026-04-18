import Reveal from "../components/Reveal";
import { motion } from "framer-motion";
import { Building2, Target, Telescope, ShieldCheck } from "lucide-react";

const items = [
  {
    title: "Company story",
    desc: "SteamCore was formed to bring disciplined utility engineering to the plant floor—bridging audits, execution, and long-term reliability.",
    icon: Building2,
  },
  {
    title: "Mission",
    desc: "Engineer efficiency and reliability into industrial utilities through precise diagnostics and practical implementation support.",
    icon: Target,
  },
  {
    title: "Vision",
    desc: "Be the most trusted long-term partner for utility-intensive industries across India.",
    icon: Telescope,
  },
  {
    title: "Why us",
    desc: "Credible audits, root-cause problem solving, and KPI-first outcomes—built with engineering precision.",
    icon: ShieldCheck,
  },
] as const;

export default function Timeline() {
  return (
    <section className="relative bg-[#07111F]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Company story, mission & vision
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
            A focused, engineering-led consultancy built around utility performance and measurable
            improvement.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={0.06 + i * 0.05}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.06),transparent_45%)] opacity-75" />
                <div className="relative flex items-start gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-[#07111F]/55">
                    <it.icon className="h-5 w-5 text-[#F97316]" />
                  </div>
                  <div>
                    <div className="text-base font-semibold tracking-tight text-white">
                      {it.title}
                    </div>
                    <div className="mt-2 text-sm leading-6 text-white/70">{it.desc}</div>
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

