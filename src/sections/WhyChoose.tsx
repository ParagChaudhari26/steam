import Reveal from "../components/Reveal";
import { motion } from "framer-motion";
import { Award, BarChart3, ShieldCheck, Wrench } from "lucide-react";

const cards = [
  {
    title: "24+ Years Industry Expertise",
    desc: "Utility-intensive industries—chemicals, paper, sugar, and energy-driven manufacturing.",
    icon: Award,
  },
  {
    title: "BEE Certified Energy Auditor",
    desc: "Structured audits with credible baselining, ROI logic, and clear implementation scope.",
    icon: ShieldCheck,
  },
  {
    title: "Root Cause Driven Solutions",
    desc: "Engineering-first troubleshooting, not guesswork—repeatable processes and evidence.",
    icon: Wrench,
  },
  {
    title: "Measurable Efficiency Gains",
    desc: "KPIs tied to performance, fuel, steam loss, and reliability—with documentation.",
    icon: BarChart3,
  },
] as const;

export default function WhyChoose() {
  return (
    <section className="relative bg-[#07111F]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Why leading plants choose SteamCore
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
            When utilities are unstable, production pays the price. We bring disciplined
            engineering, strong documentation, and plant-real execution support.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={0.06 + i * 0.04}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="relative rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-[#07111F]/60">
                  <c.icon className="h-5 w-5 text-[#0F3D91]" />
                </div>
                <div className="mt-5 text-base font-semibold tracking-tight text-white">
                  {c.title}
                </div>
                <div className="mt-2 text-sm leading-6 text-white/70">{c.desc}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

