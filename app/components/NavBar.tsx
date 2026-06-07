"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Menu, ShoppingBag, User, X } from "lucide-react";

type NavBarProps = {
  onNav: (id: string) => void;
  cartCount?: number;
  onCart: () => void;
};

const LINKS: [id: string, label: string][] = [
  ["portfolio", "Portfolio"],
  ["calculator", "Calculator"],
  ["about", "About"],
  ["order", "Order"],
];

export default function NavBar({ onNav, cartCount = 0, onCart }: NavBarProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function go(id: string) {
    setOpen(false);
    onNav(id);
  }

  return (
    <nav className="ss-nav-bar" style={navStyles.bar}>
      <button type="button" className="ss-nav-logo" style={navStyles.logo} onClick={() => go("top")} aria-label="Sweet Story, back to top">
        {/* eslint-disable-next-line @next/next/no-img-element -- brand emblem */}
        <img className="emblem" style={{ width: 55, height: 55 }} src="/assets/small_photos/logo.webp" alt="" />
        <span className="ss-wordmark" style={navStyles.wm}>
          Sweet Story
        </span>
      </button>

      <div className="ss-nav-links ss-nav">
        {LINKS.map(([id, label]) => (
          <a
            key={id}
            href={"#" + id}
            onClick={(e) => {
              e.preventDefault();
              onNav(id);
            }}
          >
            {label}
          </a>
        ))}
      </div>

      <div style={navStyles.actions}>
        <button className="ss-iconbtn" onClick={onCart} style={{ position: "relative" }} aria-label="Your box">
          <ShoppingBag strokeWidth={1.5} />
          {cartCount > 0 && <span style={navStyles.badge}>{cartCount}</span>}
        </button>
        <button className="ss-iconbtn" aria-label="Account">
          <User strokeWidth={1.5} />
        </button>
        <button
          className="ss-iconbtn ss-nav__burger"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="ss-mobile-menu"
        >
          {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
        </button>
      </div>

      {open && (
        <div id="ss-mobile-menu" className="ss-nav__menu ss-glass">
          {LINKS.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              onClick={(e) => {
                e.preventDefault();
                go(id);
              }}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

const navStyles: Record<string, CSSProperties> = {
  bar: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    width: "100%",
    boxSizing: "border-box",
    backdropFilter: "blur(2px)",
  },
  logo: { color: "var(--blush)", cursor: "pointer", textDecoration: "none" },
  wm: { color: "var(--blush)", fontSize: 20, letterSpacing: ".2em", whiteSpace: "nowrap" },
  actions: { display: "flex", gap: 12 },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    padding: "0 5px",
    borderRadius: 999,
    background: "var(--gold-500)",
    color: "#fff",
    fontFamily: "var(--font-body)",
    fontSize: 12,
    fontWeight: 800,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 8px rgba(122,47,68,.4)",
  },
};
