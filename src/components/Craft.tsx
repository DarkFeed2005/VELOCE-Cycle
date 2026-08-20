--- src/components/Craft.tsx (原始)


+++ src/components/Craft.tsx (修改后)
import { Reveal } from "../hooks/useReveal";
import {
  ArrowRight,
  CrateIcon,
  LoopIcon,
  RulerIcon,
  WrenchIcon,
} from "./Icons";

const PROMISES = [
  {
    no: "01",
    icon: RulerIcon,
    title: "Pro fit, included",
    copy: "Every build leaves with a 90-minute fit session — cleats, saddle, bars and reach dialed to your body, not a sizing chart.",
  },
  {
    no: "02",
    icon: WrenchIcon,
    title: "Lifetime frame service",
    copy: "Bring it back forever. Bearing swaps, torque checks, crash inspections and re-fits are on us for as long as you own the frame.",
  },
  {
    no: "03",
    icon: LoopIcon,
    title: "30-day test ride",
    copy: "Ride it for a month — rain, gravel, commutes and all. If it isn't the one, send it back. We'll even cover return freight.",
  },
  {
    no: "04",
    icon: CrateIcon,
    title: "Ships 95% assembled",
    copy: "Straighten the bars, torque the pedals, set your saddle height. Ten minutes from box to first ride, tools included.",
  },
];

export default function Craft() {
  return (
    <section id="craft" className="relative bg-deep text-frost blueprint-dark overflow-hidden">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-frost/5" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full border border-frost/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-signal">
                <span className="inline-block h-px w-10 bg-signal" />
                The Veloce Standard
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold leading-[1.05] tracking-tight">
                Every build,
                <br />
                held to
                <br />
                <span className="text-outline-faint">four promises.</span>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-frost/60">
                We build fewer bikes on purpose. The margin goes into torque
                wrenches, not marketing — and every promise below is written
                into your frame's serial record.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            {PROMISES.map((p, i) => (
              <Reveal key={p.no} delay={i * 90}>
                <div className="group grid cursor-default grid-cols-[auto_1fr] items-start gap-x-5 gap-y-3 border-t border-frost/10 px-2 py-6 transition-all duration-300 hover:bg-frost/[0.04] hover:px-5 sm:grid-cols-[72px_56px_1fr_auto] sm:items-center">
                  <span className="font-mono text-sm text-frost/30 transition-colors group-hover:text-signal">
                    /{p.no}
                  </span>
                  <span className="hidden h-11 w-11 place-items-center border border-frost/15 text-frost/70 transition-colors duration-300 group-hover:border-signal group-hover:text-signal sm:grid">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <div className="col-span-2 sm:col-span-1">
                    <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-frost/55">
                      {p.copy}
                    </p>
                  </div>
                  <ArrowRight className="hidden h-5 w-5 -translate-x-2 text-signal opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block" />
                </div>
              </Reveal>
            ))}
            <div className="border-t border-frost/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
