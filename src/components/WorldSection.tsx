"use client";

import { useEffect, useRef } from "react";
import { WORLDS, COPY, type WorldKey, t } from "@/lib/i18n";
import { useLang } from "./LangContext";

type Props = { worldKey: WorldKey };

export default function WorldSection({ worldKey }: Props) {
  const { lang } = useLang();
  const w = WORLDS[worldKey];
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      c.width = c.clientWidth * dpr;
      c.height = c.clientHeight * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    const render = effectFor(worldKey, ctx, () => ({ w: c.width, h: c.height, accent: w.accent, accentDeep: w.accentDeep }));
    let t0 = performance.now();
    const loop = () => {
      const now = performance.now();
      render((now - t0) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [worldKey, w.accent, w.accentDeep]);

  return (
    <section
      id={worldKey}
      className="relative w-full overflow-hidden"
      style={{ padding: "140px 0", borderTop: "1px solid var(--line)" }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.55 }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 80% 20%, ${hexA(w.accent, 0.08)} 0%, transparent 60%)`,
        }}
      />
      <div className="relative max-w-wide mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-8">
        <div className="md:col-span-3">
          <div
            className="font-display italic"
            style={{
              fontSize: "clamp(72px, 9vw, 132px)",
              lineHeight: 0.85,
              color: w.accent,
              fontWeight: 200,
              letterSpacing: "-0.04em",
            }}
          >
            {w.number}
          </div>
          <div className="eyebrow mt-3" style={{ color: hexA(w.accent, 0.55) }}>
            {t(COPY.section.worldLabel, lang)}
          </div>
        </div>
        <div className="md:col-span-6">
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(32px, 4vw, 56px)",
              fontWeight: 300,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
            }}
          >
            {t(w.name, lang)}
          </h2>
          <p
            className="mt-3 font-display italic"
            style={{ fontSize: "clamp(17px, 1.6vw, 22px)", color: "var(--ink-dim)", maxWidth: "44ch", lineHeight: 1.45 }}
          >
            {t(w.oneLine, lang)}
          </p>
          <p className="mt-6 max-w-prose" style={{ color: "var(--ink-dim)" }}>
            {t(w.longDef, lang)}
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-6">
            <div>
              <div className="eyebrow mb-1" style={{ color: hexA(w.accent, 0.55) }}>{t(COPY.section.units, lang)}</div>
              <div className="font-mono text-[12px] tracking-wider" style={{ color: "var(--ink)" }}>{t(w.units, lang)}</div>
            </div>
            <div>
              <div className="eyebrow mb-1" style={{ color: hexA(w.accent, 0.55) }}>{t(COPY.section.governedBy, lang)}</div>
              <div className="font-mono text-[12px] tracking-wider" style={{ color: "var(--ink)" }}>{t(w.governedBy, lang)}</div>
            </div>
          </div>
          <blockquote
            className="mt-10 pl-5 font-display italic"
            style={{
              borderLeft: `2px solid ${w.accent}`,
              color: "var(--ink)",
              fontSize: "clamp(18px, 1.8vw, 24px)",
              fontWeight: 400,
              lineHeight: 1.45,
              maxWidth: "48ch",
            }}
          >
            {t(w.quote, lang)}
          </blockquote>
        </div>
        <div className="md:col-span-3 flex flex-col gap-6">
          <div>
            <div className="eyebrow mb-3">{t(COPY.section.characteristics, lang)}</div>
            <ul className="space-y-1.5" style={{ color: "var(--ink-dim)" }}>
              {(lang === "en" ? w.characteristics.en : w.characteristics.zh).map((c, i) => (
                <li key={i} className="font-mono text-[12px] tracking-wider">
                  <span style={{ color: w.accent }}>·</span> {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="eyebrow mb-3">{t(COPY.section.examples, lang)}</div>
            <div className="flex flex-wrap gap-1.5">
              {(lang === "en" ? w.examples.en : w.examples.zh).map((e, i) => (
                <span
                  key={i}
                  className="font-mono text-[11px] px-2 py-1 rounded-full"
                  style={{
                    border: `1px solid ${hexA(w.accent, 0.35)}`,
                    color: hexA(w.accent, 0.95),
                  }}
                >
                  {e}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function hexA(hex: string, a: number) {
  const m = hex.match(/^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);
  if (!m) return hex;
  const r = parseInt(m[1], 16), g = parseInt(m[2], 16), b = parseInt(m[3], 16);
  return `rgba(${r},${g},${b},${a})`;
}

// === Per-world background renderers ===

type Env = { w: number; h: number; accent: string; accentDeep: string };
type Renderer = (t: number) => void;

function effectFor(
  worldKey: WorldKey,
  ctx: CanvasRenderingContext2D,
  env: () => Env
): Renderer {
  switch (worldKey) {
    case "physical": return physicalCosmos(ctx, env);
    case "biological": return biologicalHelix(ctx, env);
    case "mental": return mentalNeural(ctx, env);
    case "computational": return computationalGrid(ctx, env);
    case "social": return socialGraph(ctx, env);
  }
}

// Physical — drifting starfield with rare bright stars
function physicalCosmos(ctx: CanvasRenderingContext2D, getEnv: () => Env): Renderer {
  const N = 350;
  const stars = Array.from({ length: N }, () => ({
    x: Math.random(), y: Math.random(),
    s: Math.random() < 0.04 ? Math.random() * 2.5 + 1.5 : Math.random() * 1.1 + 0.2,
    v: Math.random() * 0.0008 + 0.0001,
    p: Math.random() * Math.PI * 2,
  }));
  return (t: number) => {
    const { w, h, accent } = getEnv();
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.x = (s.x + s.v) % 1.05;
      const x = s.x * w;
      const y = s.y * h + Math.sin(t * 0.3 + s.p) * 1.2;
      const tw = 0.55 + Math.sin(t * 1.3 + s.p) * 0.35;
      ctx.beginPath();
      ctx.fillStyle = s.s > 1.4 ? accent : `rgba(236,228,211,${tw})`;
      ctx.arc(x, y, s.s, 0, Math.PI * 2);
      ctx.fill();
    }
  };
}

// Biological — double helix strands of nucleotides, drifting, pairing up
function biologicalHelix(ctx: CanvasRenderingContext2D, getEnv: () => Env): Renderer {
  return (t: number) => {
    const { w, h, accent, accentDeep } = getEnv();
    ctx.clearRect(0, 0, w, h);
    const strandCount = 6;
    for (let s = 0; s < strandCount; s++) {
      const cy = ((s + 0.5) / strandCount) * h;
      const amp = h / strandCount / 2.4;
      const phase = s * 0.7 + t * 0.4;
      const step = 14;
      for (let x = 0; x < w; x += step) {
        const u = x / w;
        const y1 = cy + Math.sin(u * 12 + phase) * amp;
        const y2 = cy + Math.sin(u * 12 + phase + Math.PI) * amp;
        // Backbone strands
        ctx.fillStyle = `rgba(143,184,114,${0.45 + 0.15 * Math.sin(u * 18 + phase)})`;
        ctx.beginPath(); ctx.arc(x, y1, 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(143,184,114,${0.45 + 0.15 * Math.cos(u * 18 + phase)})`;
        ctx.beginPath(); ctx.arc(x, y2, 1.8, 0, Math.PI * 2); ctx.fill();
        // Rungs every few steps
        if ((Math.round(x / step) % 3) === 0) {
          const distance = Math.abs(y1 - y2);
          const closeness = Math.max(0, 1 - distance / (amp * 2));
          ctx.strokeStyle = `rgba(236,228,211,${0.08 * closeness})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y2); ctx.stroke();
        }
      }
    }
  };
}

// Mental — soft neural pulses on a flowing graph
function mentalNeural(ctx: CanvasRenderingContext2D, getEnv: () => Env): Renderer {
  const N = 26;
  const nodes = Array.from({ length: N }, () => ({
    x: Math.random(), y: Math.random(),
    vx: (Math.random() - 0.5) * 0.0004,
    vy: (Math.random() - 0.5) * 0.0004,
  }));
  return (t: number) => {
    const { w, h, accent } = getEnv();
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.x += n.vx + Math.sin(t * 0.2 + n.y * 10) * 0.0002;
      n.y += n.vy + Math.cos(t * 0.2 + n.x * 10) * 0.0002;
      if (n.x < 0 || n.x > 1) n.vx *= -1;
      if (n.y < 0 || n.y > 1) n.vy *= -1;
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const d = Math.hypot(dx, dy);
        if (d < 0.18) {
          ctx.strokeStyle = `rgba(180,138,217,${0.18 * (1 - d / 0.18)})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x * w, nodes[i].y * h);
          ctx.lineTo(nodes[j].x * w, nodes[j].y * h);
          ctx.stroke();
        }
      }
    }
    for (const n of nodes) {
      const pulse = 1.6 + Math.sin(t * 1.4 + n.x * 6) * 1.2;
      ctx.beginPath();
      ctx.fillStyle = accent;
      ctx.arc(n.x * w, n.y * h, pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  };
}

// Computational — moving columns of binary-ish glyphs
function computationalGrid(ctx: CanvasRenderingContext2D, getEnv: () => Env): Renderer {
  const cols = 80;
  const drops = Array.from({ length: cols }, () => Math.random() * 1.5);
  const chars = "01 ▮▯◇◆ ⌘∴";
  return (t: number) => {
    const { w, h, accent } = getEnv();
    ctx.fillStyle = "rgba(7,7,10,0.18)";
    ctx.fillRect(0, 0, w, h);
    ctx.font = "11px JetBrains Mono, monospace";
    for (let i = 0; i < cols; i++) {
      const x = (i / cols) * w + 4;
      drops[i] += 0.02 + (i % 7) * 0.004;
      const yy = (drops[i] % 1.6) * h;
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.75;
      ctx.fillText(chars[(Math.floor(t * 5 + i) | 0) % chars.length], x, yy);
      ctx.globalAlpha = 0.18;
      for (let k = 1; k < 12; k++) {
        ctx.fillText(chars[((Math.floor(t * 5 + i - k) | 0) + 99) % chars.length], x, yy - k * 14);
      }
    }
    ctx.globalAlpha = 1;
  };
}

// Social — institutional graph: dense, layered, drifting
function socialGraph(ctx: CanvasRenderingContext2D, getEnv: () => Env): Renderer {
  const N = 38;
  const nodes = Array.from({ length: N }, () => ({
    x: Math.random(),
    y: Math.random(),
    s: Math.random() < 0.18 ? 4 : 2.2,
    phase: Math.random() * Math.PI * 2,
  }));
  const links: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const k = 2 + ((i * 7) % 3);
    for (let j = 0; j < k; j++) {
      const partner = (i + 1 + ((i * 13 + j * 5) % (N - 1))) % N;
      if (partner !== i) links.push([i, partner]);
    }
  }
  return (t: number) => {
    const { w, h, accent } = getEnv();
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.x += Math.cos(t * 0.15 + n.phase) * 0.0005;
      n.y += Math.sin(t * 0.18 + n.phase) * 0.0005;
    }
    ctx.lineWidth = 0.8;
    ctx.strokeStyle = `rgba(212,162,90,0.18)`;
    for (const [a, b] of links) {
      ctx.beginPath();
      ctx.moveTo(nodes[a].x * w, nodes[a].y * h);
      ctx.lineTo(nodes[b].x * w, nodes[b].y * h);
      ctx.stroke();
    }
    for (const n of nodes) {
      ctx.beginPath();
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.85;
      ctx.arc(n.x * w, n.y * h, n.s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
}
