import Reveal from "../components/Reveal";
import MagneticButton from "../components/MagneticButton";
import { motion } from "framer-motion";

export default function BigCTA({
  title = "Need better boiler efficiency or lower energy cost?",
  subtitle = "Talk with experts who understand real plant challenges.",
  primaryLabel = "Schedule Consultation",
  primaryTo = "/contact",
}: {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryTo?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#07111F]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(15,61,145,0.26),transparent_55%),radial-gradient(circle_at_75%_70%,rgba(249,115,22,0.16),transparent_50%)]" />
      <motion.div
        aria-hidden
        className="absolute -inset-32 opacity-[0.28] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:90px_90px] [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 sm:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.08),transparent_45%)]" />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Reveal>
                <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                  {title}
                </h3>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-4 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
                  {subtitle}
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Reveal delay={0.1}>
                <MagneticButton to={primaryTo} variant="primary" className="w-full sm:w-auto">
                  {primaryLabel}
                </MagneticButton>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

