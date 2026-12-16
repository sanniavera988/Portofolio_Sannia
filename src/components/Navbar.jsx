import { useState } from "react";
import { navLinks } from "../data.js";
import { MenuIcon, XIcon } from "./icons.jsx";

export default function Navbar({ active, go }) {
  const [open, setOpen] = useState(false);

  const nav = (e, route) => {
    e.preventDefault();
    setOpen(false);
    go(route);
  };

  return (
    <header className="navbar">
      <div className="nav-inner">
        <a href="#/beranda" className="logo" onClick={(e) => nav(e, "beranda")} aria-label="Sannia Putri Savera - Beranda">
          <span className="logo-box" aria-hidden="true">S</span>
          <span className="logo-text">Sannia<span>.</span></span>
        </a>

        <button
          className="hamburger"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Navigasi utama">
          {navLinks.map((l) => (
            <a
              key={l.route}
              href={l.href}
              className={active === l.route ? "active" : ""}
              aria-current={active === l.route ? "page" : undefined}
              onClick={(e) => nav(e, l.route)}
            >
              {l.label}
            </a>
          ))}
          <a href="#/kontak" className="nav-cta" onClick={(e) => nav(e, "kontak")}>
            Hubungi
          </a>
        </nav>
      </div>
    </header>
  );
}
