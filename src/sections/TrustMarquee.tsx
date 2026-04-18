import { motion } from "framer-motion";

const items = ["Chemical", "Pharma", "Food", "Textile", "Sugar", "Manufacturing", "Hospitality"];

export default function TrustMarquee() {
  const loop = [...items, ...items, ...items];
  return (
    <section className="border-y border-white/10 bg-[#07111F]">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-center justify-between gap-6">
          <div className="text-sm font-semibold tracking-tight text-white">
            Trusted Across Process Industries
          </div>
          <div className="hidden text-xs text-white/55 sm:block">
            Boilers • Steam Systems • Utilities • Reliability • Energy Optimization
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <motion.div
            className="flex w-max items-center gap-3 py-4"
            animate={{ x: ["0%", "-33.333%"] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          >
            {loop.map((t, i) => (
              <div
                key={`${t}-${i}`}
                className="mx-2 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-[#07111F]/60 px-4 py-2 text-sm text-white/75"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                {t}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

