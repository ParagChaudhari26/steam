import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/cn";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/training", label: "Training" },
  { to: "/contact", label: "Contact" },
] as const;

function LogoMark() {
  return (
    <div className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5">
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#0F3D91]/35 via-white/0 to-[#F97316]/30 blur-[10px]" />
      <div className="relative h-4 w-4 rounded-[6px] bg-gradient-to-br from-[#F97316] via-[#0F3D91] to-white/70" />
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const navClass = useMemo(
    () =>
      cn(
        "fixed inset-x-0 top-0 z-50 transition-all",
        scrolled
          ? "backdrop-blur-xl bg-[#07111F]/75 border-b border-white/10"
          : "bg-transparent",
      ),
    [scrolled],
  );

  return (
    <header className={navClass}>
      <div className={cn("mx-auto max-w-6xl px-4", scrolled ? "py-3" : "py-4")}>
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="group flex items-center gap-3">
            <LogoMark />
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight text-white">
                SteamCore
                <span className="text-white/65"> Energy Engineering LLP</span>
              </div>
              <div className="text-[11px] text-white/60 tracking-tight">
                Engineering Efficiency. Powering Reliability.
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "relative rounded-xl px-3 py-2 text-sm text-white/70 transition hover:text-white",
                    isActive && "text-white",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-xl border border-white/10 bg-white/5"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link
              to="/contact"
              className="group relative inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-[#07111F]"
            >
              <span className="absolute inset-0 rounded-xl bg-[#F97316] shadow-[0_0_0_1px_rgba(249,115,22,0.35),0_10px_30px_rgba(249,115,22,0.15)] transition group-hover:brightness-110" />
              <span className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_45%)] opacity-70 transition group-hover:opacity-100" />
              <span className="relative">Book Consultation</span>
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/90"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#07111F]/80 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-6xl px-4 py-4">
              <div className="grid gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/85"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/contact"
                  className="rounded-xl bg-[#F97316] px-4 py-3 text-center text-sm font-semibold text-[#07111F]"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

