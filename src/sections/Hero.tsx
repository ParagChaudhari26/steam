import { motion } from "framer-motion";
import MagneticButton from "../components/MagneticButton";
import Reveal from "../components/Reveal";
import AnimatedCounter from "./parts/AnimatedCounter";

function GridBackdrop() {
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(15,61,145,0.35),transparent_52%),radial-gradient(circle_at_80%_20%,rgba(249,115,22,0.22),transparent_45%)]" />
      <div className="absolute inset-0 opacity-[0.26] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(circle_at_center,black,transparent_68%)]" />
      <motion.div
        className="absolute -inset-32 bg-[radial-gradient(circle_at_40%_40%,rgba(255,255,255,0.06),transparent_55%)]"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function Stat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number;
  suffix?: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <div className="text-2xl font-semibold tracking-tight text-white">
        <AnimatedCounter value={value} />
        {suffix ?? ""}
      </div>
      <div className="mt-1 text-xs text-white/65">{label}</div>
    </div>
  );
}

function KpiCard({
  title,
  metric,
  hint,
  accent,
}: {
  title: string;
  metric: string;
  hint: string;
  accent: "blue" | "orange";
}) {
  const glow =
    accent === "orange"
      ? "from-[#F97316]/35 to-transparent"
      : "from-[#0F3D91]/40 to-transparent";

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${glow}`} />
      <div className="relative">
        <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
          {title}
        </div>
        <div className="mt-2 text-2xl font-semibold tracking-tight text-white">
          {metric}
        </div>
        <div className="mt-2 text-sm leading-6 text-white/70">{hint}</div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <GridBackdrop />
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Trusted Industrial Utility Engineering Partner
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                Engineering Efficiency.
                <span className="block text-white/90">Powering Reliability.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
                Expert solutions in boiler systems, utilities, steam networks, maintenance
                reliability, and energy optimization for modern industries.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <MagneticButton to="/services" variant="primary">
                  Explore Services
                </MagneticButton>
                <MagneticButton to="/contact" variant="secondary">
                  Contact Experts
                </MagneticButton>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Reveal delay={0.1}>
                <Stat label="Years Experience" value={24} suffix="+" />
              </Reveal>
              <Reveal delay={0.15}>
                <Stat label="Projects Guided" value={100} suffix="+" />
              </Reveal>
              <Reveal delay={0.2}>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="text-2xl font-semibold tracking-tight text-white">
                    Energy
                  </div>
                  <div className="mt-1 text-xs text-white/65">Savings Focused</div>
                </div>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="text-2xl font-semibold tracking-tight text-white">
                    Industrial
                  </div>
                  <div className="mt-1 text-xs text-white/65">Compliance Expertise</div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="absolute -inset-6 rounded-[32px] bg-[radial-gradient(circle_at_30%_30%,rgba(249,115,22,0.18),transparent_45%),radial-gradient(circle_at_80%_60%,rgba(15,61,145,0.28),transparent_52%)] blur-2xl" />
              <div className="relative grid gap-4">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <KpiCard
                    title="Boiler Efficiency"
                    metric="↑ Optimized"
                    hint="Combustion tuning, heat recovery, O₂ control, and performance testing."
                    accent="orange"
                  />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <KpiCard
                    title="Steam Loss"
                    metric="↓ Controlled"
                    hint="Trap audits, leak management, insulation strategy, distribution balancing."
                    accent="blue"
                  />
                </motion.div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <motion.div
                    animate={{ y: [0, -7, 0] }}
                    transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <KpiCard
                      title="Energy Cost"
                      metric="↓ Reduced"
                      hint="Utility KPIs mapped to ₹ impact."
                      accent="orange"
                    />
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <KpiCard
                      title="Plant Uptime"
                      metric="↑ Reliable"
                      hint="Root-cause and reliability programs."
                      accent="blue"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

