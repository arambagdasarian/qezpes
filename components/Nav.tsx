"use client";

import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";
import { useCart } from "./cart";
import LangSwitch from "./LangSwitch";
import { useLang } from "@/lib/i18n";
import { t } from "@/lib/copy";

export default function Nav() {
  const { count, setOpen } = useCart();
  const c = t(useLang()).nav;
  const [over, setOver] = useState(true);
  useEffect(() => {
    const on = () => setOver(window.scrollY < window.innerHeight * 0.75);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav${over ? " nav--over" : ""}`}>
      <div className="wrap nav__row">
        <a href="#top" aria-label={c.home}>
          <Wordmark className="nav__brand" />
        </a>
        <nav className="nav__links" aria-label="Main">
          <a href="#made">
            <span className="nav__long">{c.made}</span>
            <span className="nav__short">{c.madeShort}</span>
          </a>
          <a href="#story">{c.story}</a>
          <a href="#winter">{c.winter}</a>
          <a href="#shop">{c.shop}</a>
          <a href="#kids">{c.kids}</a>
          <a
            className="nav__ig"
            href="https://www.instagram.com/qezpes/"
            target="_blank"
            rel="noreferrer"
          >
            {c.instagram}
          </a>
        </nav>
        <div className="nav__end">
          <LangSwitch />
          <button className="nav__cart" onClick={() => setOpen(true)}>
            {c.bag} <span className="count">{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
