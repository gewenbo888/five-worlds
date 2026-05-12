// Civilization Timeline data — events that mark new layers of reality igniting.

import type { WorldKey } from "./i18n";

export type TimelineEvent = {
  yearsAgo: number;
  worlds: WorldKey[];
  pos: number;
  label: { en: string; zh: string };
  detail: { en: string; zh: string };
};

function logPos(yearsAgo: number, max = 1.38e10): number {
  if (yearsAgo <= 0) return 1 + Math.log10(1 + (-yearsAgo)) / 4;
  return 1 - Math.log10(yearsAgo + 1) / Math.log10(max + 1);
}

const RAW: Omit<TimelineEvent, "pos">[] = [
  {
    yearsAgo: 1.38e10,
    worlds: ["physical"],
    label: { en: "Big Bang", zh: "大 爆 炸" },
    detail: {
      en: "The physical world ignites. No minds, no meaning, no markets — just expanding spacetime.",
      zh: "物理世界点燃。没有心智，没有意义，没有市场——只有膨胀的时空。",
    },
  },
  {
    yearsAgo: 9.0e9,
    worlds: ["physical"],
    label: { en: "First stars", zh: "首 批 恒 星" },
    detail: {
      en: "Gravity wins against pressure. Hydrogen ignites. The universe gains its first light.",
      zh: "引力胜过压力。氢点燃。宇宙拥有了第一缕光。",
    },
  },
  {
    yearsAgo: 4.6e9,
    worlds: ["physical"],
    label: { en: "Earth forms", zh: "地 球 形 成" },
    detail: {
      en: "A specific rock around a specific star, where the rest of the story will happen.",
      zh: "一颗围绕特定恒星的特定岩石——之后的一切故事，都将在这里发生。",
    },
  },
  {
    yearsAgo: 3.8e9,
    worlds: ["biological"],
    label: { en: "Life begins", zh: "生 命 起 源" },
    detail: {
      en: "Chemistry begins to copy itself. The biological world ignites. Purpose enters the universe for the first time.",
      zh: "化学开始自我复制。生命世界点燃。“目的”首次进入宇宙。",
    },
  },
  {
    yearsAgo: 2.1e9,
    worlds: ["biological"],
    label: { en: "Multicellular life", zh: "多 细 胞 生 命" },
    detail: {
      en: "Cells discover the advantages of cooperation. The first proto-bodies appear.",
      zh: "细胞发现合作的优势。最早的“原型身体”出现。",
    },
  },
  {
    yearsAgo: 6.6e7,
    worlds: ["biological", "physical"],
    label: { en: "Dinosaurs end", zh: "恐 龙 终 结" },
    detail: {
      en: "An asteroid edits the planet. Mammals inherit the corridor. The mental world is still ~64 million years away.",
      zh: "一颗小行星编辑了行星。哺乳动物继承走廊。心智世界还要等约六千四百万年。",
    },
  },
  {
    yearsAgo: 2.0e5,
    worlds: ["biological", "mental"],
    label: { en: "Homo sapiens", zh: "智 人" },
    detail: {
      en: "The mental world ignites inside Homo sapiens. Inner models, language, narrative, the sense of self.",
      zh: "心智世界在智人体内点燃：内部模型、语言、叙事、自我之感。",
    },
  },
  {
    yearsAgo: 1.2e4,
    worlds: ["biological", "mental", "social"],
    label: { en: "Agriculture · cities", zh: "农 业 · 城 市" },
    detail: {
      en: "Storable surplus → permanent settlement → hierarchies, priesthoods, property. The social world ignites.",
      zh: "可储存的剩余 → 定居 → 等级、祭司、所有权。社会世界点燃。",
    },
  },
  {
    yearsAgo: 5500,
    worlds: ["mental", "social"],
    label: { en: "Writing", zh: "文 字" },
    detail: {
      en: "Mental contents leave the skull and live on clay. Knowledge survives its author.",
      zh: "心智的内容离开颅骨，留在泥板之上。知识开始活得比作者更久。",
    },
  },
  {
    yearsAgo: 580,
    worlds: ["mental", "social"],
    label: { en: "Printing press", zh: "活 字 印 刷" },
    detail: {
      en: "Mass duplication of mental contents. Reformation, science, modern public — within two centuries.",
      zh: "心智内容的大规模复制。两个世纪之内，宗教改革、科学革命与现代公共领域全部到来。",
    },
  },
  {
    yearsAgo: 250,
    worlds: ["physical", "social"],
    label: { en: "Industrial revolution", zh: "工 业 革 命" },
    detail: {
      en: "Steam, coal, factories. The social world reaches into the physical world at planetary scale.",
      zh: "蒸汽、煤炭、工厂。社会世界以行星尺度深入物理世界。",
    },
  },
  {
    yearsAgo: 80,
    worlds: ["computational"],
    label: { en: "Digital computers", zh: "数 字 计 算 机" },
    detail: {
      en: "The computational world ignites. Symbol manipulation escapes biology and enters silicon.",
      zh: "计算世界点燃。符号操作脱离生物，进入硅。",
    },
  },
  {
    yearsAgo: 70,
    worlds: ["biological", "computational"],
    label: { en: "DNA double helix", zh: "DNA 双 螺 旋" },
    detail: {
      en: "The biological world reveals its code. From this point on, life becomes computable, editable.",
      zh: "生命世界袒露其代码。自此之后，生命变得可计算、可编辑。",
    },
  },
  {
    yearsAgo: 35,
    worlds: ["computational", "social"],
    label: { en: "Public internet", zh: "公 共 互 联 网" },
    detail: {
      en: "The computational world fuses with the social world. Most living humans now communicate through it.",
      zh: "计算世界与社会世界融合。如今大多数活着的人，都通过它进行交流。",
    },
  },
  {
    yearsAgo: 16,
    worlds: ["computational", "social"],
    label: { en: "Smartphones", zh: "智 能 手 机" },
    detail: {
      en: "Each mind acquires a permanent computational organ. The mental and computational worlds blur.",
      zh: "每一颗心智获得了一个永久的计算器官。心智世界与计算世界开始模糊。",
    },
  },
  {
    yearsAgo: 4,
    worlds: ["computational", "mental"],
    label: { en: "Large language models", zh: "大 语 言 模 型" },
    detail: {
      en: "The computational world begins to imitate the mental world. The boundary will keep dissolving.",
      zh: "计算世界开始模仿心智世界。这条边界将持续溶解。",
    },
  },
  {
    yearsAgo: -1,
    worlds: ["computational", "social"],
    label: { en: "Agentic AI", zh: "智 能 体 时 代" },
    detail: {
      en: "Software that acts, not just responds. The computational world acquires economic agency.",
      zh: "会行动而非仅响应的软件。计算世界获得了经济能动性。",
    },
  },
  {
    yearsAgo: -25,
    worlds: ["computational", "biological", "social"],
    label: { en: "Designed life", zh: "被 设 计 的 生 命" },
    detail: {
      en: "Computation rewrites biology at industrial scale. Synthetic organs, designed organisms, regenerative medicine.",
      zh: "计算在工业尺度上改写生物学。合成器官、设计生物、再生医学。",
    },
  },
  {
    yearsAgo: -50,
    worlds: ["computational", "social", "physical"],
    label: { en: "AI-native civilization", zh: "AI 原 生 文 明" },
    detail: {
      en: "If we navigate this well: institutions, science, and matter coordinated through computation. If we don't: collapse.",
      zh: "若导航得当：制度、科学与物质通过计算被协同。若失败：崩塌。",
    },
  },
];

export const TIMELINE: TimelineEvent[] = RAW.map((e) => ({ ...e, pos: logPos(e.yearsAgo) }));
