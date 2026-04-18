import { motion } from "framer-motion";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#07111F]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(15,61,145,0.28),transparent_55%),radial-gradient(circle_at_80%_0%,rgba(249,115,22,0.18),transparent_45%)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            {eyebrow}
          </div>
          <h1 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

