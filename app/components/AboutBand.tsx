import type { CSSProperties } from "react";

export default function AboutBand() {
  return (
    <section id="about" className="ss-about" style={aboutStyles.about}>
      <div style={aboutStyles.aboutInner}>
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative Eiffel emblem */}
        <img src="/assets/small_photos/tower_small.webp" style={aboutStyles.aboutEiffel} alt="" width={200} height={200} />
        <span className="ss-eyebrow">Bonjour, I&apos;m your pastry chef</span>
        <h2 className="ss-h1" style={{ margin: "10px 0 18px", color: "#fff" }}>
          A little Paris, baked at home
        </h2>
        <p className="ss-lead" style={{ color: "var(--fg2)", maxWidth: 620, margin: "0 auto" }}>
          Sweet Story is a one-woman atelier. Every cake, macaron and croissant is made to order with
          original Parisian recipes, natural fruit, and no added sugar, for the moments worth celebrating.
        </p>
      </div>
    </section>
  );
}

const aboutStyles: Record<string, CSSProperties> = {
  about: { background: "var(--bg-rose-soft)", textAlign: "center" },
  aboutInner: { maxWidth: 760, margin: "0 auto" },
  aboutEiffel: {
    width: 96,
    height: 96,
    objectFit: "contain",
    padding: 16,
    boxSizing: "border-box",
    borderRadius: "var(--r-pill)",
    background: "var(--glass-fill)",
    border: "1px solid var(--glass-border)",
    backdropFilter: "var(--glass-blur)",
    WebkitBackdropFilter: "var(--glass-blur)",
    marginBottom: 12,
  },
};
