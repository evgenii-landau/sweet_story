"use client";

import type { CSSProperties, ComponentType } from "react";
import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";

type LineIcon = ComponentType<{ size?: number; strokeWidth?: number; color?: string }>;

type FooterProps = {
  onNav: (id: string) => void;
};

function Line({ icon: Icon, text, href }: { icon: LineIcon; text: string; href?: string }) {
  const inner = (
    <>
      <Icon size={18} strokeWidth={1.6} color="var(--rose-600)" />
      <span className="ss-body" style={{ color: "var(--ink2)", fontSize: 15 }}>
        {text}
      </span>
    </>
  );

  if (!href) {
    return <div style={footStyles.line}>{inner}</div>;
  }

  const external = href.startsWith("http");
  return (
    <a
      className="ss-foot__link"
      style={footStyles.line}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {inner}
    </a>
  );
}

export default function Footer({ onNav }: FooterProps) {
  return (
    <footer id="order" className="ss-foot" style={footStyles.foot}>
      <div className="ss-foot__grid">
        <div>
          <div className="ss-nav-logo" style={{ color: "var(--rose-900)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative inline SVG emblem */}
            <img
              className="emblem"
              style={{ width: 48, height: 48, color: "var(--rose-700)" }}
              src="/assets/small_photos/logo.webp"
              alt=""
            />
            <span
              className="ss-wordmark"
              style={{ color: "var(--rose-900)", fontSize: 20, letterSpacing: ".2em" }}
            >
              Sweet Story
            </span>
          </div>
          <p className="ss-small" style={{ color: "var(--ink3)", maxWidth: 260, marginTop: 14 }}>
            Private pastry chef · made to order · collection &amp; local delivery.
          </p>
        </div>

        <div style={footStyles.col}>
          <div style={footStyles.colHead}>Visit</div>
          <Line icon={MapPin} text="By appointment · Paris 11e" />
          <Line icon={Clock} text="Tue–Sat · 9:00–18:00" />
          <Line icon={Phone} text="+33 1 23 45 67 89" href="tel:+33123456789" />
        </div>

        <div style={footStyles.col}>
          <div style={footStyles.colHead}>Follow</div>
          <Line icon={Instagram} text="@sweetstory.paris" href="https://instagram.com/sweetstory.paris" />
          <Line icon={Mail} text="hello@sweetstory.fr" href="mailto:hello@sweetstory.fr" />
        </div>

        <div style={footStyles.ctaCol}>
          <div className="ss-h3" style={{ color: "var(--rose-900)", marginBottom: 6 }}>
            Ready to order?
          </div>
          <p className="ss-small" style={{ color: "var(--ink3)", margin: "0 0 16px" }}>
            Price your cake, then send the quote. I&apos;ll confirm within a day.
          </p>
          <button className="ss-btn ss-btn--rose" onClick={() => onNav("calculator")}>
            Open the calculator
          </button>
        </div>
      </div>
      <div style={footStyles.legal}>
        <span className="ss-small" style={{ color: "var(--ink3)" }}>
          © 2026 Sweet Story
        </span>
        <span className="ss-small" style={{ color: "var(--ink3)" }}>
          Baked with original Parisian recipes
        </span>
      </div>
    </footer>
  );
}

const footStyles: Record<string, CSSProperties> = {
  foot: { background: "var(--ivory)" },
  col: { display: "flex", flexDirection: "column", gap: 12 },
  colHead: {
    fontFamily: "var(--font-body)",
    fontWeight: 800,
    fontSize: 13,
    letterSpacing: ".16em",
    textTransform: "uppercase",
    color: "var(--rose-700)",
    marginBottom: 4,
  },
  ctaCol: { background: "var(--cream-200)", borderRadius: "var(--r-lg)", padding: "26px 26px 28px" },
  line: { display: "flex", alignItems: "center", gap: 10 },
  legal: {
    maxWidth: 1200,
    margin: "44px auto 0",
    paddingTop: 22,
    borderTop: "1px solid var(--hairline-ink)",
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 10,
  },
};
