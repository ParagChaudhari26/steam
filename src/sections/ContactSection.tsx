import Reveal from "../components/Reveal";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

function InfoCard({
  icon,
  title,
  lines,
}: {
  icon: React.ReactNode;
  title: string;
  lines: Array<{ label: string; href?: string }>;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-[#07111F]/55">
          {icon}
        </div>
        <div className="text-base font-semibold tracking-tight text-white">{title}</div>
      </div>
      <div className="mt-4 grid gap-2 text-sm text-white/75">
        {lines.map((l) =>
          l.href ? (
            <a key={l.label} href={l.href} className="hover:text-white">
              {l.label}
            </a>
          ) : (
            <div key={l.label}>{l.label}</div>
          ),
        )}
      </div>
    </div>
  );
}

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative bg-[#07111F]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Contact information
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-4 text-base leading-7 text-white/70">
                Prefer a direct call? We’ll respond quickly and recommend the fastest path to
                stabilize performance.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4">
              <Reveal delay={0.06}>
                <InfoCard
                  icon={<Phone className="h-5 w-5 text-[#F97316]" />}
                  title="Phone"
                  lines={[
                    { label: "+91 88508 47485", href: "tel:+918850847485" },
                    { label: "+91 99872 46751", href: "tel:+919987246751" },
                  ]}
                />
              </Reveal>
              <Reveal delay={0.1}>
                <InfoCard
                  icon={<Mail className="h-5 w-5 text-[#0F3D91]" />}
                  title="Email"
                  lines={[
                    {
                      label: "steamcore.energy@outlook.com",
                      href: "mailto:steamcore.energy@outlook.com",
                    },
                  ]}
                />
              </Reveal>
              <Reveal delay={0.14}>
                <InfoCard
                  icon={<MapPin className="h-5 w-5 text-white/85" />}
                  title="Location"
                  lines={[{ label: "Raigad, Maharashtra, India" }]}
                />
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
                <div className="text-lg font-semibold tracking-tight text-white">
                  Request consultation
                </div>
                <div className="mt-2 text-sm text-white/65">
                  Share a few details. We’ll reply with a precise next step.
                </div>

                <form
                  className="mt-6 grid gap-4 sm:grid-cols-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                    setTimeout(() => setSubmitted(false), 2500);
                  }}
                >
                  <Field label="Name" placeholder="Your full name" />
                  <Field label="Email" placeholder="name@company.com" type="email" />
                  <Field label="Phone" placeholder="+91 ..." />
                  <Field label="Company" placeholder="Plant / Company name" />
                  <Field label="Location" placeholder="City, State" />
                  <Field label="Requirement" placeholder="Boiler, Steam, Audit, Reliability..." />
                  <div className="sm:col-span-2">
                    <Label>Message</Label>
                    <textarea
                      className="mt-2 min-h-[120px] w-full resize-y rounded-2xl border border-white/10 bg-[#07111F]/55 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-white/20"
                      placeholder="Tell us what you’re seeing in the plant (symptoms, constraints, timelines)."
                      required
                    />
                  </div>

                  <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="relative inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-[#07111F]"
                    >
                      <span className="absolute inset-0 rounded-2xl bg-[#F97316] shadow-[0_0_0_1px_rgba(249,115,22,0.35),0_14px_42px_rgba(249,115,22,0.18)]" />
                      <span className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.35),transparent_45%)] opacity-80" />
                      <span className="relative">Request Consultation</span>
                    </button>

                    <div className="text-xs text-white/55">
                      {submitted ? (
                        <span className="text-white/80">Submitted (demo). Hook to email/API later.</span>
                      ) : (
                        <span>Response time typically within 1 business day.</span>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="text-sm font-semibold text-white">Map</div>
                <div className="mt-3 grid h-56 place-items-center rounded-2xl border border-white/10 bg-[#07111F]/55 text-sm text-white/55">
                  Google map placeholder
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-xs font-semibold uppercase tracking-wider text-white/60">{children}</div>;
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <input
        type={type}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-[#07111F]/55 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-white/20"
        placeholder={placeholder}
        required
      />
    </label>
  );
}

