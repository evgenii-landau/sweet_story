"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { HERO_STORIES } from "@/lib/site-data";

type HeroProps = {
  onExplore: () => void;
};

export default function Hero({ onExplore }: HeroProps) {
  const [idx, setIdx] = useState(0);
  const s = HERO_STORIES[idx];

  return (
    <header className="ss-hero">
      <h1 key={s.id + "-h"} className="ss-display ss-hero__headline" style={heroStyles.headline}>
        {s.word}
      </h1>

      <div className="ss-hero__grid">
        {/* left intro */}
        <div className="ss-hero__col ss-hero__col--intro" style={heroStyles.col}>
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative inline SVG emblem */}
          <img src="/assets/emblem-eiffel.svg" style={heroStyles.eiffel} alt="" />
          <p className="ss-lead" style={heroStyles.lead}>
            Baked with original Parisian recipes, our pastries deliver bold flavors that surprise and
            delight.
          </p>
          <a className="ss-link" onClick={onExplore}>
            Find Our Stories <span className="arrow">→</span>
          </a>
        </div>

        {/* center product */}
        <div className="ss-hero__center">
          {/* eslint-disable-next-line @next/next/no-img-element -- responsive floating hero cut-out */}
          <img
            key={s.id + "-img"}
            src={s.img}
            alt={s.word}
            className="ss-hero__product"
            style={heroStyles.product}
          />
        </div>

        {/* right features */}
        <div className="ss-hero__col ss-hero__col--features" style={heroStyles.colRight}>
          {s.features.map(([t, sub], i) => (
            <div key={i} className="ss-feature" style={{ justifyContent: "flex-start" }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- small product thumbnail */}
              <img className="ss-feature__thumb" src={s.img} alt="" />
              <div>
                <div className="ss-feature__title">{t}</div>
                <div className="ss-feature__sub">{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* bottom capsule — story switcher */}
      <div style={heroStyles.capsuleWrap}>
        <div className="ss-capsule">
          {HERO_STORIES.map((st, i) => (
            <button
              key={st.id}
              type="button"
              className={"ss-capsule__item" + (i === idx ? " is-active" : "")}
              style={{ padding: 0 }}
              onClick={() => setIdx(i)}
              aria-label={st.word}
              aria-pressed={i === idx}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- switcher thumbnail */}
              <img src={st.img} alt="" />
            </button>
          ))}
        </div>
        <button className="ss-btn ss-btn--primary" style={{ marginTop: 22 }} onClick={onExplore}>
          Explore Collection
        </button>
      </div>
    </header>
  );
}

const heroStyles: Record<string, CSSProperties> = {
  // Layout-critical positioning lives in responsive.css; these are cosmetic only.
  headline: { margin: "0 0 -2.5vw", animation: "ssRise .6s var(--ease-soft) both" },
  col: { display: "flex", flexDirection: "column", gap: 18 },
  colRight: { display: "flex", flexDirection: "column", gap: 22 },
  eiffel: { width: 84, height: 84, color: "var(--rose-300)", opacity: 0.85 },
  lead: { color: "var(--fg2)", margin: 0 },
  product: {
    height: "auto",
    filter: "drop-shadow(0 40px 60px rgba(94,34,51,.45))",
    animation: "ssFloat 6s ease-in-out infinite, ssFade .6s var(--ease-soft) both",
  },
  capsuleWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: -40,
    position: "relative",
    zIndex: 5,
  },
};
