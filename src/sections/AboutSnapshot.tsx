import Reveal from "../components/Reveal";
import MagneticButton from "../components/MagneticButton";
import { CheckCircle2 } from "lucide-react";

const bullets = [
  "Utility System Experts",
  "Boiler Specialists",
  "Reliability Engineers",
  "Energy Optimization Consultants",
];

export default function AboutSnapshot() {
  return (
    <section className="relative bg-[#07111F]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_30%,rgba(15,61,145,0.18),transparent_50%)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_45%)]" />
                <div className="relative">
                  <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                    Utility Systems View
                  </div>
                  <div className="mt-2 text-2xl font-semibold tracking-tight text-white">
                    Industrial plant utilities—mapped like an engineering dashboard.
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/75">
                    <div className="rounded-2xl border border-white/10 bg-[#07111F]/60 px-4 py-3">
                      Boilers + BFW
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-[#07111F]/60 px-4 py-3">
                      Steam Network
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-[#07111F]/60 px-4 py-3">
                      Utilities Balance
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-[#07111F]/60 px-4 py-3">
                      Reliability KPIs
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0F3D91]" />
                Who We Are
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Specialized consultancy for efficiency and long-term reliability.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-4 text-base leading-7 text-white/70">
                SteamCore Energy Engineering LLP helps industries improve utility performance,
                boiler efficiency, plant reliability, and energy cost reduction through
                engineering-led solutions.
              </p>
            </Reveal>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {bullets.map((b, i) => (
                <Reveal key={b} delay={0.08 + i * 0.04}>
                  <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#F97316]" />
                    <div className="text-sm font-medium text-white/85">{b}</div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-8">
                <MagneticButton to="/about" variant="secondary">
                  Learn More
                </MagneticButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

