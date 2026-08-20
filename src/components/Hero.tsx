--- src/components/Hero.tsx (原始)


+++ src/components/Hero.tsx (修改后)
import { useCountUp, useReveal } from "../hooks/useReveal";
import { ArrowRight, LoopIcon, WheelMark } from "./Icons";

const HERO_IMG =
  "https://image.qwenlm.ai/generated-images/f3ef5250-8aa1-4764-bd2a-32b9a58617d1/_result.png";

function Stat({
  target,
  suffix,
  label,
  start,
  delay,
}: {
  target: number;
  suffix?: string;
  label: string;
  start: boolean;
  delay: number;
}) {
  const v = useCountUp(target, start);
  return (
    <div
      className="reveal is-in border-l-2 border-ink/15 pl-4"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="font-display text-2xl sm:text-3xl font-semibold tabular-nums">
        {v.toLocaleString()}
        {suffix && <span className="text-signal">{suffix}</span>}
      </div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-steel">
        {label}
      </div>
    </div>
  );
}

export default function Hero({ onBrowse }: { onBrowse: () => void }) {
  const { ref, inView } = useReveal<HTMLDivElement>(0.3);

  return (
    <section id="top" className="relative overflow-hidden blueprint">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ice to-transparent" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-20">
        {/* Left: type block */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-pine">
            <span className="inline-block h-px w-10 bg-signal" />
            Est. 2016 · Hand-built in Portland
          </p>

          <h1 className="mt-6 font-display font-bold leading-[0.98] tracking-tight text-[clamp(2.6rem,7.5vw,5.6rem)]">
            <span className="text-outline block">HAND-BUILT</span>
            <span className="block text-ink">TO BE</span>
            <span className="block text-pine">RIDDEN.</span>
          </h1>

          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-steel">
            Six frames leave our atelier each season — torch-welded, torque-checked
            and fitted to the millimetre. No filler models, no paint-by-numbers.
            Just machines we'd ride ourselves, priced like we ride them too.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={onBrowse}
              className="group flex items-center gap-3 bg-ink px-6 py-4 font-mono text-[12px] uppercase tracking-[0.2em] text-frost transition-colors duration-300 hover:bg-pine"
            >
              Browse the six
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
            <a
              href="#craft"
              className="group flex items-center gap-2.5 border border-ink/20 px-6 py-4 font-mono text-[12px] uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:border-ink hover:bg-ice"
            >
              <LoopIcon className="h-4 w-4 text-signal transition-transform duration-500 group-hover:rotate-180" />
              The craft standard
            </a>
          </div>

          <div
            ref={ref}
            className={`reveal mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg ${inView ? "is-in" : ""}`}
          >
            <Stat target={12438} suffix="+" label="Riders fitted" start={inView} delay={0} />
            <Stat target={38} label="Frame sizes" start={inView} delay={120} />
            <Stat target={6} label="Builds this season" start={inView} delay={240} />
          </div>
        </div>

        {/* Right: featured machine */}
        <div className="relative lg:col-span-5">
          <div className="relative border border-ink/10 bg-deep p-2 shadow-[14px_14px_0_rgba(14,79,82,0.12)]">
            <div className="relative overflow-hidden">
              <img
                src={HERO_IMG}
                alt="Aeris SL7 — flagship aero road bike"
                className="aspect-[4/5] w-full object-cover animate-kenburns"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 bg-ink/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-frost backdrop-blur-sm">
                Frame Nº 114 / 150
              </div>
              <div className="absolute bottom-4 left-4 flex flex-col gap-2">
                <span className="w-max bg-frost/95 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                  7.1 kg · T1100 carbon
                </span>
                <span className="w-max bg-signal px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ice">
                  Aeris SL7 — $4,899
                </span>
              </div>
            </div>
          </div>

          {/* Rotating stamp */}
          <div className="absolute -bottom-9 -left-6 sm:-left-10 h-28 w-28 sm:h-32 sm:w-32 text-frost">
            <div className="absolute inset-0 rounded-full bg-ink shadow-xl" />
            <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spin-slower">
              <defs>
                <path
                  id="stamp-circle"
                  d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <text
                fontSize="10"
                letterSpacing="3.2"
                fill="currentColor"
                fontFamily="IBM Plex Mono, monospace"
              >
                <textPath href="#stamp-circle">
                  SMALL BATCH · TORCH &amp; TORSION · EST. 2016 ·
                </textPath>
              </text>
            </svg>
            <WheelMark className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 text-signal" />
          </div>
        </div>
      </div>
    </section>
  );
}
