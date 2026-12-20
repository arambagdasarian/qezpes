"use client";

import { useState } from "react";
import { AMD, WINTER_COLORS, WINTER_PIECES } from "@/lib/products";
import { asset } from "@/lib/asset";
import { useCart } from "./cart";
import Reveal from "./Reveal";

const PHOTOS: Record<string, number> = { cherry: 4, papaya: 4, cloud: 4, earlgrey: 5, espresso: 4 };

export default function WinterSets() {
  const [colorId, setColorId] = useState(WINTER_COLORS[0].id);
  const [pieceId, setPieceId] = useState<string>(WINTER_PIECES[0].id);
  const [size, setSize] = useState("M");
  const [view, setView] = useState<"front" | "back" | "pants" | number>("front");
  const { add, setOpen } = useCart();

  const color = WINTER_COLORS.find((c) => c.id === colorId)!;
  const piece = WINTER_PIECES.find((p) => p.id === pieceId)!;
  const photos = Array.from({ length: PHOTOS[color.id] }, (_, i) => `/img/sets/${color.id}-${i + 1}.jpg`);

  const pick = (id: string) => {
    setColorId(id);
    setView("front");
  };

  const addToBag = () => {
    add({ productId: pieceId, colorId, size });
    setOpen(true);
  };

  return (
    <section
      className="winter"
      id="winter"
      style={{ "--set": color.hex } as React.CSSProperties}
    >
      <div className="wrap winter__grid">
        <Reveal className="winter__stage">
          <div
            className={`winter__media${typeof view === "number" ? "" : " winter__media--studio"}`}
          >
            <span className="card__badge">New</span>
            {WINTER_COLORS.map((c) => {
              const on = c.id === colorId;
              return (
                <div key={c.id} className={`winter__layer${on ? " on" : ""}`} aria-hidden={!on}>
                  <img
                    className={`winter__shot${view === "front" ? " on" : ""}`}
                    src={asset(c.front!)}
                    alt={`QezPes Winter Set ${c.top.toLowerCase()} in ${c.name}`}
                  />
                  <img
                    className={`winter__shot${view === "back" ? " on" : ""}`}
                    src={asset(c.topBack)}
                    alt={`QezPes Winter Set ${c.top.toLowerCase()} in ${c.name}, back`}
                    loading="lazy"
                  />
                  <img
                    className={`winter__shot${view === "pants" ? " on" : ""}`}
                    src={asset(c.pants)}
                    alt={`QezPes Winter Set sweatpants in ${c.name}`}
                    loading="lazy"
                  />
                  <img className="winter__worn" src={asset(c.img)} alt={`${c.name} set, worn`} loading="lazy" />
                </div>
              );
            })}
            {typeof view === "number" && (
              <img key={photos[view]} className="winter__photo" src={asset(photos[view])} alt={`${color.name} set, worn`} />
            )}
            {typeof view !== "number" && (
              <span className="card__hint" aria-hidden="true">hover to see it on</span>
            )}
          </div>
          <div className="winter__thumbs" role="group" aria-label="Views">
            <button className={view === "front" ? "on" : ""} onClick={() => setView("front")}>
              <img src={asset(color.front!)} alt="" />
              <span>{color.top}</span>
            </button>
            <button className={view === "back" ? "on" : ""} onClick={() => setView("back")}>
              <img src={asset(color.topBack)} alt="" />
              <span>Back</span>
            </button>
            <button className={view === "pants" ? "on" : ""} onClick={() => setView("pants")}>
              <img src={asset(color.pants)} alt="" />
              <span>Pants</span>
            </button>
            {photos.map((p, i) => (
              <button key={p} className={view === i ? "on" : ""} onClick={() => setView(i)}>
                <img src={asset(p)} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="winter__info" delay={0.1}>
          <span className="section__kicker">Նոր · QezPes Winter Sets</span>
          <h2 className="winter__title">
            The softest thing <em>we&rsquo;ve ever made.</em>
          </h2>
          <p className="winter__lead">
            Soft fleece hoodies, half-zips and wide-leg sweatpants with a piped seam down every
            sleeve and leg — wear them together or apart.
          </p>

          <div className="winter__colors" role="group" aria-label="Set colors">
            {WINTER_COLORS.map((c) => (
              <button
                key={c.id}
                className={`winter__color${c.id === colorId ? " on" : ""}`}
                onClick={() => pick(c.id)}
                aria-pressed={c.id === colorId}
              >
                <span className={`winter__dot${c.ringed ? " ringed" : ""}`} style={{ background: c.hex }} />
                {c.name}
              </button>
            ))}
          </div>
          <p className="winter__meta">
            {color.emoji} {color.name}: {color.top.toLowerCase()} + sweatpants, {color.piping}
          </p>

          <div className="winter__pieces" role="group" aria-label="What you're buying">
            {WINTER_PIECES.map((p) => (
              <button
                key={p.id}
                className={`winter__piece${p.id === pieceId ? " on" : ""}`}
                onClick={() => setPieceId(p.id)}
                aria-pressed={p.id === pieceId}
              >
                <span className="winter__piece-name">{p.id === "winter-top" ? color.top : p.label}</span>
                <span className="winter__piece-note">{p.id === "winter-top" ? "on its own" : p.note}</span>
                <span className="winter__piece-price">{AMD(p.priceAmd)}</span>
              </button>
            ))}
          </div>

          <div className="winter__row">
            <div className="sizes" role="group" aria-label="Size">
              {["S", "M", "L"].map((s) => (
                <button key={s} className={`size${s === size ? " selected" : ""}`} onClick={() => setSize(s)} aria-pressed={s === size}>
                  {s}
                </button>
              ))}
            </div>
            <span className="winter__fit">Fit: regular to oversized</span>
          </div>

          <div className="winter__buy">
            <span className="winter__price">{AMD(piece.priceAmd)}</span>
            <button className="btn btn--primary" onClick={addToBag}>
              Add {piece.id === "winter-set" ? "the set" : color.top === "Hoodie" && piece.id === "winter-top" ? "the hoodie" : piece.id === "winter-top" ? "the half-zip" : "the sweatpants"} to bag
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
