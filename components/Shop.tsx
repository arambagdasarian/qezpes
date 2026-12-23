import Reveal from "./Reveal";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/lib/products";
import { t } from "@/lib/copy";
import type { Lang } from "@/lib/lang";

export default function Shop({ lang }: { lang: Lang }) {
  const c = t(lang).shop;
  return (
    <section className="section" id="shop">
      <div className="wrap">
        <Reveal className="section__head" as="div">
          <div>
            <span className="section__kicker">{c.kicker}</span>
            <h2 className="section__title">
              {c.titleA}
              <span className="hy">{c.titleHy}</span>
            </h2>
          </div>
          <p className="section__note">
            {c.note}
          </p>
        </Reveal>
        <div className="shop__grid">
          {PRODUCTS.filter((p) => !p.hidden).map((p, i) => (
            <Reveal key={p.id} delay={Math.min(i % 4, 3) * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
