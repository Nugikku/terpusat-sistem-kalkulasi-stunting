"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#beranda", label: "Beranda" },
  { href: "#panduan-gizi", label: "Panduan Gizi" },
  { href: "#istilah-medis", label: "Istilah Medis" },
  { href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      if (menuOpen) {
        setNavHidden(false);
        lastY = y;
        return;
      }
      if (y > 160 && y - lastY > 18) {
        setNavHidden(true);
      } else if (lastY - y > 12 || y <= 80) {
        setNavHidden(false);
      }
      lastY = y;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header
      className={`site-header ${navHidden ? "is-hidden" : ""}`}
      onFocus={() => setNavHidden(false)}
    >
      <div className="container">
        <div className="nav-shell">
          <a href="#beranda" className="brand-link" onClick={closeMenu}>
            <span className="brand-dots" aria-hidden="true">
              <span className="brand-dot one" />
              <span className="brand-dot two" />
              <span className="brand-dot three" />
            </span>
            <span className="brand-name">TERPUSAT</span>
          </a>

          <nav className="nav-links" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href="#skrining" className="btn-pill btn-cta">
              Mulai Skrining
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? "Tutup" : "Menu"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <>
            <div
              className="mobile-menu-backdrop"
              onClick={closeMenu}
              aria-hidden="true"
            />
            <nav
              id="mobile-nav-menu"
              className="mobile-menu"
              aria-label="Navigasi seluler"
            >
              <div className="mobile-menu-head">
                <span className="brand-name">TERPUSAT</span>
                <button
                  type="button"
                  className="menu-toggle"
                  onClick={closeMenu}
                  aria-label="Tutup menu"
                >
                  Tutup
                </button>
              </div>
              {NAV_ITEMS.map((item) => (
                <a key={item.href} href={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              ))}
              <a href="#skrining" className="mobile-cta" onClick={closeMenu}>
                Mulai Skrining
              </a>
            </nav>
          </>
        )}
      </div>
    </header>
  );
}
