--- src/components/Header.tsx (原始)


+++ src/components/Header.tsx (修改后)
import { useEffect, useState } from "react";
import { TICKER_ITEMS } from "../data/products";
import { CartCrate, WheelMark } from "./Icons";

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Ticker */}
      <div className="bg-ink text-frost overflow-hidden border-b border-frost/10">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex items-center shrink-0"
            >
              {TICKER_ITEMS.map((item, i) => (
                <span
                  key={i}
                  className="flex items-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] py-2 pr-2"
                >
                  <span className="px-4">{item}</span>
                  <span className="text-signal">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Sticky header */}
      <header
        className={`sticky top-0 z-40 border-b border-line bg-frost/85 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-[0_10px_30px_-18px_rgba(13,27,33,0.35)]" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 py-3.5">
          <a href="#top" className="group flex items-center gap-3">
            <WheelMark className="h-8 w-8 text-pine transition-transform duration-700 group-hover:rotate-180" />
            <span className="leading-none">
              <span className="block font-display text-lg font-bold tracking-[0.08em]">
                VELOCE
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-steel mt-1">
                Cycle Works
              </span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.22em] text-steel">
            <a href="#bikes" className="hover:text-ink transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-signal after:transition-all hover:after:w-full">
              The Fleet
            </a>
            <a href="#craft" className="hover:text-ink transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-signal after:transition-all hover:after:w-full">
              The Craft
            </a>
            <a href="#visit" className="hover:text-ink transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-signal after:transition-all hover:after:w-full">
              Visit
            </a>
          </nav>

          <button
            onClick={onOpenCart}
            className="group relative flex items-center gap-2.5 border border-ink bg-ice px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-300 hover:bg-ink hover:text-frost"
            aria-label="Open cart"
          >
            <CartCrate className="h-[18px] w-[18px]" />
            <span className="hidden sm:inline">Garage</span>
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="absolute -top-2.5 -right-2.5 grid h-6 min-w-6 place-items-center bg-signal px-1 font-mono text-[11px] font-semibold text-ice animate-pop"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>
    </>
  );
}
