import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { cn } from "../lib/cn";

type Props = {
  to: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function MagneticButton({
  to,
  children,
  variant = "primary",
  className,
}: Props) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.2 });
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.2 });

  const base =
    "relative inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold tracking-tight transition will-change-transform";

  const styles =
    variant === "primary"
      ? "text-[#07111F]"
      : "text-white border border-white/12 bg-white/5 hover:bg-white/8";

  return (
    <motion.div style={{ x, y }} className="inline-flex">
      <Link
        ref={ref}
        to={to}
        className={cn(base, styles, className)}
        onMouseMove={(e) => {
          const el = ref.current;
          if (!el) return;
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          mx.set(dx * 0.12);
          my.set(dy * 0.12);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
      >
        {variant === "primary" && (
          <>
            <span className="absolute inset-0 rounded-2xl bg-[#F97316] shadow-[0_0_0_1px_rgba(249,115,22,0.35),0_14px_42px_rgba(249,115,22,0.18)]" />
            <span className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.35),transparent_45%)] opacity-80" />
          </>
        )}
        <span className="relative">{children}</span>
      </Link>
    </motion.div>
  );
}

