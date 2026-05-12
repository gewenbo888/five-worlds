"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as d3 from "d3";
import { COPY, WORLDS, type WorldKey, t } from "@/lib/i18n";
import { useLang } from "./LangContext";

type FlowKey = `${WorldKey}->${WorldKey}`;

const FLOWS: { key: FlowKey; en: string; zh: string; desc: { en: string; zh: string } }[] = [
  {
    key: "physical->biological",
    en: "Physical → Biological",
    zh: "物理 → 生命",
    desc: {
      en: "Chemistry reaches a configuration that copies itself. Energy gradients fund the first metabolisms. The physical world produces its first self-interested machines.",
      zh: "化学到达一种可自我复制的构型。能量梯度供养第一批代谢。物理世界产出第一批“为自身考虑”的机器。",
    },
  },
  {
    key: "biological->mental",
    en: "Biological → Mental",
    zh: "生命 → 心智",
    desc: {
      en: "Bodies build brains. Brains build internal models. Survival pressure is the only reason consciousness ever evolved.",
      zh: "身体造出大脑。大脑构建内部模型。意识之所以演化出来，唯一的原因是生存压力。",
    },
  },
  {
    key: "mental->social",
    en: "Mental → Social",
    zh: "心智 → 社会",
    desc: {
      en: "Minds share narratives and intentions through language. Out of repeated coordination, the social world condenses.",
      zh: "心智通过语言分享叙事与意图。在反复协调中，社会世界凝结而出。",
    },
  },
  {
    key: "mental->computational",
    en: "Mental → Computational",
    zh: "心智 → 计算",
    desc: {
      en: "Humans formalize their reasoning into rules and hand the rules to machines. The computational world is mental structure escaping the skull.",
      zh: "人类把推理形式化为规则，交给机器执行。计算世界，是心智结构离开颅骨之后的形态。",
    },
  },
  {
    key: "social->computational",
    en: "Social → Computational",
    zh: "社会 → 计算",
    desc: {
      en: "Markets, states, and laws build computational infrastructure to scale themselves. Planetary coordination needs silicon.",
      zh: "市场、国家与法律构建计算基础设施以扩展自身。行星尺度的协调，需要硅。",
    },
  },
  {
    key: "computational->social",
    en: "Computational → Social",
    zh: "计算 → 社会",
    desc: {
      en: "Algorithms reorganize markets, institutions, and attention. Recommendation systems quietly become governance.",
      zh: "算法重塑市场、制度与注意力。推荐系统悄然成为治理机制。",
    },
  },
  {
    key: "computational->mental",
    en: "Computational → Mental",
    zh: "计算 → 心智",
    desc: {
      en: "Feeds, search, and chatbots become the new substrate of attention and meaning. Minds outsource memory.",
      zh: "信息流、搜索与对话模型成为注意力与意义的新基底。心智把记忆外包了。",
    },
  },
  {
    key: "social->physical",
    en: "Social → Physical",
    zh: "社会 → 物理",
    desc: {
      en: "Decisions made in language reshape rivers, atmospheres, ecosystems. The social world writes itself onto the planet.",
      zh: "在语言中作出的决定，会重塑河流、大气与生态系统。社会世界把自己写在行星之上。",
    },
  },
  {
    key: "social->biological",
    en: "Social → Biological",
    zh: "社会 → 生命",
    desc: {
      en: "Public health, agriculture, breeding, and now genetic engineering — institutions reach down and edit the biological substrate they emerged from.",
      zh: "公共卫生、农业、育种，以及如今的基因工程——制度向下伸手，编辑它所诞生的生命基底。",
    },
  },
  {
    key: "computational->physical",
    en: "Computational → Physical",
    zh: "计算 → 物理",
    desc: {
      en: "Data centers consume terawatts. AI deploys robots and drones. Software becomes a planetary actor.",
      zh: "数据中心吞噬太瓦级电力。AI 调度机器人与无人机。软件成为行星行动者。",
    },
  },
  {
    key: "computational->biological",
    en: "Computational → Biological",
    zh: "计算 → 生命",
    desc: {
      en: "Protein folding, gene synthesis, drug design — computation increasingly writes the language of life itself.",
      zh: "蛋白质折叠、基因合成、药物设计——计算正越来越多地书写生命本身的语言。",
    },
  },
  {
    key: "biological->social",
    en: "Biological → Social",
    zh: "生命 → 社会",
    desc: {
      en: "Mating, kinship, status, and territory predate culture. Most social structures are biological drives wearing institutional clothes.",
      zh: "交配、亲缘、地位与领地，早于文化。许多社会结构，是穿着制度衣服的生物驱动。",
    },
  },
];

type Node = d3.SimulationNodeDatum & { id: WorldKey; r: number; color: string; label: string };
type Link = d3.SimulationLinkDatum<Node> & { id: FlowKey };

export default function InteractionEngine() {
  const { lang } = useLang();
  const svgRef = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState<FlowKey | null>(null);

  const nodes = useMemo<Node[]>(
    () =>
      (Object.keys(WORLDS) as WorldKey[]).map((k) => ({
        id: k,
        r: 54,
        color: WORLDS[k].accent,
        label: lang === "en"
          ? WORLDS[k].name.en.replace("The ", "").replace(" World", "")
          : WORLDS[k].name.zh.replace(/\s/g, "").replace("世界", ""),
      })),
    [lang]
  );

  const links = useMemo<Link[]>(
    () => FLOWS.map((f) => {
      const [s, tg] = f.key.split("->") as [WorldKey, WorldKey];
      return { id: f.key, source: s, target: tg };
    }),
    []
  );

  useEffect(() => {
    const svg = d3.select(svgRef.current!);
    const width = svgRef.current!.clientWidth;
    const height = svgRef.current!.clientHeight;
    svg.attr("viewBox", `0 0 ${width} ${height}`);
    svg.selectAll("*").remove();

    const defs = svg.append("defs");
    nodes.forEach((n) => {
      const m = defs.append("marker")
        .attr("id", `arrow-${n.id}`)
        .attr("viewBox", "0 -5 10 10")
        .attr("refX", 14)
        .attr("refY", 0)
        .attr("markerWidth", 8)
        .attr("markerHeight", 8)
        .attr("orient", "auto");
      m.append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", n.color).attr("opacity", 0.6);
    });

    const sim = d3.forceSimulation(nodes)
      .force("charge", d3.forceManyBody().strength(-1300))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide<Node>().radius((d) => d.r + 14))
      .force("link", d3.forceLink<Node, Link>(links).id((d) => d.id).distance(200).strength(0.5));

    const linkSel = svg.append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", (l) => {
        const src = nodes.find((n) => n.id === (typeof l.source === "object" ? (l.source as Node).id : (l.source as WorldKey)))!;
        return src.color;
      })
      .attr("stroke-width", 1.1)
      .attr("opacity", 0.32)
      .attr("marker-end", (l) => {
        const src = typeof l.source === "object" ? (l.source as Node).id : (l.source as WorldKey);
        return `url(#arrow-${src})`;
      })
      .style("cursor", "pointer")
      .on("mouseenter", function (_, l) {
        setActive(l.id);
        d3.select(this).attr("opacity", 1).attr("stroke-width", 2);
      })
      .on("mouseleave", function () {
        d3.select(this).attr("opacity", 0.32).attr("stroke-width", 1.1);
      });

    const nodeG = svg.append("g")
      .selectAll<SVGGElement, Node>("g")
      .data(nodes)
      .join("g")
      .style("cursor", "grab")
      .call(
        d3.drag<SVGGElement, Node>()
          .on("start", (event, d) => {
            if (!event.active) sim.alphaTarget(0.3).restart();
            d.fx = d.x; d.fy = d.y;
          })
          .on("drag", (event, d) => { d.fx = event.x; d.fy = event.y; })
          .on("end", (event, d) => {
            if (!event.active) sim.alphaTarget(0);
            d.fx = null; d.fy = null;
          })
      );

    nodeG.append("circle")
      .attr("r", (d) => d.r + 8)
      .attr("fill", "none")
      .attr("stroke", (d) => d.color)
      .attr("stroke-width", 0.6)
      .attr("opacity", 0.25);

    nodeG.append("circle")
      .attr("r", (d) => d.r)
      .attr("fill", "rgba(7,7,10,0.85)")
      .attr("stroke", (d) => d.color)
      .attr("stroke-width", 1.5);

    nodeG.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .attr("fill", "var(--ink)")
      .style("font-family", "Fraunces, serif")
      .style("font-style", "italic")
      .style("font-size", "18px")
      .style("font-weight", "400")
      .style("pointer-events", "none")
      .text((d) => d.label);

    sim.on("tick", () => {
      linkSel
        .attr("x1", (l) => ((l.source as Node).x ?? 0))
        .attr("y1", (l) => ((l.source as Node).y ?? 0))
        .attr("x2", (l) => {
          const s = l.source as Node, tg = l.target as Node;
          const dx = (tg.x ?? 0) - (s.x ?? 0);
          const dy = (tg.y ?? 0) - (s.y ?? 0);
          const d = Math.hypot(dx, dy) || 1;
          return (tg.x ?? 0) - (dx / d) * tg.r;
        })
        .attr("y2", (l) => {
          const s = l.source as Node, tn = l.target as Node;
          const dx = (tn.x ?? 0) - (s.x ?? 0);
          const dy = (tn.y ?? 0) - (s.y ?? 0);
          const d = Math.hypot(dx, dy) || 1;
          return (tn.y ?? 0) - (dy / d) * tn.r;
        });
      nodeG.attr("transform", (d) => `translate(${d.x},${d.y})`);
    });

    return () => { sim.stop(); };
  }, [nodes, links]);

  const activeFlow = FLOWS.find((f) => f.key === active);

  return (
    <section id="interactions" className="relative" style={{ padding: "140px 0", borderTop: "1px solid var(--line)" }}>
      <div className="max-w-wide mx-auto px-6 md:px-12">
        <div className="eyebrow">§ 06 · The Engine</div>
        <h2 className="font-display mt-3" style={{ fontSize: "clamp(32px, 4.5vw, 64px)", fontWeight: 300, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
          {t(COPY.section.interactionsTitle, lang)}
        </h2>
        <p className="mt-4 font-display italic max-w-3xl" style={{ fontSize: "clamp(17px, 1.6vw, 22px)", color: "var(--ink-dim)" }}>
          {t(COPY.section.interactionsLede, lang)}
        </p>

        <div className="mt-10 grid md:grid-cols-12 gap-8 items-stretch">
          <div className="md:col-span-8 rounded-md" style={{ background: "rgba(13,13,18,0.6)", border: "1px solid var(--line)", height: 600 }}>
            <svg ref={svgRef} width="100%" height="100%" />
          </div>
          <aside className="md:col-span-4 flex flex-col">
            <div className="eyebrow mb-3">{t(COPY.section.interactionsHover, lang)}</div>
            {activeFlow ? (
              <div>
                <div
                  className="font-display"
                  style={{ fontSize: 24, color: "var(--ink)", lineHeight: 1.2, marginBottom: 10 }}
                >
                  {lang === "en" ? activeFlow.en : activeFlow.zh}
                </div>
                <p style={{ color: "var(--ink-dim)" }}>{t(activeFlow.desc, lang)}</p>
              </div>
            ) : (
              <p className="font-display italic" style={{ color: "var(--ink-faint)", fontSize: 18, maxWidth: "36ch" }}>
                {t(COPY.section.interactionsEmpty, lang)}
              </p>
            )}
            <div className="mt-auto pt-6 border-t font-mono text-[10px] tracking-[0.22em] uppercase" style={{ color: "var(--ink-faint)", borderColor: "var(--line)" }}>
              ↻ {t(COPY.section.interactionsDragHint, lang)}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
