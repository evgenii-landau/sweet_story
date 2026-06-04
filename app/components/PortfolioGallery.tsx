"use client";

import type { CSSProperties } from "react";
import { Plus } from "lucide-react";
import { PORTFOLIO_ITEMS, type PortfolioItem } from "@/lib/site-data";

type PortfolioGalleryProps = {
  onAdd: (item: PortfolioItem) => void;
};

export default function PortfolioGallery({ onAdd }: PortfolioGalleryProps) {
  return (
    <section id="portfolio" className="ss-portfolio" style={galStyles.section}>
      <div style={galStyles.head}>
        <span className="ss-eyebrow">The Portfolio</span>
        <h2 className="ss-h1" style={galStyles.title}>
          Made to Order
        </h2>
        <p className="ss-body" style={galStyles.sub}>
          A small, seasonal menu — every piece baked the morning it&apos;s collected.
        </p>
      </div>

      <div style={galStyles.grid}>
        {PORTFOLIO_ITEMS.map((it, i) => (
          <article key={i} className="ss-card">
            {/* eslint-disable-next-line @next/next/no-img-element -- portfolio card media */}
            <img className="ss-card__media" src={it.img} alt={it.title} loading="lazy" />
            <div className="ss-card__body">
              <span className={"ss-chip" + (it.chipGold ? " ss-chip--gold" : "")}>{it.chip}</span>
              <h3 className="ss-h3" style={galStyles.cardTitle}>
                {it.title}
              </h3>
              <p className="ss-small" style={galStyles.desc}>
                {it.desc}
              </p>
              <div style={galStyles.foot}>
                <span style={galStyles.price}>{it.price}</span>
                <button className="ss-btn ss-btn--rose" style={galStyles.addBtn} onClick={() => onAdd(it)}>
                  <Plus size={16} strokeWidth={1.5} /> Add
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const galStyles: Record<string, CSSProperties> = {
  section: { background: "var(--bg-cream)" },
  head: {
    textAlign: "center",
    maxWidth: 620,
    margin: "0 auto 48px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    alignItems: "center",
  },
  title: { margin: 0 },
  sub: { color: "var(--ink3)", margin: 0 },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: 28,
    maxWidth: 1200,
    margin: "0 auto",
  },
  cardTitle: { margin: "12px 0 4px" },
  desc: { color: "var(--ink3)", margin: 0, minHeight: 38 },
  foot: { display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 },
  price: { fontFamily: "var(--font-body)", fontWeight: 800, color: "var(--rose-700)", fontSize: 19 },
  addBtn: { padding: "10px 18px", fontSize: 14 },
};
