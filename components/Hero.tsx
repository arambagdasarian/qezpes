import { asset } from "@/lib/asset";
import VideoColumn from "./VideoColumn";
import { HERO_COLUMNS } from "@/lib/media";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__wall" aria-hidden="true">
        {HERO_COLUMNS.map((col, i) => (
          <VideoColumn key={i} clips={col} offset={i} className={`hero__col hero__col--${i}`} />
        ))}
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="wrap hero__content">
        <p className="hero__eyebrow rise d1">Made in Yerevan · since 18.09.2023</p>
        <h1>
          <span className="hero__hy rise d2">Քեզ Պես</span>
          <em className="hero__like rise d3">there&rsquo;s only one like you.</em>
        </h1>
        <p className="hero__copy rise d3">
          Oversized tees and hoodies embroidered with the words you need to hear — stitched in
          Armenia <em>with self-love</em>, worn from Yerevan to Los Angeles.
        </p>
        <div className="hero__ctas rise d4">
          <a className="btn btn--primary" href="#shop">
            Shop the drop
          </a>
          <a className="btn btn--glass" href="#made">
            How it&rsquo;s made
          </a>
        </div>
      </div>

      <a className="hero__scroll" href="#made" aria-label="Scroll to the story">
        <span className="logo-mask hero__scroll-mark" />
        <span className="hero__scroll-line" />
      </a>
      <noscript>
        <img className="hero__fallback" src={asset("/video/poster-a.jpg")} alt="" />
      </noscript>
    </section>
  );
}
