"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AMD, USD, PRODUCTS } from "@/lib/products";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/i18n";
import { t } from "@/lib/copy";
import { localePath } from "@/lib/lang";
import { BUSINESS, DELIVERY_AMD } from "@/lib/site";
import PayLogos from "./PayLogos";

export type CartLine = {
  productId: string;
  colorId: string;
  size: string;
  qty: number;
};

type CartCtx = {
  lines: CartLine[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (line: Omit<CartLine, "qty">) => void;
  setQty: (i: number, qty: number) => void;
  remove: (i: number) => void;
  toast: string | null;
};

const Ctx = createContext<CartCtx | null>(null);

export const useCart = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart outside provider");
  return ctx;
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const lang = useLang();
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("qezpes-cart");
      if (saved) setLines(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("qezpes-cart", JSON.stringify(lines));
    } catch {}
  }, [lines]);

  const add = useCallback((line: Omit<CartLine, "qty">) => {
    setLines((prev) => {
      const i = prev.findIndex(
        (l) =>
          l.productId === line.productId &&
          l.colorId === line.colorId &&
          l.size === line.size
      );
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + 1 };
        return next;
      }
      return [...prev, { ...line, qty: 1 }];
    });
    const p = PRODUCTS.find((p) => p.id === line.productId);
    setToast(t(lang).cart.added(p?.name ?? "QezPes"));
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }, [lang]);

  const setQty = useCallback((i: number, qty: number) => {
    setLines((prev) => {
      if (qty <= 0) return prev.filter((_, idx) => idx !== i);
      const next = [...prev];
      next[i] = { ...next[i], qty };
      return next;
    });
  }, []);

  const remove = useCallback((i: number) => {
    setLines((prev) => prev.filter((_, idx) => idx !== i));
  }, []);

  const count = useMemo(() => lines.reduce((s, l) => s + l.qty, 0), [lines]);

  return (
    <Ctx.Provider value={{ lines, count, open, setOpen, add, setQty, remove, toast }}>
      {children}
    </Ctx.Provider>
  );
}

export function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, toast } = useCart();
  const [copied, setCopied] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [nudge, setNudge] = useState(false);
  const lang = useLang();
  const c = t(lang).cart;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const detailed = lines
    .map((l) => {
      const product = PRODUCTS.find((p) => p.id === l.productId);
      const color = product?.colorways.find((c) => c.id === l.colorId);
      return product && color ? { ...l, product, color } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const itemsAmd = detailed.reduce((s, l) => s + l.product.priceAmd * l.qty, 0);
  const totalAmd = itemsAmd > 0 ? itemsAmd + DELIVERY_AMD : 0;
  const totalUsd = detailed.reduce((s, l) => s + (l.product.priceUsd ?? 0) * l.qty, 0);
  const usdKnown = detailed.every((l) => l.product.priceUsd);

  // Card payments arrive with the Ameriabank vPOS integration; until then,
  // orders go through Instagram DM with the bag contents pre-copied.
  const orderText = () => {
    const summary = detailed
      .map((l) => `• ${l.product.name} — ${l.color.name} / ${l.size} × ${l.qty}`)
      .join("\n");
    return `${c.dmHello}\n${summary}\n${c.shipping}: ${AMD(DELIVERY_AMD)}\n${c.dmTotal}: ${AMD(totalAmd)}${usdKnown ? ` (${USD(totalUsd)})` : ""}`;
  };
  const ready = () => {
    if (agreed) return true;
    setNudge(true);
    return false;
  };
  const orderViaDM = async () => {
    if (!ready()) return;
    try {
      await navigator.clipboard.writeText(orderText());
      setCopied(true);
    } catch {}
    window.open("https://ig.me/m/qezpes", "_blank", "noopener");
  };
  const orderByEmail = () => {
    if (!ready()) return;
    window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(c.emailSubject)}&body=${encodeURIComponent(orderText())}`;
  };
  const page = (slug: string) => localePath(lang, `/${slug}`);

  return (
    <>
      <div
        className={`cart-backdrop${open ? " open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside className={`cart${open ? " open" : ""}`} aria-label={c.title} aria-hidden={!open}>
        <div className="cart__head">
          <span className="cart__title">{c.title}</span>
          <button className="cart__close" onClick={() => setOpen(false)} aria-label={c.close}>
            ✕
          </button>
        </div>

        <div className="cart__items">
          {detailed.length === 0 && (
            <p className="cart__empty">
              {c.emptyA}
              <br />
              {c.emptyB}
            </p>
          )}
          {detailed.map((l, i) => (
            <div className="cart-item" key={`${l.productId}-${l.colorId}-${l.size}`}>
              <img
                src={asset(l.product.packshot && l.color.front ? l.color.front : l.color.img)}
                className={l.product.packshot ? "studio" : undefined}
                alt={`${l.product.name} in ${l.color.name}`}
              />
              <div>
                <div className="cart-item__name">{l.product.name}</div>
                <div className="cart-item__meta">
                  {l.color.name} · {l.size}
                </div>
                <div className="qty">
                  <button onClick={() => setQty(i, l.qty - 1)} aria-label={c.dec}>
                    −
                  </button>
                  <span>{l.qty}</span>
                  <button onClick={() => setQty(i, l.qty + 1)} aria-label={c.inc}>
                    +
                  </button>
                </div>
              </div>
              <div>
                <div className="cart-item__price">{AMD(l.product.priceAmd * l.qty)}</div>
                <button className="cart-item__remove" onClick={() => remove(i)}>
                  {c.remove}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart__foot">
          {copied && (
            <div className="cart__error" role="status">
              {c.copied}
            </div>
          )}
          <div className="cart__line">
            <span>{c.subtotal}</span>
            <span>{AMD(itemsAmd)}</span>
          </div>
          <div className="cart__line">
            <span>{c.shipping}</span>
            <span>{AMD(DELIVERY_AMD)}</span>
          </div>
          <div className="cart__total">
            <span>
              {c.total}
              {usdKnown && totalUsd > 0 && (
                <small>
                  {USD(totalUsd)} {c.inUs}
                </small>
              )}
            </span>
            <span>{AMD(totalAmd)}</span>
          </div>
          <label className={`cart__agree${nudge && !agreed ? " nudge" : ""}`}>
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                setNudge(false);
              }}
            />
            <span>
              {c.agreeA}
              <Link href={page("terms")}>{c.terms}</Link>
              {c.agreeB}
              <Link href={page("delivery")}>{c.delivery}</Link>
              {c.agreeC}
              <Link href={page("returns")}>{c.returns}</Link>
              {c.agreeD}
            </span>
          </label>
          {nudge && !agreed && (
            <div className="cart__error" role="alert">
              {c.agreeNeeded}
            </div>
          )}
          <div className="cart__actions">
            <button
              className="btn btn--primary cart__checkout"
              onClick={orderViaDM}
              disabled={detailed.length === 0}
            >
              {c.orderDm}
            </button>
            <button
              className="btn cart__email"
              onClick={orderByEmail}
              disabled={detailed.length === 0}
            >
              {c.orderEmail}
            </button>
          </div>
          <p className="cart__hint">{c.hint}</p>
          <PayLogos className="cart__pay" />
        </div>
      </aside>
      <div className={`toast${toast ? " show" : ""}`} role="status">
        {toast}
      </div>
    </>
  );
}
