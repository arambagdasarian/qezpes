"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import type { Clip } from "@/lib/media";

/**
 * A stack of muted clips that crossfade into one another. Two <video> layers
 * alternate so the next clip is already decoding when the current one ends.
 * Pauses when off-screen; with reduced motion it shows the posters only.
 */
export default function VideoColumn({
  clips,
  offset = 0,
  className = "",
  hold = 7,
}: {
  clips: Clip[];
  offset?: number;
  className?: string;
  hold?: number; // max seconds a clip stays before moving on
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const layers = [useRef<HTMLVideoElement>(null), useRef<HTMLVideoElement>(null)];
  const [front, setFront] = useState(0); // which layer is visible
  const [idx, setIdx] = useState(offset % clips.length);
  const [still, setStill] = useState(false);
  const visible = useRef(true);

  // reduced motion → posters only
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(mq.matches);
    const on = () => setStill(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // play/pause with visibility
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      const v = layers[front].current;
      if (!v) return;
      if (e.isIntersecting && !still) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [front, still]);

  // advance: load next clip into the hidden layer, then swap
  useEffect(() => {
    if (still || clips.length < 2) return;
    const cur = layers[front].current;
    const nextLayer = layers[1 - front].current;
    if (!cur || !nextLayer) return;
    const nextIdx = (idx + 1) % clips.length;
    nextLayer.src = asset(clips[nextIdx].src);
    nextLayer.load();

    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      nextLayer.currentTime = 0;
      nextLayer.play().catch(() => {});
      setFront(1 - front);
      setIdx(nextIdx);
    };
    const t = window.setTimeout(go, hold * 1000 + offset * 900);
    cur.addEventListener("ended", go);
    return () => {
      window.clearTimeout(t);
      cur.removeEventListener("ended", go);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, front, still]);

  const first = clips[offset % clips.length];

  return (
    <div ref={wrap} className={`vcol ${className}`}>
      {[0, 1].map((l) => (
        <video
          key={l}
          ref={layers[l]}
          className={`vcol__layer${front === l ? " on" : ""}`}
          src={l === 0 ? asset(first.src) : undefined}
          poster={l === 0 && first.poster ? asset(first.poster) : undefined}
          muted
          playsInline
          autoPlay={l === 0 && !still}
          preload={l === 0 ? "auto" : "none"}
          loop={clips.length < 2}
        />
      ))}
    </div>
  );
}
