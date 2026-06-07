"use client";

import type { CSSProperties } from "react";
import { Minus, Plus } from "lucide-react";
import { PORTFOLIO_ITEMS, type PortfolioItem } from "@/lib/site-data";

// Remove + count fade in/out but keep occupying their slots, so Add stays put.
const stepFade = (qty: number): CSSProperties => ({
  opacity: qty > 0 ? 1 : 0,
  pointerEvents: qty > 0 ? "auto" : "none",
  transition: "opacity 0.25s ease",
});

type PortfolioGalleryProps = {
  quantities: Record<string, number>;
  onAdd: (item: PortfolioItem) => void;
  onRemove: (item: PortfolioItem) => void;
};

export default function PortfolioGallery({ quantities, onAdd, onRemove }: PortfolioGalleryProps) {
  return (
    <section id="portfolio" className="ss-portfolio" style={galStyles.section}>
      <div style={galStyles.head}>
        <span className="ss-eyebrow">The Portfolio</span>
        <h2 className="ss-h1" style={galStyles.title}>
          Made to Order
        </h2>
        <p className="ss-body" style={galStyles.sub}>
          A small, seasonal menu: every piece baked the morning it&apos;s collected.
        </p>
      </div>

      <div style={galStyles.grid}>
        {PORTFOLIO_ITEMS.map((it, i) => {
          const qty = quantities[it.title] ?? 0;
          return (
            <article key={i} className="ss-card">
              {/* eslint-disable-next-line @next/next/no-img-element -- portfolio card media */}
              <img
                className="ss-card__media"
                src={it.img}
                alt={it.title}
                loading="lazy"
                width={1200}
                height={896}
              />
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
                  {/* Remove · count · Add are evenly spaced (space-between gives two
                      equal gaps). Remove + count keep their slots when hidden, so the
                      Add button never shifts as the count appears. */}
                  <div style={galStyles.controls}>
                    <button
                      className="ss-btn ss-btn--outline"
                      style={{ ...galStyles.qtyBtn, ...stepFade(qty) }}
                      onClick={() => onRemove(it)}
                      aria-label={`Remove one ${it.title}`}
                      aria-hidden={qty === 0}
                      tabIndex={qty > 0 ? 0 : -1}
                    >
                      <Minus size={18} strokeWidth={1.5} />
                    </button>
                    <span
                      style={{ ...galStyles.qty, ...stepFade(qty) }}
                      aria-live="polite"
                      aria-hidden={qty === 0}
                      aria-label={`${qty} in box`}
                    >
                      {qty}
                    </span>
                    <button
                      className="ss-btn ss-btn--rose"
                      style={galStyles.addBtn}
                      onClick={() => onAdd(it)}
                      aria-label={`Add ${it.title}`}
                    >
                      <Plus size={16} strokeWidth={1.5} /> Add
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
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
  foot: {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: 14,
    marginTop: 18,
  },
  price: { fontFamily: "var(--font-body)", fontWeight: 800, color: "var(--rose-700)", fontSize: 22 },
  controls: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 44,
  },
  qty: {
    fontFamily: "var(--font-body)",
    fontWeight: 800,
    fontSize: 16,
    color: "var(--rose-700)",
    minWidth: 20,
    textAlign: "center",
  },
  qtyBtn: { padding: 0, width: 44, height: 44, minHeight: 44, justifyContent: "center" },
  addBtn: { padding: "10px 22px", fontSize: 14, minHeight: 44 },
};
