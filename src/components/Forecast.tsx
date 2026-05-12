"use client";

import { useMemo, useState } from "react";
import { COPY, t } from "@/lib/i18n";
import { useLang } from "./LangContext";

type Lever = { key: string; en: string; zh: string; lo: { en: string; zh: string }; hi: { en: string; zh: string } };

const LEVERS: Lever[] = [
  {
    key: "ai",
    en: "AI capability growth",
    zh: "AI 能力增速",
    lo: { en: "stalled", zh: "停滞" },
    hi: { en: "compounding", zh: "复利" },
  },
  {
    key: "coordination",
    en: "Social coordination",
    zh: "社会协调",
    lo: { en: "fragmented", zh: "碎片化" },
    hi: { en: "global", zh: "全球性" },
  },
  {
    key: "energy",
    en: "Energy abundance",
    zh: "能源充裕度",
    lo: { en: "scarce", zh: "稀缺" },
    hi: { en: "abundant", zh: "充裕" },
  },
  {
    key: "meaning",
    en: "Shared meaning",
    zh: "共同意义",
    lo: { en: "atomized", zh: "原子化" },
    hi: { en: "renewed", zh: "重塑" },
  },
];

type Scenario = {
  id: string;
  en: { name: string; line: string };
  zh: { name: string; line: string };
  score: (v: Record<string, number>) => number;
  color: string;
};

const SCENARIOS: Scenario[] = [
  {
    id: "synthesis",
    en: { name: "Synthesis", line: "AI extends cognition. Institutions update. Energy flows. Meaning re-roots in something larger than the self. The four worlds align." },
    zh: { name: "合 流", line: "AI 扩展认知。制度跟上。能源充裕。意义在自我之外重新扎根。四世界对齐。" },
    score: (v) => v.ai * 0.7 + v.coordination * 0.9 + v.energy * 0.7 + v.meaning * 1.0,
    color: "#e6c071",
  },
  {
    id: "techno",
    en: { name: "Techno-feudalism", line: "Capability without coordination. The computational world swallows the social. A small caste owns the meaning machine; the rest rent attention." },
    zh: { name: "技术封建", line: "能力高涨而协调缺席。计算世界吞噬社会世界。少数人拥有意义之机，多数人租用注意力。" },
    score: (v) => v.ai * 1.0 + (1 - v.coordination) * 0.9 + v.energy * 0.4 + (1 - v.meaning) * 0.6,
    color: "#5fbfa9",
  },
  {
    id: "fracture",
    en: { name: "The Long Fracture", line: "Energy shortage, institutional decay, meaning vacuum. Each world retreats inward. Coordination at planetary scale becomes impossible." },
    zh: { name: "漫 长 断 裂", line: "能源匮乏、制度衰朽、意义真空。每个世界向内退缩。行星级协调成为不可能。" },
    score: (v) => (1 - v.coordination) * 0.9 + (1 - v.energy) * 1.0 + (1 - v.meaning) * 0.8 + (1 - v.ai) * 0.3,
    color: "#b14d42",
  },
  {
    id: "stewardship",
    en: { name: "Stewardship", line: "AI is slowed and shepherded. Institutions invest in care over speed. The physical world is repaired. Quiet, durable, less heroic — more livable." },
    zh: { name: "守 护", line: "AI 被减速并被护育。制度选择关怀而非速度。物理世界被修复。安静、持久、不那么英雄主义——更宜居。" },
    score: (v) => (1 - v.ai) * 0.6 + v.coordination * 0.9 + v.energy * 0.6 + v.meaning * 0.9,
    color: "#6ea8c8",
  },
];

export default function Forecast() {
  const { lang } = useLang();
  const [v, setV] = useState<Record<string, number>>({ ai: 0.7, coordination: 0.4, energy: 0.5, meaning: 0.4 });

  const ranked = useMemo(() => SCENARIOS.map((s) => ({ ...s, s: s.score(v) })).sort((a, b) => b.s - a.s), [v]);
  const total = ranked.reduce((sum, r) => sum + r.s, 0);
  const top = ranked[0];

  return (
    <section id="forecast" className="relative" style={{ padding: "140px 0", borderTop: "1px solid var(--line)" }}>
      <div className="max-w-wide mx-auto px-6 md:px-12">
        <div className="eyebrow">§ 09 · Forecast</div>
        <h2 className="font-display mt-3" style={{ fontSize: "clamp(32px, 4.5vw, 64px)", fontWeight: 300, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
          {t(COPY.section.forecastTitle, lang)}
        </h2>
        <p className="mt-4 font-display italic max-w-3xl" style={{ fontSize: "clamp(17px, 1.6vw, 22px)", color: "var(--ink-dim)" }}>
          {t(COPY.section.forecastLede, lang)}
        </p>

        <div className="mt-14 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-6">
            {LEVERS.map((l) => (
              <div key={l.key}>
                <div className="flex justify-between items-baseline font-mono text-[10px] uppercase tracking-[0.2em] mb-1.5">
                  <span style={{ color: "var(--ink-dim)" }}>{lang === "en" ? l.lo.en : l.lo.zh}</span>
                  <span style={{ color: "var(--gold)" }}>{lang === "en" ? l.en : l.zh}</span>
                  <span style={{ color: "var(--ink-dim)", textAlign: "right" }}>{lang === "en" ? l.hi.en : l.hi.zh}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={v[l.key]}
                  onChange={(e) => setV((cur) => ({ ...cur, [l.key]: parseFloat(e.target.value) }))}
                  className="fw-slider"
                />
              </div>
            ))}
            <style jsx>{`
              .fw-slider {
                appearance: none; width: 100%;
                background: transparent; cursor: pointer;
              }
              .fw-slider::-webkit-slider-runnable-track {
                height: 2px;
                background: rgba(201,162,75,0.18);
              }
              .fw-slider::-moz-range-track {
                height: 2px;
                background: rgba(201,162,75,0.18);
              }
              .fw-slider::-webkit-slider-thumb {
                appearance: none;
                width: 16px; height: 16px;
                border-radius: 50%;
                background: #c9a24b;
                margin-top: -7px;
                box-shadow: 0 0 14px #c9a24b;
                border: 1px solid rgba(7,7,10,0.7);
              }
              .fw-slider::-moz-range-thumb {
                width: 16px; height: 16px;
                border-radius: 50%;
                background: #c9a24b;
                border: 1px solid rgba(7,7,10,0.7);
              }
            `}</style>
          </div>

          <div className="md:col-span-7">
            <div className="eyebrow mb-2">{t(COPY.section.forecastHeader, lang)}</div>
            <div className="font-display" style={{ fontSize: 56, fontWeight: 400, lineHeight: 1, color: top.color, transition: "color .4s" }}>
              {lang === "en" ? top.en.name : top.zh.name}
            </div>
            <p className="mt-4 font-display italic" style={{ fontSize: "clamp(18px, 2vw, 24px)", color: "var(--ink)", lineHeight: 1.5, maxWidth: "52ch" }}>
              {lang === "en" ? top.en.line : top.zh.line}
            </p>

            <div className="mt-10 space-y-3">
              {ranked.map((r) => (
                <div key={r.id}>
                  <div className="flex justify-between items-baseline font-mono text-[10px] uppercase tracking-[0.22em] mb-1">
                    <span style={{ color: r.color }}>{lang === "en" ? r.en.name : r.zh.name}</span>
                    <span style={{ color: "var(--ink-faint)" }}>{Math.round((r.s / total) * 100)}%</span>
                  </div>
                  <div className="h-[3px] w-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <div
                      className="h-full transition-all duration-700"
                      style={{ width: `${(r.s / total) * 100}%`, background: r.color, boxShadow: `0 0 10px ${r.color}` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
