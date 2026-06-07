"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Script from "next/script";
import { HERO_STORIES } from "@/lib/site-data";

// GSAP is loaded from CDN (no npm dep). Minimal surface we actually call.
type GsapVars = Record<string, unknown>;
type GsapLike = {
  to: (target: Element, vars: GsapVars) => unknown;
  set: (target: Element, vars: GsapVars) => unknown;
};
const GSAP_SRC = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";

const getGsap = (): GsapLike | undefined =>
  (window as unknown as { gsap?: GsapLike }).gsap;

type HeroProps = {
  onExplore: () => void;
};

export default function Hero({ onExplore }: HeroProps) {
  const [idx, setIdx] = useState(0);
  const [gsapReady, setGsapReady] = useState(false);
  // The previous headline word, kept on screen only long enough to animate out.
  const [leaving, setLeaving] = useState<string | null>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const firstRun = useRef(true);
  const prevIdx = useRef(idx);
  const s = HERO_STORIES[idx];
  const leadFeatures = s.features.slice(0, -1);
  const heroFeature = s.features[s.features.length - 1];

  // Headline transition: the new word drops in from above, the old word slides
  // down and out. Both move downward for one coherent "conveyor" motion.
  // Reduced motion skips the leaving clone entirely (instant swap).
  useEffect(() => {
    if (prevIdx.current === idx) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) setLeaving(HERO_STORIES[prevIdx.current].word);
    prevIdx.current = idx;
  }, [idx]);

  // Catch the case where GSAP is already cached/available before onLoad fires.
  useEffect(() => {
    if (getGsap()) setGsapReady(true);
  }, []);

  // Circular carousel: the active product flies to centre, the other two recede
  // along Z, shift aside, tilt and fade. Driven by GSAP for premium easing.
  useEffect(() => {
    const gsap = getGsap();
    const scene = sceneRef.current;
    if (!gsap || !scene) return;

    const n = HERO_STORIES.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const varsFor = (i: number): GsapVars => {
      const offset = scene.offsetWidth * 0.26;
      const rel = (i - idx + n) % n; // 0 active, 1 right, 2 left
      const active = rel === 0;
      const side = active ? 0 : rel === 1 ? 1 : -1;
      return {
        xPercent: -50,
        yPercent: -50,
        x: side * offset,
        z: active ? 0 : -260,
        scale: active ? 1 : 0.6,
        opacity: active ? 1 : 0.45,
        rotateY: active ? 0 : side * -12,
        zIndex: active ? 3 : 1,
      };
    };

    // mode: "set" = instant (resize / reduced motion), "animate" = carousel switch,
    // "intro" = first paint — the active stays put (matches its CSS resting state, so
    // it never flickers) while the side products ease in from centre instead of popping.
    const arrange = (mode: "set" | "animate" | "intro") => {
      HERO_STORIES.forEach((_, i) => {
        const el = imgRefs.current[i];
        if (!el) return;
        const vars = varsFor(i);
        const active = (i - idx + n) % n === 0;

        if (mode === "set" || reduce) {
          gsap.set(el, vars);
        } else if (mode === "intro") {
          if (active) {
            gsap.set(el, vars);
          } else {
            gsap.set(el, { ...vars, x: 0, scale: 0.85, opacity: 0 });
            gsap.to(el, { ...vars, duration: 0.9, ease: "power3.out", overwrite: "auto" });
          }
        } else {
          gsap.to(el, { ...vars, duration: 0.9, ease: "power4.out", overwrite: "auto" });
        }
      });
    };

    arrange(firstRun.current ? "intro" : "animate");
    firstRun.current = false;

    const onResize = () => arrange("set");
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [idx, gsapReady]);

  return (
    <header className="ss-hero">
      <Script src={GSAP_SRC} strategy="afterInteractive" onLoad={() => setGsapReady(true)} />

      <div className="ss-hero__headline-wrap" style={heroStyles.headlineWrap}>
        <h1 key={s.id} className="ss-display ss-hero__headline ss-hero__headline--in">
          {s.word}
        </h1>
        {leaving && (
          <h1
            key={"leave-" + leaving}
            aria-hidden="true"
            className="ss-display ss-hero__headline ss-hero__headline--out"
            onAnimationEnd={() => setLeaving(null)}
          >
            {leaving}
          </h1>
        )}
      </div>

      <div className="ss-hero__grid">
        {/* left intro */}
        <div className="ss-hero__col ss-hero__col--intro" style={heroStyles.col}>
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative Eiffel emblem */}
          <img src="/assets/small_photos/tower_small.webp" style={heroStyles.eiffel} alt="" width={200} height={200} />
          <p className="ss-lead" style={heroStyles.lead}>
            Baked with original Parisian recipes, our pastries deliver bold flavors that surprise and
            delight.
          </p>
          <button type="button" className="ss-link" onClick={onExplore}>
            Find Our Stories <span className="arrow">→</span>
          </button>
        </div>

        {/* center 3D product scene — all three stacked, GSAP arranges them.
            The story switcher sits directly beneath so it reads as the slide's
            own control on every breakpoint (critical on mobile). */}
        <div className="ss-hero__center">
          <div className="ss-hero__scene" ref={sceneRef}>
            {HERO_STORIES.map((st, i) => (
              /* eslint-disable-next-line @next/next/no-img-element -- floating hero cut-out */
              <img
                key={st.id}
                ref={(el) => {
                  imgRefs.current[i] = el;
                }}
                src={st.img}
                alt={st.word}
                className="ss-hero__product"
                width={1200}
                height={896}
              />
            ))}
          </div>

          {/* story switcher — bound to the slide directly above it */}
          <div className="ss-capsule" role="group" aria-label="Choose a pastry">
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
                <img src={st.img} alt="" width={1200} height={896} />
              </button>
            ))}
          </div>
        </div>

        {/* right features — compact rows up top, one emphasised feature with a
            CTA anchored at the bottom (matches the reference layout). */}
        <div className="ss-hero__col ss-hero__col--features" style={heroStyles.colRight}>
          <div className="ss-feature-group">
            {leadFeatures.map((f, i) => (
              <div key={i} className="ss-feature">
                <span className="ss-feature__thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element -- ingredient cut-out */}
                  <img className="ss-feature__img" src={f.img} alt="" width={260} height={260} />
                </span>
                <div>
                  <div className="ss-feature__title">{f.title}</div>
                  <div className="ss-feature__sub">{f.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="ss-feature ss-feature--hero" style={heroStyles.heroFeatureRow}>
            <span className="ss-feature__mediaWrap">
              {/* eslint-disable-next-line @next/next/no-img-element -- featured cut-out */}
              <img className="ss-feature__media" src={heroFeature.img} alt="" width={300} height={300} />
            </span>
            <div>
              <div className="ss-feature__title">{heroFeature.title}</div>
              <div className="ss-feature__sub">{heroFeature.sub}</div>
              {heroFeature.cta && (
                <button type="button" className="ss-link" style={heroStyles.featureCta} onClick={onExplore}>
                  {heroFeature.cta} <span className="arrow">→</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* primary call to action */}
      <div style={heroStyles.ctaWrap}>
        <button className="ss-btn ss-btn--primary" onClick={onExplore}>
          Explore Collection
        </button>
      </div>
    </header>
  );
}

const heroStyles: Record<string, CSSProperties> = {
  // Layout-critical positioning lives in responsive.css; these are cosmetic only.
  headlineWrap: { marginBottom: "1vw" },
  col: { display: "flex", flexDirection: "column", gap: 18 },
  colRight: {
    display: "flex",
    flexDirection: "column",
    gap: 22,
    justifyContent: "space-between",
    alignSelf: "stretch",
  },
  featureCta: { marginTop: 12 },
  // Lift the emphasised feature up off the bottom so the gap to the rows above
  // is a touch smaller than full space-between.
  heroFeatureRow: { marginBottom: "8%" },
  eiffel: {
    width: 92,
    height: 92,
    objectFit: "contain",
    padding: 16,
    boxSizing: "border-box",
    borderRadius: "var(--r-pill)",
    background: "var(--glass-fill)",
    border: "1px solid var(--glass-border)",
    backdropFilter: "var(--glass-blur)",
    WebkitBackdropFilter: "var(--glass-blur)",
  },
  lead: { color: "var(--fg2)", margin: 0 },
  ctaWrap: {
    display: "flex",
    justifyContent: "center",
    marginTop: 28,
    position: "relative",
    zIndex: 5,
  },
};
