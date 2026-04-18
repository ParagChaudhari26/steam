import { Link } from "react-router-dom";

const services = [
  "Boiler & Steam Excellence",
  "Utility Optimization",
  "Energy Audits",
  "Reliability Engineering",
  "Maintenance Systems",
  "Crisis Troubleshooting",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#07111F]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(15,61,145,0.25),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(249,115,22,0.18),transparent_40%)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="text-base font-semibold tracking-tight text-white">
              SteamCore Energy Engineering LLP
            </div>
            <div className="mt-2 max-w-sm text-sm leading-6 text-white/70">
              Industrial utility engineering consultancy focused on boiler performance, steam
              network reliability, energy optimization, and measurable plant outcomes.
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Quick Links
              </div>
              <div className="mt-3 grid gap-2 text-sm">
                <Link className="text-white/75 hover:text-white" to="/about">
                  About
                </Link>
                <Link className="text-white/75 hover:text-white" to="/services">
                  Services
                </Link>
                <Link className="text-white/75 hover:text-white" to="/projects">
                  Projects
                </Link>
                <Link className="text-white/75 hover:text-white" to="/training">
                  Training
                </Link>
                <Link className="text-white/75 hover:text-white" to="/contact">
                  Contact
                </Link>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Services
              </div>
              <div className="mt-3 grid gap-2 text-sm">
                {services.map((s) => (
                  <div key={s} className="text-white/75">
                    {s}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Contact
              </div>
              <div className="mt-3 grid gap-2 text-sm text-white/75">
                <a className="hover:text-white" href="tel:+918850847485">
                  +91 88508 47485
                </a>
                <a className="hover:text-white" href="tel:+919987246751">
                  +91 99872 46751
                </a>
                <a className="hover:text-white" href="mailto:steamcore.energy@outlook.com">
                  steamcore.energy@outlook.com
                </a>
                <div>Raigad, Maharashtra, India</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} SteamCore Energy Engineering LLP</div>
          <div className="text-white/45">
            Engineering Efficiency. Powering Reliability.
          </div>
        </div>
      </div>
    </footer>
  );
}

