"use client";

import { useEffect, useRef, useState } from "react";
import NavBar from "./NavBar";
import Hero from "./Hero";
import PortfolioGallery from "./PortfolioGallery";
import CakeCalculator from "./CakeCalculator";
import AboutBand from "./AboutBand";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import type { CartLine, PortfolioItem, QuoteResult } from "@/lib/site-data";

const STORAGE_KEY = "ss-cart";

export default function Site() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const hydrated = useRef(false);

  // Restore the cart from a previous visit (client-only, after first paint).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCart(JSON.parse(raw) as CartLine[]);
    } catch {
      // ignore corrupt/unavailable storage — start with an empty box
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // storage may be full or blocked — non-fatal
    }
  }, [cart]);

  const cartCount = cart.reduce((sum, l) => sum + l.qty, 0);
  const quantities = Object.fromEntries(
    cart.filter((l) => l.id.startsWith("item:")).map((l) => [l.title, l.qty]),
  );

  function nav(id: string) {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 70,
        behavior: "smooth",
      });
    }
  }

  function addLine(line: Omit<CartLine, "qty">) {
    setCart((prev) => {
      const i = prev.findIndex((l) => l.id === line.id);
      if (i === -1) return [...prev, { ...line, qty: 1 }];
      return prev.map((l, j) => (j === i ? { ...l, qty: l.qty + 1 } : l));
    });
  }

  function inc(id: string) {
    setCart((prev) => prev.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)));
  }

  function dec(id: string) {
    setCart((prev) =>
      prev.flatMap((l) => {
        if (l.id !== id) return [l];
        return l.qty <= 1 ? [] : [{ ...l, qty: l.qty - 1 }];
      }),
    );
  }

  function addItem(it: PortfolioItem) {
    addLine({ id: "item:" + it.title, title: it.title, img: it.img, unitPrice: it.priceValue });
  }

  function removeItem(it: PortfolioItem) {
    dec("item:" + it.title);
  }

  function quote(q: QuoteResult) {
    addLine({
      id: "quote:" + [q.size, q.tiers, q.filling, q.decor, q.rush].join("-"),
      title: "Custom Cake",
      detail: q.summary,
      img: "/assets/products/cake.webp",
      unitPrice: q.total,
    });
    setDrawerOpen(true);
  }

  return (
    <>
      <div className="rose-top">
        <NavBar onNav={nav} cartCount={cartCount} onCart={() => setDrawerOpen(true)} />
        <Hero onExplore={() => nav("portfolio")} />
      </div>
      <PortfolioGallery quantities={quantities} onAdd={addItem} onRemove={removeItem} />
      <CakeCalculator onQuote={quote} />
      <AboutBand />
      <Footer onNav={nav} />

      <CartDrawer
        open={drawerOpen}
        cart={cart}
        onClose={() => setDrawerOpen(false)}
        onInc={inc}
        onDec={dec}
        onClear={() => setCart([])}
        onPlaceOrder={() => setCart([])}
      />
    </>
  );
}
