"use client";

import { COPY, t } from "@/lib/i18n";
import { useLang } from "./LangContext";

export default function Footer() {
  const { lang } = useLang();
  return (
    <footer
      className="relative w-full"
      style={{ padding: "100px 0 56px", borderTop: "1px solid var(--line)" }}
    >
      <div className="max-w-wide mx-auto px-6 md:px-12">
        <p
          className="font-display italic text-center"
          style={{
            fontSize: "clamp(22px, 3vw, 38px)",
            color: "var(--ink)",
            lineHeight: 1.35,
            maxWidth: "26ch",
            margin: "0 auto",
          }}
        >
          {t(COPY.section.footerCoda, lang)}
        </p>
        <div
          className="mt-14 flex flex-col md:flex-row md:items-center md:justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.22em]"
          style={{ color: "var(--ink-faint)" }}
        >
          <div>{t(COPY.section.footerNote, lang)}</div>
          <div className="flex gap-5">
            <a href="https://psyverse.fun" target="_blank" rel="noopener" className="hover:text-[var(--gold)]">
              psyverse.fun
            </a>
            <a href="https://psyverse.fun/atlas" target="_blank" rel="noopener" className="hover:text-[var(--gold)]">
              Atlas
            </a>
            <a href="https://github.com/gewenbo888/five-worlds" target="_blank" rel="noopener" className="hover:text-[var(--gold)]">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
