"use client";

import { useMemo, useState } from "react";
import { COPY, t } from "@/lib/i18n";
import { useLang } from "./LangContext";

type Axis = { key: string; en: string; zh: string; left: { en: string; zh: string }; right: { en: string; zh: string }; color: string };

const AXES: Axis[] = [
  {
    key: "time",
    en: "Time",
    zh: "时间",
    left: { en: "rooted in the past", zh: "扎根过去" },
    right: { en: "leaning into the future", zh: "倾向未来" },
    color: "#6ea8c8",
  },
  {
    key: "meaning",
    en: "Meaning",
    zh: "意义",
    left: { en: "constructs meaning alone", zh: "独自建构意义" },
    right: { en: "borrows meaning from groups", zh: "向群体借取意义" },
    color: "#b48ad9",
  },
  {
    key: "abstraction",
    en: "Abstraction",
    zh: "抽象",
    left: { en: "thinks in stories", zh: "以故事思考" },
    right: { en: "thinks in systems", zh: "以系统思考" },
    color: "#5fbfa9",
  },
  {
    key: "agency",
    en: "Agency",
    zh: "能动性",
    left: { en: "shaped by environment", zh: "被环境塑造" },
    right: { en: "shapes the environment", zh: "塑造环境" },
    color: "#d4a25a",
  },
  {
    key: "uncertainty",
    en: "Uncertainty",
    zh: "不确定性",
    left: { en: "needs the world to settle", zh: "需要世界确定" },
    right: { en: "thrives where it is open", zh: "在开放中盛放" },
    color: "#c9a24b",
  },
];

const ARCHETYPES: { id: string; cond: (v: Record<string, number>) => number; en: string; zh: string; line: { en: string; zh: string } }[] = [
  {
    id: "seer",
    cond: (v) => v.time + (1 - v.abstraction) + v.uncertainty,
    en: "The Seer",
    zh: "见 者",
    line: { en: "Future-pulled, story-thinking, comfortable in the unknown.", zh: "向未来倾斜，以故事思考，在未知中安住。" },
  },
  {
    id: "builder",
    cond: (v) => v.agency + v.abstraction + v.time,
    en: "The Builder",
    zh: "建 造 者",
    line: { en: "System-thinking, future-leaning, environment-shaping.", zh: "系统化思考，向未来倾斜，重塑环境。" },
  },
  {
    id: "keeper",
    cond: (v) => (1 - v.time) + v.meaning + (1 - v.uncertainty),
    en: "The Keeper",
    zh: "守 护 者",
    line: { en: "Rooted in the past, drawing meaning from community, needs ground beneath the feet.", zh: "扎根过去，从群体中汲取意义，需要脚下的土地。" },
  },
  {
    id: "wanderer",
    cond: (v) => (1 - v.agency) + (1 - v.meaning) + v.uncertainty,
    en: "The Wanderer",
    zh: "漫 游 者",
    line: { en: "Carried by environment, self-authored meaning, at home in openness.", zh: "随环境而行，自己书写意义，在开放中安身。" },
  },
  {
    id: "architect",
    cond: (v) => v.abstraction + v.agency + (1 - v.uncertainty),
    en: "The Architect",
    zh: "建 筑 师",
    line: { en: "Designs systems, takes initiative, prefers structure over openness.", zh: "设计系统，主动行动，偏爱结构胜过开放。" },
  },
];

export default function ConsciousnessLab() {
  const { lang } = useLang();
  const [vals, setVals] = useState<Record<string, number>>({ time: 0.5, meaning: 0.5, abstraction: 0.5, agency: 0.5, uncertainty: 0.5 });

  const archetype = useMemo(() => {
    return ARCHETYPES.map((a) => ({ ...a, score: a.cond(vals) })).sort((a, b) => b.score - a.score)[0];
  }, [vals]);

  // Pentagon radar
  const cx = 200, cy = 200, R = 140;
  const points = AXES.map((axis, i) => {
    const a = (-Math.PI / 2) + (i * 2 * Math.PI) / AXES.length;
    const v = vals[axis.key];
    return { x: cx + Math.cos(a) * R * v, y: cy + Math.sin(a) * R * v, ax: Math.cos(a), ay: Math.sin(a), color: axis.color };
  });

  return (
    <section id="lab" className="relative" style={{ padding: "140px 0", borderTop: "1px solid var(--line)" }}>
      <div className="max-w-wide mx-auto px-6 md:px-12">
        <div className="eyebrow">§ 08 · Lab</div>
        <h2 className="font-display mt-3" style={{ fontSize: "clamp(32px, 4.5vw, 64px)", fontWeight: 300, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
          {t(COPY.section.labTitle, lang)}
        </h2>
        <p className="mt-4 font-display italic max-w-3xl" style={{ fontSize: "clamp(17px, 1.6vw, 22px)", color: "var(--ink-dim)" }}>
          {t(COPY.section.labLede, lang)}
        </p>

        <div className="mt-12 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5">
            <svg width="100%" viewBox="0 0 400 400" style={{ maxWidth: 460 }} aria-hidden>
              {/* Rings */}
              {[0.25, 0.5, 0.75, 1].map((r) => (
                <polygon
                  key={r}
                  fill="none"
                  stroke="rgba(201,162,75,0.12)"
                  strokeWidth={r === 1 ? 1.2 : 0.6}
                  points={AXES.map((_, i) => {
                    const a = (-Math.PI / 2) + (i * 2 * Math.PI) / AXES.length;
                    return `${cx + Math.cos(a) * R * r},${cy + Math.sin(a) * R * r}`;
                  }).join(" ")}
                />
              ))}
              {/* Axis lines */}
              {AXES.map((_, i) => {
                const a = (-Math.PI / 2) + (i * 2 * Math.PI) / AXES.length;
                return (
                  <line
                    key={i}
                    x1={cx} y1={cy}
                    x2={cx + Math.cos(a) * R} y2={cy + Math.sin(a) * R}
                    stroke="rgba(201,162,75,0.1)"
                  />
                );
              })}
              {/* Filled polygon */}
              <polygon
                points={points.map((p) => `${p.x},${p.y}`).join(" ")}
                fill="rgba(201,162,75,0.18)"
                stroke="#c9a24b"
                strokeWidth="1.5"
              />
              {/* Node dots */}
              {points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="4.5" fill={p.color} />
              ))}
              {/* Axis labels */}
              {AXES.map((axis, i) => {
                const a = (-Math.PI / 2) + (i * 2 * Math.PI) / AXES.length;
                const lx = cx + Math.cos(a) * (R + 28);
                const ly = cy + Math.sin(a) * (R + 28);
                return (
                  <text
                    key={i}
                    x={lx} y={ly}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="var(--ink-dim)"
                    style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase" }}
                  >
                    {lang === "en" ? axis.en : axis.zh}
                  </text>
                );
              })}
            </svg>

            <div className="mt-6">
              <div className="eyebrow mb-2">{t(COPY.section.labArchetype, lang)}</div>
              <div className="font-display" style={{ fontSize: 40, fontWeight: 400, lineHeight: 1.1, color: "var(--gold-bright)" }}>
                {lang === "en" ? archetype.en : archetype.zh}
              </div>
              <p className="mt-2 font-display italic" style={{ color: "var(--ink-dim)", fontSize: 18, maxWidth: "40ch" }}>
                {t(archetype.line, lang)}
              </p>
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            {AXES.map((axis) => (
              <div key={axis.key}>
                <div className="flex justify-between items-baseline font-mono text-[10px] uppercase tracking-[0.2em] mb-1.5">
                  <span style={{ color: "var(--ink-dim)" }}>{lang === "en" ? axis.left.en : axis.left.zh}</span>
                  <span style={{ color: axis.color }}>{lang === "en" ? axis.en : axis.zh}</span>
                  <span style={{ color: "var(--ink-dim)", textAlign: "right" }}>{lang === "en" ? axis.right.en : axis.right.zh}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={vals[axis.key]}
                  onChange={(e) => setVals((v) => ({ ...v, [axis.key]: parseFloat(e.target.value) }))}
                  className="fw-slider"
                  style={{ ["--c" as any]: axis.color }}
                />
              </div>
            ))}
            <style jsx>{`
              .fw-slider {
                appearance: none;
                width: 100%;
                background: transparent;
                cursor: pointer;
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
                background: var(--c);
                margin-top: -7px;
                box-shadow: 0 0 14px var(--c);
                border: 1px solid rgba(7,7,10,0.7);
              }
              .fw-slider::-moz-range-thumb {
                width: 16px; height: 16px;
                border-radius: 50%;
                background: var(--c);
                border: 1px solid rgba(7,7,10,0.7);
              }
            `}</style>
          </div>
        </div>
      </div>
    </section>
  );
}
