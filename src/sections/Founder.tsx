import Reveal from "../components/Reveal";
import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

const badges = [
  "M.Tech in Energy (University Rank 1)",
  "BEE Certified Energy Auditor",
  "First Class Boiler Proficiency",
  "Govt. Maharashtra Board Member",
];

export default function Founder() {
  return (
    <section className="relative overflow-hidden bg-[#07111F]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_70%,rgba(249,115,22,0.12),transparent_48%)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_45%)]" />
                <div className="relative">
                  <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                    Leadership
                  </div>
                  <div className="mt-4 rounded-3xl border border-white/10 bg-[#07111F]/50 p-10">
                    <div className="mx-auto h-24 w-24 rounded-3xl bg-gradient-to-br from-white/12 via-white/5 to-white/0" />
                    <div className="mt-6 text-center text-sm text-white/70">
                      Portrait placeholder
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Led by Proven Industry Leadership
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Proven utility leadership with 24+ years of plant experience.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-base leading-7 text-white/70">
                Ajit D Jawale brings deep experience across chemical, paper, sugar, and
                utility-intensive industries—combining engineering precision with practical
                execution support.
              </p>
            </Reveal>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {badges.map((b, i) => (
                <Reveal key={b} delay={0.12 + i * 0.04}>
                  <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 text-[#F97316]" />
                    <div className="text-sm font-medium text-white/85">{b}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

