"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { MADE_STEPS } from "@/lib/media";
import { useLang } from "@/lib/i18n";
import { t } from "@/lib/copy";

/**
 * “How it's made” — a scroll-told sequence. The media frame stays pinned
 * while each step scrolls past; a thread on the left is stitched as you go.
 */
export default function Made() {
  const lang = useLang();
  const c = t(lang).made;
  const hy = lang === "hy";
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const section = useRef<HTMLElement>(null);
  const steps = useRef<(HTMLLIElement | null)[]>([]);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const inline = useRef<(HTMLVideoElement | null)[]>([]);

  // phones: inline clips play only while on screen (they're display:none on desktop)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting && v.offsetParent !== null) {
            if (v.preload === "none") v.preload = "auto";
            v.play().catch(() => {});
          } else v.pause();
        }
      },
      { threshold: 0.35 }
    );
    inline.current.forEach((v) => v && io.observe(v));
    return () => io.disconnect();
  }, []);

  // which step is centred
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // thread progress through the whole section
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = section.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        setProgress(Math.min(1, Math.max(0, -r.top / Math.max(1, total))));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // warm every step clip once the section approaches, so switching never
  // shows an undecoded frame
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        vids.current.forEach((v) => {
          if (v && v.preload !== "auto") {
            v.preload = "auto";
            v.load();
          }
        });
        io.disconnect();
      },
      { rootMargin: "100% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the active clip plays; the previous one keeps its frame while it fades out
  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) v.play().catch(() => {});
      else window.setTimeout(() => v.pause(), 900);
    });
  }, [active]);

  return (
    <section className="made" id="made" ref={section}>
      <div className="wrap made__intro">
        <span className="section__kicker">{c.kicker}</span>
        <h2 className="made__title">
          {c.titleA}
          <span className="hy">{c.titleHy}</span>
          {c.titleB}
        </h2>
        <StitchedMark />
      </div>

      <div className="wrap made__grid">
        <div className="made__stage">
          <div className="made__frame">
            {MADE_STEPS.map((s, i) => (
              <figure key={s.title} className={`made__media${i === active ? " on" : ""}`}>
                {s.video ? (
                  <video
                    ref={(el) => {
                      vids.current[i] = el;
                    }}
                    src={asset(s.video)}
                    poster={s.poster ? asset(s.poster) : undefined}
                    muted
                    playsInline
                    loop
                    preload={i <= 1 ? "auto" : "none"}
                  />
                ) : (
                  <img src={asset(s.image!)} alt={s.alt} loading="lazy" />
                )}
              </figure>
            ))}
            <div className="made__counter" aria-hidden="true">
              <span>{String(active + 1).padStart(2, "0")}</span>
              <span className="made__counter-of">/ {String(MADE_STEPS.length).padStart(2, "0")}</span>
            </div>
            <svg className="made__hoop" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <rect
                x="0.5"
                y="0.5"
                width="99"
                height="99"
                pathLength={100}
                style={{ strokeDashoffset: 100 - progress * 100 }}
              />
            </svg>
          </div>
        </div>

        <ol className="made__steps">
          <div className="made__thread" aria-hidden="true">
            <span style={{ transform: `scaleY(${progress})` }} />
          </div>
          {MADE_STEPS.map((s, i) => (
            <li
              key={s.title}
              data-i={i}
              ref={(el) => {
                steps.current[i] = el;
              }}
              className={`made__step${i === active ? " on" : ""}${i < active ? " past" : ""}`}
            >
              <span className="made__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="made__where">{hy ? s.whereHy : s.where}</span>
              <h3>
                {hy ? (
                  s.titleHy
                ) : (
                  <>
                    {s.title} <span className="hy">{s.hy}</span>
                  </>
                )}
              </h3>
              <p>{hy ? s.textHy : s.text}</p>
              {/* phones: media sits inline with each step */}
              <figure className="made__inline">
                {s.video ? (
                  <video
                    ref={(el) => {
                      inline.current[i] = el;
                    }}
                    src={asset(s.video)}
                    poster={s.poster ? asset(s.poster) : undefined}
                    muted
                    playsInline
                    loop
                    preload="none"
                  />
                ) : (
                  <img src={asset(s.image!)} alt={s.alt} loading="lazy" />
                )}
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The wordmark being embroidered: a needle runs across, thread fills behind. */
function StitchedMark() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("go");
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="stitched" ref={ref} aria-hidden="true">
      <span className="logo-mask stitched__ghost" />
      <span className="logo-mask stitched__fill" />
      <span className="stitched__needle" />
      <span className="stitched__run" />
    </div>
  );
}
