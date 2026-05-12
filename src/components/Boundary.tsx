"use client";

import { COPY, t } from "@/lib/i18n";
import { useLang } from "./LangContext";

/**
 * The "fuzziest seam" of the framework — the section placed between
 * the Mental and Social worlds, which both contain "narrative".
 */
export default function Boundary() {
  const { lang } = useLang();
  return (
    <section
      className="relative w-full"
      style={{ padding: "120px 0", borderTop: "1px solid var(--line)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, rgba(180,138,217,0.05) 0%, transparent 30%, rgba(212,162,90,0.05) 100%)",
        }}
      />
      <div className="relative max-w-wide mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <div className="eyebrow">{t(COPY.section.boundaryEyebrow, lang)}</div>
          {/* Seam glyph — violet on one side, amber on the other */}
          <svg width="100%" viewBox="0 0 320 200" className="mt-6 max-w-[300px]" aria-hidden>
            <defs>
              <linearGradient id="seam" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#b48ad9" stopOpacity="0.9" />
                <stop offset="48%" stopColor="#b48ad9" stopOpacity="0.4" />
                <stop offset="52%" stopColor="#d4a25a" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#d4a25a" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <circle cx="80" cy="100" r="58" fill="none" stroke="#b48ad9" strokeWidth="1" opacity="0.7" />
            <circle cx="240" cy="100" r="58" fill="none" stroke="#d4a25a" strokeWidth="1" opacity="0.7" />
            <ellipse cx="160" cy="100" rx="38" ry="58" fill="url(#seam)" opacity="0.35" />
            <text x="80" y="105" textAnchor="middle" fill="#b48ad9" style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontSize: "16px" }}>
              {lang === "en" ? "Mental" : "心 智"}
            </text>
            <text x="240" y="105" textAnchor="middle" fill="#d4a25a" style={{ fontFamily: "Fraunces, serif", fontStyle: "italic", fontSize: "16px" }}>
              {lang === "en" ? "Social" : "社 会"}
            </text>
            <text x="160" y="170" textAnchor="middle" fill="var(--ink-dim)" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "9.5px", letterSpacing: "0.22em", textTransform: "uppercase" }}>
              {lang === "en" ? "narrative" : "叙 事"}
            </text>
          </svg>
        </div>
        <div className="md:col-span-8">
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(28px, 3.6vw, 48px)",
              fontWeight: 300,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            {t(COPY.section.boundaryTitle, lang)}
          </h2>
          <p
            className="mt-6 font-display italic"
            style={{ fontSize: "clamp(17px, 1.6vw, 22px)", color: "var(--ink)", lineHeight: 1.55, maxWidth: "60ch" }}
          >
            {t(COPY.section.boundaryBody, lang)}
          </p>
        </div>
      </div>
    </section>
  );
}
