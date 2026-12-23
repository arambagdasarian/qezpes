import Reveal from "./Reveal";
import { asset } from "@/lib/asset";
import { t } from "@/lib/copy";
import type { Lang } from "@/lib/lang";

export default function Kids({ lang }: { lang: Lang }) {
  const c = t(lang).kids;
  return (
    <section className="kids section" id="kids">
      <div className="wrap kids__grid">
        <Reveal>
          <figure className="kids__media">
            <img
              src={asset("/img/kids-collection-1.jpg")}
              alt={c.alt}
              loading="lazy"
            />
          </figure>
        </Reveal>
        <Reveal delay={0.12}>
          <span className="section__kicker">QezPes Mini</span>
          <h2 className="kids__title">
            {c.titleA}
            <em>{c.titleEm}</em>
          </h2>
          <p className="kids__copy">
            {c.copy}
          </p>
          <div className="hero__ctas">
            <a className="btn btn--primary" href="#shop">
              {c.cta}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
