--- src/components/ProductCard.tsx (原始)


+++ src/components/ProductCard.tsx (修改后)
import { formatUSD, type Product } from "../data/products";
import { Reveal } from "../hooks/useReveal";
import {
  CheckIcon,
  CogIcon,
  FrameIcon,
  PlusIcon,
  ScaleIcon,
  StarIcon,
} from "./Icons";

interface ProductCardProps {
  product: Product;
  index: number;
  justAdded: boolean;
  onOpen: (p: Product) => void;
  onAdd: (p: Product) => void;
}

export default function ProductCard({
  product,
  index,
  justAdded,
  onOpen,
  onAdd,
}: ProductCardProps) {
  const p = product;

  return (
    <Reveal delay={(index % 3) * 90}>
      <article
        onClick={() => onOpen(p)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(p);
          }
        }}
        tabIndex={0}
        className="group cursor-pointer border border-line bg-ice transition-all duration-300 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[10px_10px_0_rgba(14,79,82,0.10)] focus-visible:outline-2 focus-visible:outline-signal"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#eef2f3]">
          <img
            src={p.image}
            alt={`${p.name} — ${p.tagline}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute left-3 top-3 bg-ink/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-frost">
            Nº {p.no} — {p.category}
          </div>
          {p.badge && (
            <div className="absolute right-3 top-3 bg-signal px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ice">
              {p.badge}
            </div>
          )}
          {p.compareAt && (
            <div className="absolute bottom-3 left-3 bg-pine px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-frost">
              Save {formatUSD(p.compareAt - p.price)}
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute bottom-3 right-3 translate-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-frost opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Full specs →
          </span>
        </div>

        {/* Body */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-pine">
              {p.name}
            </h3>
            <span className="flex items-center gap-1 font-mono text-[11px] text-steel">
              <StarIcon className="h-3 w-3 text-signal" />
              {p.rating}
            </span>
          </div>
          <p className="mt-1 text-sm text-steel">{p.tagline}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {[
              { icon: ScaleIcon, v: p.weight },
              { icon: CogIcon, v: p.drivetrain },
              { icon: FrameIcon, v: p.material },
            ].map(({ icon: Icon, v }, i) => (
              <span
                key={i}
                className="flex items-center gap-1.5 border border-line bg-frost px-2 py-1 font-mono text-[10.5px] uppercase tracking-wide text-steel"
              >
                <Icon className="h-3.5 w-3.5 text-pine" />
                {v}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
            <div className="leading-none">
              <span className="font-display text-xl font-bold">
                {formatUSD(p.price)}
              </span>
              {p.compareAt && (
                <span className="ml-2 font-mono text-[11px] text-steel line-through">
                  {formatUSD(p.compareAt)}
                </span>
              )}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAdd(p);
              }}
              aria-label={`Add ${p.name} to cart`}
              className={`flex items-center gap-2 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ${
                justAdded
                  ? "border-pine bg-pine text-frost"
                  : "border-ink bg-transparent text-ink hover:bg-ink hover:text-frost active:scale-95"
              }`}
            >
              {justAdded ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5" /> Added
                </>
              ) : (
                <>
                  <PlusIcon className="h-3.5 w-3.5" /> Add
                </>
              )}
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
