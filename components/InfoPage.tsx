import Link from "next/link";
import Wordmark from "./Wordmark";
import Footer from "./Footer";
import LangSwitch from "./LangSwitch";
import { LangProvider } from "@/lib/i18n";
import { t } from "@/lib/copy";
import { infoDoc, UPDATED } from "@/lib/info";
import { localePath, type Lang } from "@/lib/lang";
import { INFO_PAGES, type InfoSlug } from "@/lib/site";

export default function InfoPage({ lang, slug }: { lang: Lang; slug: InfoSlug }) {
  const doc = infoDoc(lang, slug);
  const c = t(lang);
  const home = localePath(lang, "/");
  return (
    <LangProvider lang={lang}>
      <div lang={lang} className="info">
        <header className="info__bar">
          <div className="wrap info__bar-row">
            <Link href={home} aria-label={c.nav.home}>
              <Wordmark className="nav__brand" />
            </Link>
            <div className="nav__end">
              <Link className="info__back" href={`${home}#shop`}>
                ← {c.info.back}
              </Link>
              <LangSwitch />
            </div>
          </div>
        </header>

        <main className="wrap info__grid">
          <nav className="info__nav" aria-label={c.info.onThisSite}>
            {INFO_PAGES.map((s) => (
              <Link
                key={s}
                href={localePath(lang, `/${s}`)}
                className={s === slug ? "on" : undefined}
                aria-current={s === slug ? "page" : undefined}
              >
                {c.footer.pages[s]}
              </Link>
            ))}
          </nav>

          <article className="info__doc">
            <h1>{doc.title}</h1>
            <p className="info__intro">{doc.intro}</p>
            {doc.sections.map((sec) => (
              <section key={sec.h}>
                <h2>{sec.h}</h2>
                {sec.body.map((b, i) =>
                  typeof b === "string" ? (
                    <p key={i}>{b}</p>
                  ) : (
                    <ul key={i}>
                      {b.list.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  )
                )}
              </section>
            ))}
            <p className="info__updated">
              {c.info.updated}: {UPDATED}
            </p>
          </article>
        </main>

        <Footer lang={lang} />
      </div>
    </LangProvider>
  );
}
