import type { CSSProperties } from "react";

export default function AboutBand() {
  return (
    <section id="about" className="ss-about" style={aboutStyles.about}>
      <div style={aboutStyles.aboutInner}>
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative inline SVG emblem */}
        <img src="/assets/emblem-eiffel.svg" style={aboutStyles.aboutEiffel} alt="" />
        <span className="ss-eyebrow">Bonjour, I&apos;m your pastry chef</span>
        <h2 className="ss-h1" style={{ margin: "10px 0 18px", color: "#fff" }}>
          A little Paris, baked at home
        </h2>
        <p className="ss-lead" style={{ color: "var(--fg2)", maxWidth: 620, margin: "0 auto" }}>
          Sweet Story is a one-woman atelier. Every cake, macaron and croissant is made to order with
          original Parisian recipes, natural fruit, and no added sugar — for the moments worth celebrating.
        </p>
      </div>
    </section>
  );
}

const aboutStyles: Record<string, CSSProperties> = {
  about: { background: "var(--bg-rose-soft)", textAlign: "center" },
  aboutInner: { maxWidth: 760, margin: "0 auto" },
  aboutEiffel: { width: 92, height: 92, color: "var(--rose-200)", opacity: 0.9, marginBottom: 8 },
};
