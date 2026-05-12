"use client";

import { useEffect, useMemo, useState } from "react";
import { TIMELINE, type TimelineEvent } from "@/lib/timeline";
import { COPY, WORLDS, type WorldKey, t } from "@/lib/i18n";
import { useLang } from "./LangContext";

function yearsAgoLabel(y: number, lang: "en" | "zh"): string {
  if (y <= 0) return lang === "en" ? `+${Math.abs(y)} y` : `+${Math.abs(y)} 年`;
  if (y >= 1e9) return `${(y / 1e9).toFixed(1)} ${lang === "en" ? "Gy" : "亿年"}`;
  if (y >= 1e6) return `${(y / 1e6).toFixed(0)} ${lang === "en" ? "My" : "百万年"}`;
  if (y >= 1e3) return `${(y / 1e3).toFixed(1)} ${lang === "en" ? "ky" : "千年"}`;
  return `${y} ${lang === "en" ? "y" : "年"}`;
}

export default function CivilizationTimeline() {
  const { lang } = useLang();
  const [hovered, setHovered] = useState<TimelineEvent | null>(null);

  const sorted = useMemo(() => [...TIMELINE].sort((a, b) => a.pos - b.pos), []);

  return (
    <section id="timeline" className="relative" style={{ padding: "140px 0", borderTop: "1px solid var(--line)" }}>
      <div className="max-w-wide mx-auto px-6 md:px-12">
        <div className="eyebrow">§ 06 · Timeline</div>
        <h2 className="font-display mt-3" style={{ fontSize: "clamp(32px, 4.5vw, 64px)", fontWeight: 300, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
          {t(COPY.section.timelineTitle, lang)}
        </h2>
        <p className="mt-4 font-display italic max-w-3xl" style={{ fontSize: "clamp(17px, 1.6vw, 22px)", color: "var(--ink-dim)" }}>
          {t(COPY.section.timelineLede, lang)}
        </p>

        <div className="mt-14 relative" style={{ height: 380 }}>
          {/* Backbone */}
          <div className="absolute left-0 right-0" style={{ top: "50%", height: 1, background: "linear-gradient(90deg, transparent 0%, rgba(201,162,75,0.4) 10%, rgba(201,162,75,0.4) 90%, transparent 100%)" }} />

          {/* Labels: left = Big Bang, middle = ~today, right = future */}
          <div className="absolute" style={{ left: 0, top: "calc(50% + 24px)" }}>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--ink-faint)" }}>
              {lang === "en" ? "13.8 Gy ago" : "138 亿 年 前"}
            </div>
            <div className="font-display italic" style={{ fontSize: 14, color: "var(--ink-dim)" }}>{t(COPY.section.timelineBigBang, lang)}</div>
          </div>
          <div className="absolute" style={{ right: "5%", top: "calc(50% + 24px)", textAlign: "right" }}>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--ink-faint)" }}>{t(COPY.section.timelineFuture, lang)}</div>
            <div className="font-display italic" style={{ fontSize: 14, color: "var(--ink-dim)" }}>{t(COPY.section.timelineAICiv, lang)}</div>
          </div>

          {/* Event ticks */}
          {sorted.map((e, i) => {
            const left = `${Math.min(Math.max(e.pos * 95, 0), 100)}%`;
            const upper = i % 2 === 0;
            return (
              <div key={i} className="absolute" style={{ left, top: 0, height: "100%" }}>
                <div className="relative w-px h-full">
                  <div
                    className="absolute"
                    style={{
                      left: -3,
                      top: "calc(50% - 4px)",
                      width: 7, height: 7,
                      borderRadius: "50%",
                      background: WORLDS[e.worlds[e.worlds.length - 1]].accent,
                      boxShadow: `0 0 14px ${WORLDS[e.worlds[e.worlds.length - 1]].accent}`,
                    }}
                  />
                  <button
                    onMouseEnter={() => setHovered(e)}
                    onMouseLeave={() => setHovered((cur) => (cur === e ? null : cur))}
                    onFocus={() => setHovered(e)}
                    onBlur={() => setHovered((cur) => (cur === e ? null : cur))}
                    className="absolute -left-12 w-24 text-center font-mono text-[10px] uppercase tracking-[0.18em] hover:text-[var(--gold)] focus:outline-none"
                    style={{
                      top: upper ? "calc(50% - 70px)" : "calc(50% + 16px)",
                      color: "var(--ink-dim)",
                      lineHeight: 1.4,
                    }}
                  >
                    <span style={{ color: WORLDS[e.worlds[e.worlds.length - 1]].accent }}>{t(e.label, lang)}</span>
                    <br />
                    <span style={{ color: "var(--ink-faint)" }}>{yearsAgoLabel(e.yearsAgo, lang)}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 min-h-[120px]">
          {hovered ? (
            <div className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-3 flex flex-col gap-2">
                {hovered.worlds.map((w) => (
                  <span
                    key={w}
                    className="font-mono text-[10px] uppercase tracking-[0.22em] inline-flex items-center gap-2"
                    style={{ color: WORLDS[w].accent }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: WORLDS[w].accent, display: "inline-block" }} />
                    {lang === "en" ? WORLDS[w].name.en : WORLDS[w].name.zh}
                  </span>
                ))}
              </div>
              <div className="md:col-span-9">
                <div className="font-display" style={{ fontSize: 28, color: "var(--ink)", lineHeight: 1.2, fontWeight: 400 }}>
                  {t(hovered.label, lang)}
                </div>
                <div className="font-mono text-[11px] mt-1" style={{ color: "var(--ink-faint)" }}>
                  {yearsAgoLabel(hovered.yearsAgo, lang)} {hovered.yearsAgo <= 0 ? t(COPY.section.timelineFromNow, lang) : t(COPY.section.timelineAgo, lang)}
                </div>
                <p className="mt-4 max-w-3xl" style={{ color: "var(--ink-dim)" }}>{t(hovered.detail, lang)}</p>
              </div>
            </div>
          ) : (
            <p className="font-display italic" style={{ color: "var(--ink-faint)", fontSize: 18 }}>
              {t(COPY.section.timelineHover, lang)}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
