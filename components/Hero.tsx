import { asset } from "@/lib/asset";
import VideoColumn from "./VideoColumn";
import { HERO_COLUMNS } from "@/lib/media";
import { t } from "@/lib/copy";
import type { Lang } from "@/lib/lang";

export default function Hero({ lang }: { lang: Lang }) {
  const c = t(lang).hero;
  return (
    <section className="hero" id="top">
      <div className="hero__wall" aria-hidden="true">
        {HERO_COLUMNS.map((col, i) => (
          <VideoColumn key={i} clips={col} offset={i} className={`hero__col hero__col--${i}`} />
        ))}
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="wrap hero__content">
        <p className="hero__eyebrow rise d1">{c.eyebrow}</p>
        <h1>
          <span className="hero__hy rise d2">Քեզ Պես</span>
          <em className="hero__like rise d3">{c.like}</em>
        </h1>
        <p className="hero__copy rise d3">
          {c.copyA}
          <em>{c.copyEm}</em>
          {c.copyB}
        </p>
        <div className="hero__ctas rise d4">
          <a className="btn btn--primary" href="#shop">
            {c.shop}
          </a>
          <a className="btn btn--glass" href="#made">
            {c.made}
          </a>
        </div>
      </div>

      <a className="hero__scroll" href="#made" aria-label={c.scroll}>
        <span className="logo-mask hero__scroll-mark" />
        <span className="hero__scroll-line" />
      </a>
      <noscript>
        <img className="hero__fallback" src={asset("/video/poster-a.jpg")} alt="" />
      </noscript>
    </section>
  );
}
