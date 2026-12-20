"use client";

import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";
import { useCart } from "./cart";

export default function Nav() {
  const { count, setOpen } = useCart();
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
        <a href="#top" aria-label="QezPes home">
          <Wordmark className="nav__brand" />
        </a>
        <nav className="nav__links" aria-label="Main">
          <a href="#made">
            <span className="nav__long">How it&rsquo;s made</span>
            <span className="nav__short">Made</span>
          </a>
          <a href="#story">Story</a>
          <a href="#winter">Winter</a>
          <a href="#shop">Shop</a>
          <a href="#kids">Kids</a>
          <a
            className="nav__ig"
            href="https://www.instagram.com/qezpes/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </nav>
        <button className="nav__cart" onClick={() => setOpen(true)}>
          Bag <span className="count">{count}</span>
        </button>
      </div>
    </header>
  );
}
