--- src/components/ProductModal.tsx (原始)


+++ src/components/ProductModal.tsx (修改后)
import { useEffect, useState } from "react";
import { formatUSD, type Product } from "../data/products";
import {
  CloseIcon,
  MinusIcon,
  PlusIcon,
  StarIcon,
  CheckIcon,
} from "./Icons";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAdd: (p: Product, size: string, qty: number) => void;
}

export default function ProductModal({ product, onClose, onAdd }: ProductModalProps) {
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setSize(product.sizes[Math.floor(product.sizes.length / 2)]);
      setQty(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;
  const p = product;
  const sizeLabel = p.category === "E-Mobility" ? "Size" : "Frame size · cm";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${p.name} details`}
    >
      <div
        className="absolute inset-0 bg-ink/65 backdrop-blur-[2px] animate-fade"
        onClick={onClose}
      />

      <div className="relative grid max-h-[94vh] w-full max-w-5xl animate-rise overflow-y-auto border border-ink/15 bg-ice md:grid-cols-2">
        <button
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-3 top-3 z-20 border border-line bg-ice p-2.5 text-ink transition-all duration-200 hover:bg-ink hover:text-frost"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        {/* Image side */}
        <div className="relative bg-[#eef2f3]">
          <img
            src={p.image}
            alt={p.name}
            className="aspect-[4/3] h-full w-full object-cover md:sticky md:top-0"
          />
          <div className="absolute left-3 top-3 bg-ink/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-frost">
            Nº {p.no} — {p.category}
          </div>
          {p.badge && (
            <div className="absolute bottom-3 left-3 bg-signal px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ice">
              {p.badge}
            </div>
          )}
        </div>

        {/* Details side */}
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em]">
            <span className="bg-pine px-2 py-1 text-frost">{p.category}</span>
            <span className="text-steel">Build Nº {p.no}</span>
          </div>

          <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {p.name}
          </h2>
          <p className="mt-1.5 text-sm text-steel">{p.tagline}</p>

          <div className="mt-3 flex items-center gap-2 font-mono text-[11px] text-steel">
            <span className="flex items-center gap-1">
              <StarIcon className="h-3.5 w-3.5 text-signal" />
              <span className="text-ink font-semibold">{p.rating}</span>
            </span>
            · {p.reviews} verified rider reviews
          </div>

          <div className="mt-5 flex items-baseline gap-3 border-y border-line py-4">
            <span className="font-display text-3xl font-bold">
              {formatUSD(p.price)}
            </span>
            {p.compareAt && (
              <>
                <span className="font-mono text-sm text-steel line-through">
                  {formatUSD(p.compareAt)}
                </span>
                <span className="bg-pine px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-frost">
                  Save {formatUSD(p.compareAt - p.price)}
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-[14px] leading-relaxed text-ink/80">
            {p.description}
          </p>

          {/* Size selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">
                {sizeLabel}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-pine">
                Selected · {size}
              </p>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-11 border px-3 py-2.5 font-mono text-[12px] transition-all duration-200 ${
                    size === s
                      ? "border-pine bg-pine text-frost shadow-[3px_3px_0_rgba(232,98,44,0.45)]"
                      : "border-line bg-ice text-ink hover:border-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Qty + add */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center border border-ink">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3.5 transition-colors hover:bg-ink hover:text-frost active:scale-90"
              >
                <MinusIcon className="h-3.5 w-3.5" />
              </button>
              <span
                key={qty}
                className="w-12 text-center font-mono text-sm font-semibold animate-pop"
              >
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => Math.min(9, q + 1))}
                aria-label="Increase quantity"
                className="p-3.5 transition-colors hover:bg-ink hover:text-frost active:scale-90"
              >
                <PlusIcon className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              onClick={() => onAdd(p, size, qty)}
              className="group flex flex-1 items-center justify-center gap-3 bg-ink px-6 py-3.5 font-mono text-[12px] uppercase tracking-[0.18em] text-frost transition-all duration-300 hover:bg-pine active:scale-[0.98]"
            >
              <span>Add to garage</span>
              <span className="font-semibold text-signal transition-colors group-hover:text-frost">
                {formatUSD(p.price * qty)}
              </span>
            </button>
          </div>

          <ul className="mt-5 space-y-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
            <li className="flex items-center gap-2">
              <CheckIcon className="h-3.5 w-3.5 text-pine" /> Ships 95% assembled in 48h
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon className="h-3.5 w-3.5 text-pine" /> Lifetime frame service included
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon className="h-3.5 w-3.5 text-pine" /> 90-min pro fit, dialed to you
            </li>
          </ul>

          {/* Spec table */}
          <div className="mt-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-steel">
              Full specification
            </p>
            <dl className="mt-3">
              {p.specs.map((s) => (
                <div
                  key={s.label}
                  className="grid grid-cols-[105px_1fr] gap-4 border-t border-line py-2.5 transition-colors hover:bg-frost"
                >
                  <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    {s.label}
                  </dt>
                  <dd className="text-[13px] text-ink/85">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
