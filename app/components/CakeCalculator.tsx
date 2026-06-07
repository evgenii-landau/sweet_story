"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { Minus, Plus } from "lucide-react";
import { CAKE, type QuoteResult } from "@/lib/site-data";

type Option = { id: string; label: string; add?: number };

function Segmented({
  options,
  value,
  onChange,
}: {
  options: Option[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="ss-seg">
      {options.map((o) => (
        <button
          key={o.id}
          className={"ss-seg__opt" + (value === o.id ? " is-active" : "")}
          onClick={() => onChange(o.id)}
        >
          {o.label}
          {o.add && o.add > 0 ? <span style={{ opacity: 0.6, marginLeft: 6 }}>+${o.add}</span> : null}
        </button>
      ))}
    </div>
  );
}

function addLabel(n: number) {
  return n > 0 ? "+$" + n : "included";
}

function Row({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: strong ? 800 : 500,
          fontSize: strong ? 18 : 15,
          color: strong ? "var(--rose-900)" : "var(--ink2)",
        }}
      >
        {k}
      </span>
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: strong ? 800 : 700,
          fontSize: strong ? 18 : 15,
          color: strong ? "var(--rose-700)" : "var(--ink2)",
        }}
      >
        {v}
      </span>
    </div>
  );
}

type CakeCalculatorProps = {
  onQuote: (q: QuoteResult) => void;
};

export default function CakeCalculator({ onQuote }: CakeCalculatorProps) {
  const [size, setSize] = useState("8");
  const [tiers, setTiers] = useState(2);
  const [filling, setFilling] = useState("berry");
  const [decor, setDecor] = useState("flowers");
  const [rush, setRush] = useState(false);

  const sizeObj = CAKE.size.find((s) => s.id === size)!;
  const isTier = size === "tier";
  const fillingObj = CAKE.filling.find((f) => f.id === filling)!;
  const decorObj = CAKE.decor.find((d) => d.id === decor)!;

  const { total, rushFee } = useMemo(() => {
    let st = sizeObj.base;
    st += fillingObj.add;
    st += decorObj.add;
    if (isTier) st += (tiers - 1) * 55;
    const rf = rush ? Math.round(st * 0.2) : 0;
    return { rushFee: rf, total: st + rf };
  }, [sizeObj, fillingObj, decorObj, isTier, tiers, rush]);

  return (
    <section id="calculator" className="ss-calc" style={calcStyles.section}>
      <div style={calcStyles.inner}>
        <div style={calcStyles.head}>
          <span className="ss-eyebrow" style={{ color: "var(--cream-200)" }}>
            No more back-and-forth
          </span>
          <h2 className="ss-h1" style={calcStyles.title}>
            Price Your Cake
          </h2>
          <p className="ss-body" style={{ color: "var(--fg2)", margin: 0 }}>
            Configure it below for an instant estimate. Send it over and we&apos;ll confirm within a day.
          </p>
        </div>

        <div className="ss-calc__panel">
          <div className="ss-calc__form" style={calcStyles.form}>
            <div className="ss-field">
              <label className="ss-field__label">Size</label>
              <Segmented options={CAKE.size} value={size} onChange={setSize} />
              <span className="ss-small" style={{ color: "var(--ink3)" }}>
                Serves {sizeObj.serves}
              </span>
            </div>

            {isTier && (
              <div className="ss-field">
                <label className="ss-field__label">Number of tiers</label>
                <div style={calcStyles.stepper}>
                  <button
                    className="ss-btn ss-btn--outline"
                    style={calcStyles.stepBtn}
                    onClick={() => setTiers(Math.max(2, tiers - 1))}
                    aria-label="Fewer tiers"
                  >
                    <Minus size={18} strokeWidth={1.5} />
                  </button>
                  <span style={calcStyles.stepVal}>{tiers}</span>
                  <button
                    className="ss-btn ss-btn--outline"
                    style={calcStyles.stepBtn}
                    onClick={() => setTiers(Math.min(4, tiers + 1))}
                    aria-label="More tiers"
                  >
                    <Plus size={18} strokeWidth={1.5} />
                  </button>
                  <span className="ss-small" style={{ color: "var(--ink3)", marginLeft: 8 }}>
                    +$55 per extra tier
                  </span>
                </div>
              </div>
            )}

            <div className="ss-field">
              <label className="ss-field__label">Filling</label>
              <Segmented options={CAKE.filling} value={filling} onChange={setFilling} />
            </div>

            <div className="ss-field">
              <label className="ss-field__label">Décor</label>
              <Segmented options={CAKE.decor} value={decor} onChange={setDecor} />
            </div>

            <label style={calcStyles.rush}>
              <input
                type="checkbox"
                checked={rush}
                onChange={(e) => setRush(e.target.checked)}
                style={{ width: 18, height: 18, accentColor: "var(--rose-600)" }}
              />
              <span className="ss-label" style={{ color: "var(--rose-900)" }}>
                Rush order: ready in under a week{" "}
                <span style={{ color: "var(--ink3)", fontWeight: 500 }}>(+20%)</span>
              </span>
            </label>
          </div>

          {/* estimate card */}
          <aside className="ss-calc__estimate" style={calcStyles.estimate}>
            <span className="ss-eyebrow">Your estimate</span>
            <div style={calcStyles.bigPrice}>${total}</div>
            <div style={calcStyles.breakRows}>
              <Row k={sizeObj.label} v={"$" + sizeObj.base} />
              {isTier && tiers > 1 && (
                <Row k={tiers - 1 + " extra tier" + (tiers - 1 > 1 ? "s" : "")} v={"$" + (tiers - 1) * 55} />
              )}
              <Row k={fillingObj.label} v={addLabel(fillingObj.add)} />
              <Row k={decorObj.label} v={addLabel(decorObj.add)} />
              {rush && <Row k="Rush fee (20%)" v={"$" + rushFee} />}
              <div style={calcStyles.divider} />
              <Row k="Total" v={"$" + total} strong />
            </div>
            <button
              className="ss-btn ss-btn--rose"
              style={{ width: "100%", justifyContent: "center", marginTop: 18 }}
              onClick={() =>
                onQuote({
                  size,
                  tiers,
                  filling,
                  decor,
                  rush,
                  total,
                  summary: [
                    sizeObj.label,
                    isTier ? tiers + " tiers" : null,
                    fillingObj.label,
                    decorObj.label,
                    rush ? "rush" : null,
                  ]
                    .filter(Boolean)
                    .join(" · "),
                })
              }
            >
              Request this quote
            </button>
            <p className="ss-small" style={{ color: "var(--ink3)", textAlign: "center", margin: "12px 0 0" }}>
              Estimate only. Final quote confirmed by the chef.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

const calcStyles: Record<string, CSSProperties> = {
  // Section padding, panel grid, form padding and estimate stickiness live in responsive.css.
  section: { background: "var(--bg-rose)" },
  inner: { maxWidth: 1100, margin: "0 auto" },
  head: {
    textAlign: "center",
    maxWidth: 640,
    margin: "0 auto 44px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    alignItems: "center",
  },
  title: { margin: 0, color: "#fff" },
  form: {
    background: "rgba(255,255,255,0.96)",
    borderRadius: "var(--r-xl)",
    display: "flex",
    flexDirection: "column",
    gap: 26,
    boxShadow: "var(--shadow-lg)",
  },
  rush: { display: "flex", alignItems: "center", gap: 12, cursor: "pointer", paddingTop: 4 },
  stepper: { display: "flex", alignItems: "center", gap: 12 },
  stepBtn: { padding: 12, width: 46, height: 46, justifyContent: "center" },
  stepVal: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: 30,
    color: "var(--rose-900)",
    minWidth: 26,
    textAlign: "center",
  },
  estimate: {
    background: "var(--cream-200)",
    borderRadius: "var(--r-xl)",
    padding: "30px 30px 34px",
    boxShadow: "var(--shadow-lg)",
  },
  bigPrice: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: 72,
    lineHeight: 1,
    color: "var(--rose-800)",
    margin: "6px 0 20px",
  },
  breakRows: { display: "flex", flexDirection: "column", gap: 12 },
  divider: { height: 1, background: "var(--hairline-ink)", margin: "6px 0" },
};
