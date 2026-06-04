"use client";

import { useRef, useState } from "react";
import { Check } from "lucide-react";
import NavBar from "./NavBar";
import Hero from "./Hero";
import PortfolioGallery from "./PortfolioGallery";
import CakeCalculator from "./CakeCalculator";
import AboutBand from "./AboutBand";
import Footer from "./Footer";
import type { PortfolioItem, QuoteResult } from "@/lib/site-data";

export default function Site() {
  const [cart, setCart] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function flash(msg: string) {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }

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

  function addItem(it: PortfolioItem) {
    setCart((c) => c + 1);
    flash("Added " + it.title + " to your box");
  }

  function quote(q: QuoteResult) {
    flash("Quote saved — $" + q.total + ". We'll confirm within a day.");
    nav("order");
  }

  return (
    <>
      <div className="rose-top">
        <NavBar
          onNav={nav}
          cartCount={cart}
          onCart={() => flash(cart ? cart + " item(s) in your box" : "Your box is empty")}
        />
        <Hero onExplore={() => nav("portfolio")} />
      </div>
      <PortfolioGallery onAdd={addItem} />
      <CakeCalculator onQuote={quote} />
      <AboutBand />
      <Footer onNav={nav} />

      <div className={"ss-toast" + (toast ? " show" : "")} role="status" aria-live="polite">
        {toast && (
          <>
            <Check size={18} strokeWidth={2} />
            {toast}
          </>
        )}
      </div>
    </>
  );
}
