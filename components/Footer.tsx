import Link from "next/link";
import Wordmark from "./Wordmark";
import PayLogos from "./PayLogos";
import { t } from "@/lib/copy";
import { localePath, type Lang } from "@/lib/lang";
import { BUSINESS, INFO_PAGES } from "@/lib/site";

export default function Footer({ lang }: { lang: Lang }) {
  const c = t(lang).footer;
  const biz = BUSINESS[lang];
  const home = localePath(lang, "/");
  return (
    <footer className="footer">
      <div className="wrap">
        <Wordmark className="footer__mark" />
        <p className="footer__tag">{c.tag}</p>
        <nav className="footer__links" aria-label="Footer">
          <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">
            {BUSINESS.instagramHandle}
          </a>
          <a href="https://www.instagram.com/annabagy/" target="_blank" rel="noreferrer">
            {c.by}
          </a>
          <Link href={`${home}#shop`}>{c.shop}</Link>
          <Link href={`${home}#story`}>{c.story}</Link>
        </nav>

        <div className="footer__cols">
          <div>
            <h4>{c.help}</h4>
            <ul>
              {INFO_PAGES.map((slug) => (
                <li key={slug}>
                  <Link href={localePath(lang, `/${slug}`)}>{c.pages[slug]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{c.seller}</h4>
            <p>
              {biz.legalName}
              <br />
              {c.tin}: {BUSINESS.tin}
              <br />
              {biz.address}
            </p>
          </div>
          <div>
            <h4>{c.contact}</h4>
            <p>
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              <br />
              <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">
                Instagram {BUSINESS.instagramHandle}
              </a>
            </p>
          </div>
          <div>
            <h4>{c.weAccept}</h4>
            <PayLogos />
          </div>
        </div>

        <div className="footer__fine">
          <span>
            © {new Date().getFullYear()} QezPes · {biz.shortName}
          </span>
          <span>{c.fine}</span>
        </div>
      </div>
    </footer>
  );
}
