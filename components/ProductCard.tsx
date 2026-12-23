"use client";

import { useState } from "react";
import { AMD, USD, type Product } from "@/lib/products";
import { asset } from "@/lib/asset";
import { useCart } from "./cart";
import { useLang } from "@/lib/i18n";
import { t } from "@/lib/copy";

type View = "front" | "back" | "worn";

export default function ProductCard({ product }: { product: Product }) {
  const [colorId, setColorId] = useState(product.colorways[0].id);
  const [size, setSize] = useState(product.sizes[0]);
  // Pinned view chosen with the toggles (touch); hover previews the back.
  const [view, setView] = useState<View>("front");
  const { add, setOpen } = useCart();
  const lang = useLang();
  const c = t(lang).card;
  const blurb = lang === "hy" && product.blurbHy ? product.blurbHy : product.blurb;
  const badge = lang === "hy" && product.badgeHy ? product.badgeHy : product.badge;

  const color = product.colorways.find((c) => c.id === colorId)!;
  const hasTurn = Boolean(color.front && color.back);
  // studio front without a back shot yet: hover reveals the on-body photo instead
  const wornHover = Boolean(product.packshot && color.front && !color.back);
  const interactive = hasTurn || wornHover;

  const addToBag = () => {
    add({ productId: product.id, colorId, size });
    setOpen(true);
  };

  const views: View[] = !product.packshot
    ? ["front", "back"]
    : color.back
      ? ["front", "back", "worn"]
      : ["front", "worn"];
  const label: Record<View, string> = product.packshot
    ? { front: c.front, back: c.back, worn: c.worn }
    : { front: "1", back: "2", worn: "" };

  return (
    <article className="card">
      <div
        className={`card__media${product.packshot ? " card__media--studio" : ""}`}
        data-view={view}
        data-turn={hasTurn ? "" : undefined}
        data-worn-hover={wornHover ? "" : undefined}
      >
        {badge && <span className="card__badge">{badge}</span>}
        {product.colorways.map((c) => {
          const active = c.id === colorId;
          const front = c.front ?? c.img;
          return (
            <div key={c.id} className={`turn${active ? " active" : ""}`} aria-hidden={!active}>
              <img
                className={`turn__face turn__face--front${product.packshot && !c.front ? " turn__face--photo" : ""}`}
                src={asset(front)}
                alt={`${product.name} in ${c.name}, front`}
                loading="lazy"
                draggable={false}
              />
              {c.back && (
                <img
                  className="turn__face turn__face--back"
                  src={asset(c.back)}
                  alt={`${product.name} in ${c.name}, back`}
                  loading="lazy"
                  draggable={false}
                />
              )}
              {product.packshot && (
                <img
                  className="turn__face turn__face--worn"
                  src={asset(c.img)}
                  alt={`${product.name} in ${c.name}, worn`}
                  loading="lazy"
                  draggable={false}
                />
              )}
            </div>
          );
        })}
        {interactive && (
          <>
            <span className="card__hint" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="14" height="14">
                <path
                  d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {hasTurn && product.packshot ? c.hoverTurn : wornHover ? c.hoverOn : c.hoverMore}
            </span>
            <div className="views" role="group" aria-label={c.chooseView}>
              {views.map((v) => (
                <button
                  key={v}
                  className={`views__btn${view === v ? " on" : ""}`}
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                >
                  {label[v]}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="card__body">
        <div>
          <h3 className="card__name">{product.name}</h3>
          <div className="card__hy">{product.hy}</div>
        </div>
        <p className="card__blurb">{blurb}</p>

        {product.colorways.length > 1 ? (
          <div className="card__row">
            <div className="swatches" role="group" aria-label={`${product.name} ${c.colors}`}>
              {product.colorways.map((c) => (
                <button
                  key={c.id}
                  className={`swatch${c.id === colorId ? " selected" : ""}`}
                  style={{ background: c.hex }}
                  onClick={() => setColorId(c.id)}
                  aria-label={c.name}
                  aria-pressed={c.id === colorId}
                  title={c.name}
                />
              ))}
            </div>
            <span className="swatch__name">{color.name}</span>
          </div>
        ) : (
          <div className="card__row">
            <span className="swatch__name" style={{ textAlign: "left" }}>
              {c.oneColor}: {color.name}
            </span>
          </div>
        )}

        <div className="sizes" role="group" aria-label={`${product.name} ${c.sizes}`}>
          {product.sizes.map((s) => (
            <button
              key={s}
              className={`size${s === size ? " selected" : ""}`}
              onClick={() => setSize(s)}
              aria-pressed={s === size}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="card__foot">
          <div className="price">
            <span className="price__amd">{AMD(product.priceAmd)}</span>
            {product.priceUsd ? (
              <span className="price__usd">{USD(product.priceUsd)} {c.inUs}</span>
            ) : null}
          </div>
          <button className="add" onClick={addToBag}>
            {c.add}
          </button>
        </div>
      </div>
    </article>
  );
}
