"use client";

import { useState, useMemo } from "react";
import { classify, SUGGESTIONS } from "@/lib/problems";
import { COPY, WORLDS, type WorldKey, t } from "@/lib/i18n";
import { useLang } from "./LangContext";

export default function ProblemClassifier() {
  const { lang } = useLang();
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState("");

  const result = useMemo(() => (submitted ? classify(submitted) : null), [submitted]);

  return (
    <section id="classifier" className="relative" style={{ padding: "140px 0", borderTop: "1px solid var(--line)" }}>
      <div className="max-w-wide mx-auto px-6 md:px-12">
        <div className="eyebrow">§ 07 · Classifier</div>
        <h2 className="font-display mt-3" style={{ fontSize: "clamp(32px, 4.5vw, 64px)", fontWeight: 300, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
          {t(COPY.section.classifierTitle, lang)}
        </h2>
        <p className="mt-4 font-display italic max-w-3xl" style={{ fontSize: "clamp(17px, 1.6vw, 22px)", color: "var(--ink-dim)" }}>
          {t(COPY.section.classifierLede, lang)}
        </p>

        <form
          className="mt-10 flex items-center gap-3 border-b pb-2"
          style={{ borderColor: "var(--line)" }}
          onSubmit={(e) => { e.preventDefault(); setSubmitted(input); }}
        >
          <span className="font-mono text-[18px]" style={{ color: "var(--gold)" }}>⌕</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t(COPY.section.classifierPlaceholder, lang)}
            className="flex-1 bg-transparent outline-none font-serif"
            style={{ color: "var(--ink)", fontSize: 22 }}
            autoComplete="off"
          />
          <button
            type="submit"
            className="font-mono text-[10px] uppercase tracking-[0.22em] px-4 py-2 rounded"
            style={{ color: "var(--gold)", border: "1px solid var(--line)" }}
          >
            {t(COPY.section.classifierSubmit, lang)} →
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s, i) => (
            <button
              key={i}
              onClick={() => { setInput(t(s, lang)); setSubmitted(t(s, lang)); }}
              className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full"
              style={{
                color: "var(--ink-dim)",
                border: "1px solid var(--line)",
                background: "rgba(13,13,18,0.4)",
              }}
            >
              {t(s, lang)}
            </button>
          ))}
        </div>

        {result && (
          <div className="mt-14 grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
              <div className="eyebrow mb-2">{t(COPY.section.classifierResultHeader, lang)}</div>
              <div className="font-display" style={{ fontSize: 36, fontWeight: 400, lineHeight: 1.1 }}>
                {t(result.canonical, lang)}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {result.primary.map((w) => (
                  <span
                    key={w}
                    className="font-mono text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 rounded"
                    style={{
                      color: WORLDS[w].accent,
                      border: `1px solid ${WORLDS[w].accent}`,
                    }}
                  >
                    {lang === "en" ? WORLDS[w].name.en : WORLDS[w].name.zh}
                  </span>
                ))}
              </div>
              <div className="mt-8 space-y-3">
                {(Object.keys(WORLDS) as WorldKey[]).map((w) => {
                  const weight = result.weights[w];
                  return (
                    <div key={w}>
                      <div className="flex justify-between items-baseline mb-1 font-mono text-[10px] uppercase tracking-[0.2em]">
                        <span style={{ color: WORLDS[w].accent }}>
                          {lang === "en" ? WORLDS[w].name.en.replace("The ", "").replace(" World", "") : WORLDS[w].name.zh.replace(/\s/g, "").replace("世界", "")}
                        </span>
                        <span style={{ color: "var(--ink-faint)" }}>{Math.round(weight * 100)}%</span>
                      </div>
                      <div className="h-[3px] w-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                        <div
                          className="h-full transition-all duration-700"
                          style={{ width: `${weight * 100}%`, background: WORLDS[w].accent, boxShadow: `0 0 10px ${WORLDS[w].accent}` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="md:col-span-7">
              <div className="eyebrow mb-2">{t(COPY.section.classifierExplanationHeader, lang)}</div>
              <p className="font-display italic" style={{ fontSize: "clamp(18px, 2vw, 26px)", color: "var(--ink)", lineHeight: 1.45, maxWidth: "48ch" }}>
                {t(result.explanation, lang)}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
