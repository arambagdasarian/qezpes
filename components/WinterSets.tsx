"use client";

import { useState } from "react";
import { AMD, USD, WINTER_COLORS, WINTER_PIECES } from "@/lib/products";
import { asset } from "@/lib/asset";
import { useCart } from "./cart";
import Reveal from "./Reveal";
import { useLang } from "@/lib/i18n";
import { t } from "@/lib/copy";

const PHOTOS: Record<string, number> = { cherry: 4, papaya: 4, cloud: 4, earlgrey: 5, espresso: 4 };

export default function WinterSets() {
  const [colorId, setColorId] = useState(WINTER_COLORS[0].id);
  const [pieceId, setPieceId] = useState<string>(WINTER_PIECES[0].id);
  const [size, setSize] = useState("M");
  const [view, setView] = useState<"front" | "back" | "pants" | number>("front");
  const { add, setOpen } = useCart();
  const c = t(useLang()).winter;

  const color = WINTER_COLORS.find((c) => c.id === colorId)!;
  const piece = WINTER_PIECES.find((p) => p.id === pieceId)!;
  const topName = c.top[color.top] ?? color.top;
  const pieceText = (id: string) =>
    id === "winter-set"
      ? { name: c.fullSet, note: c.fullNote }
      : id === "winter-top"
        ? { name: topName, note: c.topNote }
        : { name: c.pantsLabel, note: c.pantsNote };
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
            <span className="card__badge">{c.badge}</span>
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
              <img key={photos[view]} className="winter__photo" src={asset(photos[view])} alt={`${color.name} — ${c.worn}`} />
            )}
            {typeof view !== "number" && (
              <span className="card__hint" aria-hidden="true">{c.hover}</span>
            )}
          </div>
          <div className="winter__thumbs" role="group" aria-label={c.views}>
            <button className={view === "front" ? "on" : ""} onClick={() => setView("front")}>
              <img src={asset(color.front!)} alt="" />
              <span>{topName}</span>
            </button>
            <button className={view === "back" ? "on" : ""} onClick={() => setView("back")}>
              <img src={asset(color.topBack)} alt="" />
              <span>{c.back}</span>
            </button>
            <button className={view === "pants" ? "on" : ""} onClick={() => setView("pants")}>
              <img src={asset(color.pants)} alt="" />
              <span>{c.pants}</span>
            </button>
            {photos.map((p, i) => (
              <button key={p} className={view === i ? "on" : ""} onClick={() => setView(i)}>
                <img src={asset(p)} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="winter__info" delay={0.1}>
          <span className="section__kicker">{c.kicker}</span>
          <h2 className="winter__title">
            {c.titleA}
            <em>{c.titleEm}</em>
          </h2>
          <p className="winter__lead">
            {c.lead}
          </p>

          <div className="winter__colors" role="group" aria-label={c.setColors}>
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
            {color.emoji} {c.meta(color.name, topName, c.piping(color.piping))}
          </p>

          <div className="winter__pieces" role="group" aria-label={c.pieces}>
            {WINTER_PIECES.map((p) => (
              <button
                key={p.id}
                className={`winter__piece${p.id === pieceId ? " on" : ""}`}
                onClick={() => setPieceId(p.id)}
                aria-pressed={p.id === pieceId}
              >
                <span className="winter__piece-name">{pieceText(p.id).name}</span>
                <span className="winter__piece-note">{pieceText(p.id).note}</span>
                <span className="winter__piece-price">{AMD(p.priceAmd)}</span>
              </button>
            ))}
          </div>

          <div className="winter__row">
            <div className="sizes" role="group" aria-label={c.size}>
              {["S", "M", "L"].map((s) => (
                <button key={s} className={`size${s === size ? " selected" : ""}`} onClick={() => setSize(s)} aria-pressed={s === size}>
                  {s}
                </button>
              ))}
            </div>
            <span className="winter__fit">{c.fit}</span>
          </div>

          <div className="winter__buy">
            <span className="winter__prices">
              <span className="winter__price">{AMD(piece.priceAmd)}</span>
              <span className="price__usd">{USD(piece.priceUsd)} {c.inUs}</span>
            </span>
            <button className="btn btn--primary" onClick={addToBag}>
              {piece.id === "winter-set" ? c.addSet : piece.id === "winter-pants" ? c.addPants : color.top === "Hoodie" ? c.addHoodie : c.addHalfZip}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
