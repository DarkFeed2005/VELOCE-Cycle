--- src/components/CartDrawer.tsx (原始)


+++ src/components/CartDrawer.tsx (修改后)
import { useEffect, useMemo, useRef, useState } from "react";
import {
  FLAT_SHIPPING,
  FREE_SHIPPING_THRESHOLD,
  formatUSD,
  PRODUCTS,
  type Product,
} from "../data/products";
import {
  ArrowLeft,
  ArrowRight,
  CartCrate,
  CheckIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  WheelMark,
} from "./Icons";

export interface CartLine {
  key: string;
  productId: string;
  size: string;
  qty: number;
}

type Step = "cart" | "details" | "processing" | "success";

interface CartDrawerProps {
  open: boolean;
  lines: CartLine[];
  onClose: () => void;
  onUpdateQty: (key: string, qty: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
  onBrowse: () => void;
}

const PROCESSING_MSGS = [
  "Torquing every bolt to spec…",
  "Lacing the last spokes…",
  "Wiping down the finish…",
  "Stamping your frame number…",
];

interface FormState {
  email: string;
  name: string;
  address: string;
  city: string;
  zip: string;
  card: string;
  expiry: string;
  cvc: string;
}

const EMPTY_FORM: FormState = {
  email: "",
  name: "",
  address: "",
  city: "",
  zip: "",
  card: "",
  expiry: "",
  cvc: "",
};

export default function CartDrawer({
  open,
  lines,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
  onBrowse,
}: CartDrawerProps) {
  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [msgIdx, setMsgIdx] = useState(0);
  const [orderNo, setOrderNo] = useState("");
  const [receipt, setReceipt] = useState<{ lines: CartLine[]; total: number; shipping: number } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const products = useMemo(() => {
    const map = new Map(PRODUCTS.map((p) => [p.id, p]));
    return lines
      .map((l) => ({ line: l, product: map.get(l.productId) as Product }))
      .filter((x) => x.product);
  }, [lines]);

  const subtotal = products.reduce((s, x) => s + x.product.price * x.line.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const total = subtotal + shipping;
  const itemCount = lines.reduce((s, l) => s + l.qty, 0);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && step !== "processing") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step, onClose]);

  useEffect(() => {
    if (step !== "processing") return;
    const iv = setInterval(() => setMsgIdx((i) => (i + 1) % PROCESSING_MSGS.length), 700);
    timerRef.current = setTimeout(() => {
      setOrderNo(`VC-${Math.floor(10000 + Math.random() * 89999)}`);
      setReceipt({ lines, total, shipping });
      onClear();
      setStep("success");
    }, 2400);
    return () => {
      clearInterval(iv);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value;
    if (k === "card") {
      v = v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
    } else if (k === "expiry") {
      v = v.replace(/\D/g, "").slice(0, 4);
      if (v.length > 2) v = `${v.slice(0, 2)}/${v.slice(2)}`;
    } else if (k === "cvc") {
      v = v.replace(/\D/g, "").slice(0, 4);
    } else if (k === "zip") {
      v = v.replace(/[^\d-]/g, "").slice(0, 10);
    }
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er: Partial<Record<keyof FormState, string>> = {};
    if (!/\S+@\S+\.\S+/.test(form.email)) er.email = "Enter a valid email";
    if (form.name.trim().length < 2) er.name = "Name required";
    if (form.address.trim().length < 5) er.address = "Address required";
    if (!form.city.trim()) er.city = "City required";
    if (form.zip.trim().length < 3) er.zip = "ZIP required";
    if (form.card.replace(/\s/g, "").length !== 16) er.card = "16-digit card number";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) er.expiry = "MM/YY";
    if (form.cvc.length < 3) er.cvc = "3–4 digits";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const placeOrder = () => {
    if (!validate()) return;
    setStep("processing");
  };

  const field = (
    k: keyof FormState,
    label: string,
    placeholder: string,
    type = "text",
    className = "",
  ) => (
    <div className={className}>
      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
        {label}
      </label>
      <input
        type={type}
        value={form[k]}
        onChange={set(k)}
        placeholder={placeholder}
        inputMode={k === "card" || k === "cvc" || k === "zip" ? "numeric" : undefined}
        className={`mt-1.5 w-full border bg-ice px-3.5 py-2.5 text-sm transition-all placeholder:text-steel/50 ${
          errors[k]
            ? "border-signal ring-2 ring-signal/15"
            : "border-line focus:border-pine focus:ring-2 focus:ring-pine/15"
        }`}
      />
      {errors[k] && (
        <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-signal">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-[2px] animate-fade" onClick={step !== "processing" ? onClose : undefined} />

      <aside className="absolute inset-y-0 right-0 flex w-full max-w-[460px] animate-slide-in flex-col border-l border-ink/15 bg-frost shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line bg-ice px-5 py-4">
          <div className="flex items-center gap-3">
            <WheelMark className="h-6 w-6 text-pine" />
            <h2 className="font-display text-base font-bold tracking-tight">
              {step === "cart" && (
                <>
                  Your Garage{" "}
                  <span className="font-mono text-[11px] font-normal text-steel">
                    · {itemCount} {itemCount === 1 ? "bike" : "bikes"}
                  </span>
                </>
              )}
              {step === "details" && "Checkout"}
              {step === "processing" && "Final assembly"}
              {step === "success" && "Order confirmed"}
            </h2>
          </div>
          {step !== "processing" && (
            <button
              onClick={onClose}
              aria-label="Close cart"
              className="border border-line bg-ice p-2 text-ink transition-all hover:bg-ink hover:text-frost"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* STEP: CART */}
        {step === "cart" && (
          <>
            {products.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <CartCrate className="h-12 w-12 text-steel/40" />
                <h3 className="mt-5 font-display text-xl font-semibold">
                  Your garage is empty.
                </h3>
                <p className="mt-2 text-sm text-steel">
                  Six machines are waiting out there. One of them has your name
                  on the top tube.
                </p>
                <button
                  onClick={onBrowse}
                  className="group mt-6 flex items-center gap-3 bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-frost transition-colors hover:bg-pine"
                >
                  Browse the six
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            ) : (
              <>
                {/* Free shipping meter */}
                <div className="border-b border-line bg-ice px-5 py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    {shipping === 0 ? (
                      <span className="text-pine font-semibold">
                        ✓ Free white-glove shipping unlocked
                      </span>
                    ) : (
                      <>
                        <span className="text-signal font-semibold">
                          {formatUSD(FREE_SHIPPING_THRESHOLD - subtotal)}
                        </span>{" "}
                        away from free white-glove shipping
                      </>
                    )}
                  </p>
                  <div className="mt-2 h-1 w-full bg-line">
                    <div
                      className={`h-full transition-all duration-700 ease-out ${shipping === 0 ? "bg-pine" : "bg-signal"}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Lines */}
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  <ul className="space-y-4">
                    {products.map(({ line, product }) => (
                      <li
                        key={line.key}
                        className="group flex gap-3.5 border border-line bg-ice p-3 transition-colors hover:border-ink/30"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-20 w-24 shrink-0 border border-line object-cover"
                        />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display text-sm font-semibold leading-tight">
                                {product.name}
                              </p>
                              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                                Size {line.size} · {formatUSD(product.price)}
                              </p>
                            </div>
                            <button
                              onClick={() => onRemove(line.key)}
                              aria-label={`Remove ${product.name}`}
                              className="p-1.5 text-steel transition-colors hover:text-signal"
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center border border-line">
                              <button
                                onClick={() => onUpdateQty(line.key, line.qty - 1)}
                                aria-label="Decrease quantity"
                                className="p-2 transition-colors hover:bg-ink hover:text-frost active:scale-90"
                              >
                                <MinusIcon className="h-3 w-3" />
                              </button>
                              <span key={line.qty} className="w-8 text-center font-mono text-xs font-semibold animate-pop">
                                {line.qty}
                              </span>
                              <button
                                onClick={() => onUpdateQty(line.key, line.qty + 1)}
                                aria-label="Increase quantity"
                                className="p-2 transition-colors hover:bg-ink hover:text-frost active:scale-90"
                              >
                                <PlusIcon className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-display text-sm font-bold">
                              {formatUSD(product.price * line.qty)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Summary */}
                <div className="border-t border-line bg-ice px-5 py-5">
                  <dl className="space-y-2 font-mono text-[12px]">
                    <div className="flex justify-between text-steel">
                      <dt className="uppercase tracking-[0.16em]">Subtotal</dt>
                      <dd className="text-ink">{formatUSD(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between text-steel">
                      <dt className="uppercase tracking-[0.16em]">Shipping</dt>
                      <dd className={shipping === 0 ? "font-semibold text-pine" : "text-ink"}>
                        {shipping === 0 ? "FREE" : formatUSD(shipping)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-line pt-3">
                      <dt className="font-display text-base font-bold text-ink">Total</dt>
                      <dd className="font-display text-base font-bold">{formatUSD(total)}</dd>
                    </div>
                  </dl>
                  <button
                    onClick={() => setStep("details")}
                    className="group mt-4 flex w-full items-center justify-center gap-3 bg-ink py-4 font-mono text-[12px] uppercase tracking-[0.2em] text-frost transition-colors hover:bg-pine"
                  >
                    Proceed to checkout
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                  </button>
                  <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-steel/70">
                    Demo checkout · no real payment
                  </p>
                </div>
              </>
            )}
          </>
        )}

        {/* STEP: DETAILS */}
        {step === "details" && (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <button
                onClick={() => setStep("cart")}
                className="mb-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-steel transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to garage
              </button>

              <div className="space-y-6">
                <section>
                  <h3 className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-pine">
                    <span className="grid h-5 w-5 place-items-center bg-pine text-[10px] font-semibold text-frost">1</span>
                    Contact
                  </h3>
                  {field("email", "Email", "rider@example.com", "email")}
                </section>

                <section>
                  <h3 className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-pine">
                    <span className="grid h-5 w-5 place-items-center bg-pine text-[10px] font-semibold text-frost">2</span>
                    Ship to
                  </h3>
                  <div className="space-y-3.5">
                    {field("name", "Full name", "Frankie Merckx")}
                    {field("address", "Street address", "2284 Spoke Street")}
                    <div className="grid grid-cols-2 gap-3.5">
                      {field("city", "City", "Portland")}
                      {field("zip", "ZIP", "97209")}
                    </div>
                  </div>
                </section>

                <section>
                  <h3 className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-pine">
                    <span className="grid h-5 w-5 place-items-center bg-pine text-[10px] font-semibold text-frost">3</span>
                    Payment
                  </h3>
                  <div className="space-y-3.5">
                    {field("card", "Card number", "4242 4242 4242 4242")}
                    <div className="grid grid-cols-2 gap-3.5">
                      {field("expiry", "Expiry", "MM/YY")}
                      {field("cvc", "CVC", "123")}
                    </div>
                  </div>
                </section>
              </div>
            </div>

            <div className="border-t border-line bg-ice px-5 py-5">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
                <span>{itemCount} {itemCount === 1 ? "bike" : "bikes"} + shipping</span>
                <span className="font-display text-base font-bold text-ink">{formatUSD(total)}</span>
              </div>
              <button
                onClick={placeOrder}
                className="w-full bg-signal py-4 font-mono text-[12px] font-semibold uppercase tracking-[0.2em] text-ice transition-all duration-300 hover:bg-signal-deep active:scale-[0.99]"
              >
                Place order · {formatUSD(total)}
              </button>
              <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-steel/70">
                Demo checkout · nothing is charged
              </p>
            </div>
          </>
        )}

        {/* STEP: PROCESSING */}
        {step === "processing" && (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <WheelMark className="h-16 w-16 text-pine animate-wheel" />
            <p key={msgIdx} className="mt-6 animate-fade font-display text-lg font-semibold">
              {PROCESSING_MSGS[msgIdx]}
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
              One moment, rider
            </p>
          </div>
        )}

        {/* STEP: SUCCESS */}
        {step === "success" && receipt && (
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-8">
            <div className="flex flex-col items-center text-center">
              <div className="relative grid h-20 w-20 place-items-center rounded-full bg-pine text-frost animate-pop">
                <CheckIcon className="h-9 w-9" strokeWidth={2.2} />
                <WheelMark className="absolute inset-0 h-full w-full animate-spin-slower text-frost/20" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
                Ride on.
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-steel">
                Your build ticket is confirmed. We'll email fit-session options
                and tracking within the hour.
              </p>
              <p className="mt-4 border border-line bg-ice px-4 py-2 font-mono text-[12px] uppercase tracking-[0.2em] text-pine">
                Order {orderNo}
              </p>
            </div>

            <div className="mt-8 border border-line bg-ice">
              {receipt.lines.map((l) => {
                const prod = PRODUCTS.find((p) => p.id === l.productId);
                if (!prod) return null;
                return (
                  <div key={l.key} className="flex items-center justify-between border-b border-line px-4 py-3 text-sm">
                    <span className="font-mono text-[11px] uppercase tracking-wide text-steel">
                      {l.qty} × {prod.name} · {l.size}
                    </span>
                    <span className="font-display text-sm font-semibold">
                      {formatUSD(prod.price * l.qty)}
                    </span>
                  </div>
                );
              })}
              <div className="flex items-center justify-between px-4 py-3 font-mono text-[11px] uppercase tracking-wide text-steel">
                <span>Shipping</span>
                <span className={receipt.shipping === 0 ? "font-semibold text-pine" : ""}>
                  {receipt.shipping === 0 ? "FREE" : formatUSD(receipt.shipping)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-line px-4 py-3.5">
                <span className="font-display text-sm font-bold">Paid</span>
                <span className="font-display text-base font-bold text-pine">
                  {formatUSD(receipt.total)}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                setStep("cart");
              }}
              className="group mt-6 flex items-center justify-center gap-3 bg-ink py-4 font-mono text-[12px] uppercase tracking-[0.2em] text-frost transition-colors hover:bg-pine"
            >
              Back to the fleet
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
