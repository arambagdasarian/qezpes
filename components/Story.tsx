import Reveal from "./Reveal";
import { asset } from "@/lib/asset";
import { t } from "@/lib/copy";
import type { Lang } from "@/lib/lang";


export default function Story({ lang }: { lang: Lang }) {
  const c = t(lang).story;
  return (
    <section className="story section" id="story">
      <div className="wrap story__grid">
        <Reveal>
          <span className="section__kicker">{c.kicker}</span>
          <h2 className="story__title">
            {c.titleA}
            <span className="hy">{c.titleHy}</span>
            {c.titleB}
          </h2>
          <div className="story__body">
            <p>{c.p1}</p>
            <p>
              {c.p2a}
              <strong>{c.p2b}</strong>
            </p>
          </div>
          <div className="timeline">
            {c.timeline.map((t) => (
              <div className="timeline__item" key={t.date}>
                <div className="timeline__date">{t.date}</div>
                <div className="timeline__text">{t.text}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="story__photos">
            <figure className="story__photo story__photo--a">
              <img src={asset("/img/hoodie-ser-1.jpg")} alt={c.altA} loading="lazy" />
            </figure>
            <figure className="story__photo story__photo--b">
              <img src={asset("/img/iamthelove-back.jpg")} alt={c.altB} loading="lazy" />
            </figure>
            <svg className="story__stamp" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="circ" d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0" />
              </defs>
              <circle cx="60" cy="60" r="58" fill="none" stroke="#e8a7bd" strokeWidth="1.5" strokeDasharray="6 5" />
              <text fill="#fce5ef" fontSize="13.5" fontWeight="700" letterSpacing="2.5">
                <textPath href="#circ">{c.stamp}</textPath>
              </text>
              <text x="60" y="67" textAnchor="middle" fontSize="20" fill="#e8a7bd">♥</text>
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
