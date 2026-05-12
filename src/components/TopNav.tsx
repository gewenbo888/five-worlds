"use client";

import { useEffect, useState } from "react";
import { useLang } from "./LangContext";
import { COPY, t } from "@/lib/i18n";

const ANCHORS: { id: string; key: keyof typeof COPY.nav }[] = [
  { id: "physical", key: "physical" },
  { id: "biological", key: "biological" },
  { id: "mental", key: "mental" },
  { id: "computational", key: "computational" },
  { id: "social", key: "social" },
  { id: "interactions", key: "interactions" },
  { id: "timeline", key: "timeline" },
  { id: "classifier", key: "classifier" },
  { id: "lab", key: "lab" },
  { id: "forecast", key: "forecast" },
];

export default function TopNav() {
  const { lang, setLang } = useLang();
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      let cur = "";
      for (const a of ANCHORS) {
        const el = document.getElementById(a.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.4) cur = a.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-8 py-3"
      style={{
        background: scrolled ? "rgba(7, 7, 10, 0.78)" : "rgba(7, 7, 10, 0.35)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        borderBottom: `1px solid ${scrolled ? "rgba(201,162,75,0.18)" : "transparent"}`,
        transition: "background .3s, border-color .3s",
      }}
    >
      <a href="#top" className="flex items-center gap-3 shrink-0">
        <FourDotsGlyph />
        <span className="font-display italic text-[15px]" style={{ color: "var(--gold)" }}>
          {t(COPY.brand, lang)}
        </span>
      </a>
      <nav className="hidden md:flex items-center gap-0 text-[10px] font-mono uppercase tracking-[0.18em]">
        {ANCHORS.map((a) => (
          <a
            key={a.id}
            href={`#${a.id}`}
            className="px-2.5 py-1.5 rounded-sm transition-colors"
            style={{
              color: active === a.id ? "var(--gold)" : "var(--ink-dim)",
            }}
          >
            {t(COPY.nav[a.key], lang)}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2 font-mono text-[10px]">
        <button
          onClick={() => setLang("en")}
          className="px-2 py-1 rounded"
          style={{ color: lang === "en" ? "var(--gold)" : "var(--ink-faint)" }}
          aria-pressed={lang === "en"}
        >
          EN
        </button>
        <span style={{ color: "var(--ink-faint)" }}>/</span>
        <button
          onClick={() => setLang("zh")}
          className="px-2 py-1 rounded font-cjk"
          style={{ color: lang === "zh" ? "var(--gold)" : "var(--ink-faint)" }}
          aria-pressed={lang === "zh"}
        >
          中文
        </button>
      </div>
    </header>
  );
}

function FourDotsGlyph() {
  // Five dots in a pentagon, with faint connecting lines between adjacent ones.
  const cx = 11, cy = 11.6, r = 7.2;
  const pts = [0, 1, 2, 3, 4].map((i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
  });
  const colors = ["#6ea8c8", "#8fb872", "#b48ad9", "#5fbfa9", "#d4a25a"];
  return (
    <svg width="24" height="24" viewBox="0 0 22 22" aria-hidden>
      {pts.map((p, i) => {
        const q = pts[(i + 1) % 5];
        return (
          <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#c9a24b" strokeWidth="0.45" opacity="0.32" />
        );
      })}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="2" fill={colors[i]} />
      ))}
    </svg>
  );
}
