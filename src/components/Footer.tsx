--- src/components/Footer.tsx (原始)


+++ src/components/Footer.tsx (修改后)
import { useState } from "react";
import { ArrowRight, ClockIcon, MailIcon, PinIcon, WheelMark } from "./Icons";

const FLEET_LINKS = [
  { label: "Aeris SL7 — Aero road", href: "#bikes" },
  { label: "Cursus Ti — Endurance", href: "#bikes" },
  { label: "Strata GRX — Gravel", href: "#bikes" },
  { label: "Volt Urbano — E-mobility", href: "#bikes" },
];

const SUPPORT_LINKS = [
  { label: "The craft standard", href: "#craft" },
  { label: "Fit session booking", href: "#craft" },
  { label: "Lifetime service policy", href: "#craft" },
  { label: "hello@veloce.cycles", href: "mailto:hello@veloce.cycles" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError(true);
      return;
    }
    setError(false);
    setSubscribed(true);
  };

  return (
    <footer id="visit" className="relative bg-ink text-frost overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <WheelMark className="h-8 w-8 text-signal" />
              <span className="font-display text-lg font-bold tracking-[0.08em]">VELOCE</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-frost/55">
              A six-bike atelier in the Pearl District. We weld, lace, torque and
              fit — then get out of the way and let you ride.
            </p>
            <div className="mt-6 space-y-3 font-mono text-[11px] uppercase tracking-[0.16em] text-frost/60">
              <p className="flex items-center gap-2.5">
                <PinIcon className="h-4 w-4 text-signal" /> 2284 NW Spoke St, Portland, OR
              </p>
              <p className="flex items-center gap-2.5">
                <ClockIcon className="h-4 w-4 text-signal" /> Tue–Sat · 10:00–19:00
              </p>
              <p className="flex items-center gap-2.5">
                <MailIcon className="h-4 w-4 text-signal" /> hello@veloce.cycles
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.26em] text-frost/40">
              The Fleet
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FLEET_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-frost/70 transition-colors hover:text-signal">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.26em] text-frost/40">
              Support
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SUPPORT_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-frost/70 transition-colors hover:text-signal">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Dispatch */}
          <div className="lg:col-span-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.26em] text-frost/40">
              The Friday Dispatch
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-frost/55">
              One email a week: a build off the bench, one route worth riding,
              zero discounts-screaming urgency.
            </p>
            {subscribed ? (
              <p className="mt-4 flex items-center gap-2.5 border border-pine bg-pine/15 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-frost animate-rise">
                <span className="text-signal">✓</span> You're on the list. First dispatch Friday.
              </p>
            ) : (
              <form onSubmit={submit} className="mt-4">
                <div className={`flex border transition-colors ${error ? "border-signal" : "border-frost/20 focus-within:border-frost/50"}`}>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError(false);
                    }}
                    placeholder="you@example.com"
                    className="w-full bg-transparent px-4 py-3 text-sm placeholder:text-frost/30"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="group flex items-center gap-2 bg-signal px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ice transition-colors hover:bg-signal-deep"
                  >
                    <span className="hidden sm:inline">Sign up</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
                {error && (
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wide text-signal">
                    That email doesn't look right
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-frost/10 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-frost/35">
          <span>© 2026 Veloce Cycle Works</span>
          <span>Demo storefront · prices in USD</span>
          <a href="#top" className="flex items-center gap-2 text-frost/50 transition-colors hover:text-signal">
            Back to top <ArrowRight className="h-3.5 w-3.5 -rotate-90" />
          </a>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="pointer-events-none select-none overflow-hidden leading-none" aria-hidden="true">
        <p className="text-outline-faint -mb-[0.22em] text-center font-display text-[19vw] font-bold tracking-tight">
          VELOCE
        </p>
      </div>
    </footer>
  );
}
