// Heuristic problem classifier — no LLM, just a curated rule mapping.
// Each entry: keywords → world weights (0..1) + a one-line cross-world explanation.

import type { WorldKey } from "./i18n";

export type Classification = {
  weights: Record<WorldKey, number>;
  primary: WorldKey[];
  explanation: { en: string; zh: string };
  canonical: { en: string; zh: string };
};

type Rule = {
  match: string[];
  canonical: { en: string; zh: string };
  weights: Partial<Record<WorldKey, number>>;
  explanation: { en: string; zh: string };
};

const RULES: Rule[] = [
  {
    match: ["anxiety", "anxious", "焦虑", "panic", "stress", "压力"],
    canonical: { en: "Anxiety", zh: "焦 虑" },
    weights: { mental: 1, social: 0.6, computational: 0.45, biological: 0.55, physical: 0.1 },
    explanation: {
      en: "Anxiety lives in the mental world, runs on biological wiring (cortisol, amygdala), is inflamed by social comparison and computational feeds. Solving it touches four worlds at once.",
      zh: "焦虑生于心智世界，运行于生物回路（皮质醇、杏仁核），又被社会比较与计算信息流点燃。解之，需同时触及四个世界。",
    },
  },
  {
    match: ["depression", "抑郁", "loneliness", "孤独", "isolation"],
    canonical: { en: "Depression / loneliness", zh: "抑 郁 · 孤 独" },
    weights: { mental: 1, social: 0.85, biological: 0.6, computational: 0.4, physical: 0.2 },
    explanation: {
      en: "A mental-world condition rooted in biological state and missing social-world bonds. The computational world has thinned face-to-face contact; recovery levers sit in biology (sleep, sunlight, movement) and social ritual.",
      zh: "心智世界的状态，根植于生物状态，因社会世界纽带的缺失而恶化。计算世界使面对面接触变稀薄；恢复的杠杆，常在生物学（睡眠、阳光、运动）与社会仪式中。",
    },
  },
  {
    match: ["addiction", "成瘾", "doomscroll", "addict", "上瘾"],
    canonical: { en: "Addiction", zh: "成 瘾" },
    weights: { biological: 1, mental: 0.85, computational: 0.95, social: 0.45 },
    explanation: {
      en: "A biological-world reward circuit hijacked by computational-world feedback loops (reinforcement-learned feeds). Mental-world identity reorganizes around the hijack; social rituals could break it.",
      zh: "生物世界的奖赏回路，被计算世界的反馈环（强化学习的信息流）劫持。心智世界的身份围绕此重组；打破它的，常是社会世界的仪式。",
    },
  },
  {
    match: ["war", "conflict", "战争", "geopolitics", "geopolitical"],
    canonical: { en: "War", zh: "战 争" },
    weights: { social: 1, physical: 0.85, biological: 0.7, mental: 0.55, computational: 0.45 },
    explanation: {
      en: "An emergent social-world phenomenon — borders, alliances, grievances — that converts mental-world narratives into biological-world bodies broken in the physical world. Computational systems now target.",
      zh: "社会世界涌现的现象——边界、同盟、积怨——把心智世界的叙事，转化为物理世界中破碎的生物身体。计算系统如今负责瞄准。",
    },
  },
  {
    match: ["climate", "气候", "global warming", "carbon", "co2", "emissions"],
    canonical: { en: "Climate change", zh: "气 候 变 化" },
    weights: { physical: 1, social: 0.85, biological: 0.7, computational: 0.55, mental: 0.35 },
    explanation: {
      en: "A physical-world consequence of social-world choices that runs straight through the biological world (ecosystems, species, food). Computational tools model it; mental-world time horizons must lengthen.",
      zh: "物理世界的后果，源自社会世界的选择，并直接穿过生命世界（生态系统、物种、食物）。计算工具能建模；心智世界的时间尺度则必须延长。",
    },
  },
  {
    match: ["ai alignment", "alignment", "对齐", "agi risk", "rogue ai", "x-risk"],
    canonical: { en: "AI alignment", zh: "AI 对 齐" },
    weights: { computational: 1, social: 0.95, mental: 0.55, biological: 0.2, physical: 0.3 },
    explanation: {
      en: "A computational-world entity deployed inside the social world with no shared mental-world frame for what it should want. Solving it is a coordination problem at every layer above biology.",
      zh: "强大的计算世界实体，被部署进社会世界，却没有共同的心智世界框架来定义“它应当想要什么”。解之，是生物层之上的每一层级上的协调难题。",
    },
  },
  {
    match: ["inflation", "通胀", "financial crisis", "金融危机", "recession", "currency", "money supply"],
    canonical: { en: "Financial crisis", zh: "金 融 危 机" },
    weights: { social: 1, computational: 0.85, mental: 0.55, biological: 0.2, physical: 0.2 },
    explanation: {
      en: "Money is a social-world artifact — collective belief priced in numbers. Modern crises are amplified by computational-world systems. The mental world panics; biology hardly notices until food prices move.",
      zh: "货币是社会世界的造物——以数字定价的集体信念。现代危机被计算世界放大。心智世界恐慌；生物世界几乎无感——除非食物涨价。",
    },
  },
  {
    match: ["misinformation", "disinformation", "fake news", "虚假信息", "propaganda", "rumor"],
    canonical: { en: "Misinformation", zh: "虚 假 信 息" },
    weights: { mental: 0.9, social: 0.85, computational: 1, biological: 0.05, physical: 0.05 },
    explanation: {
      en: "Mental-world models corrupted by computational-world distribution, spreading through social-world trust networks. The biological world plays no role until panic moves bodies.",
      zh: "心智世界的模型被计算世界的分发机制腐蚀，沿社会世界的信任网传播。生物世界在恐慌驱动身体之前并不参与。",
    },
  },
  {
    match: ["inequality", "wealth gap", "贫富", "不平等", "poverty", "贫困"],
    canonical: { en: "Inequality", zh: "不 平 等" },
    weights: { social: 1, computational: 0.7, mental: 0.55, biological: 0.5, physical: 0.4 },
    explanation: {
      en: "A social-world arrangement of property and access. It writes itself into biology (nutrition, stress, lifespan), into mental world (self-worth), and increasingly into computational systems (algorithmic gatekeeping).",
      zh: "社会世界关于产权与机会的安排。它写入生命世界（营养、应激、寿命）、写入心智世界（“配得感”）、并越来越多地写入计算系统（算法看门）。",
    },
  },
  {
    match: ["pandemic", "epidemic", "virus", "pathogen", "瘟疫", "传染病"],
    canonical: { en: "Pandemic", zh: "传 染 病 大 流 行" },
    weights: { biological: 1, social: 0.85, physical: 0.55, computational: 0.55, mental: 0.5 },
    explanation: {
      en: "A biological-world event riding through the physical world (air, surfaces) and exploding the social world (trust, coordination). Computational tools track and model; the mental world carries the grief.",
      zh: "生物世界的事件，在物理世界中（空气、接触）传播，并引爆社会世界（信任、协调）。计算工具负责追踪与建模；心智世界承担哀悼。",
    },
  },
  {
    match: ["unemployment", "job loss", "automation", "失业", "就业"],
    canonical: { en: "Technological unemployment", zh: "技 术 性 失 业" },
    weights: { computational: 1, social: 0.9, mental: 0.55, biological: 0.2, physical: 0.15 },
    explanation: {
      en: "The computational world absorbs work that used to organize the social world. Identity (mental) and livelihood (social) detach from labor faster than institutions update.",
      zh: "计算世界吸收掉曾经组织社会世界的劳动。身份（心智）与谋生（社会）脱离劳动的速度，快过制度更新。",
    },
  },
  {
    match: ["meaning crisis", "意义", "purpose", "nihilism", "虚无", "burnout", "倦怠"],
    canonical: { en: "Crisis of meaning", zh: "意 义 危 机" },
    weights: { mental: 1, social: 0.8, computational: 0.45, biological: 0.25, physical: 0.1 },
    explanation: {
      en: "The mental world cannot generate meaning alone. When social-world rituals weaken and computational novelty replaces shared narrative, the meaning-organ starves.",
      zh: "心智世界无法独自生成意义。当社会世界的仪式衰弱、计算世界的新奇取代共同叙事，意义器官便陷入饥饿。",
    },
  },
  {
    match: ["sleep", "insomnia", "睡眠", "失眠"],
    canonical: { en: "Sleep deprivation", zh: "睡 眠 不 足" },
    weights: { biological: 1, mental: 0.8, computational: 0.55, social: 0.3, physical: 0.2 },
    explanation: {
      en: "A biological failure that quickly degrades the mental world. The computational world (screens, late-night feeds) is now a primary driver. Social-world expectations close the loop.",
      zh: "生物层面的失败，迅速侵蚀心智世界。计算世界（屏幕、深夜信息流）成为主要诱因。社会世界的预期把回路闭合。",
    },
  },
  {
    match: ["privacy", "surveillance", "隐私", "监控", "data protection"],
    canonical: { en: "Privacy / surveillance", zh: "隐 私 · 监 控" },
    weights: { computational: 1, social: 0.95, mental: 0.5, biological: 0.1, physical: 0.05 },
    explanation: {
      en: "A computational capability (mass observation at zero marginal cost) reorganizes the social world and changes how the mental world experiences freedom.",
      zh: "计算世界的能力（零边际成本的大规模观察）重塑社会世界，并改变心智世界对自由的体验。",
    },
  },
  {
    match: ["free will", "自由意志", "determinism", "决定论"],
    canonical: { en: "Free will", zh: "自 由 意 志" },
    weights: { mental: 1, biological: 0.8, physical: 0.55, computational: 0.45, social: 0.35 },
    explanation: {
      en: "Felt within the mental world. Constrained by the biological world (neuroscience) and the physical world (causality). Modeled by computation. Permitted or denied by social institutions.",
      zh: "在心智世界里被感受。在生物世界（神经科学）与物理世界（因果性）中被约束。被计算建模。在社会制度中被允许或剥夺。",
    },
  },
  {
    match: ["culture war", "polarization", "极化", "tribalism", "tribe"],
    canonical: { en: "Polarization", zh: "极 化" },
    weights: { social: 1, computational: 0.95, mental: 0.85, biological: 0.3, physical: 0.05 },
    explanation: {
      en: "Computational feeds rank engagement above truth; mental identities calcify; social coordination breaks. Biological tribal instincts give it fuel.",
      zh: "计算信息流把“互动率”置于“真相”之上；心智身份固化；社会协调瓦解。生物层的“族群本能”为之添柴。",
    },
  },
  {
    match: ["education", "教育", "literacy", "schooling"],
    canonical: { en: "Education", zh: "教 育" },
    weights: { mental: 1, social: 0.9, computational: 0.6, biological: 0.3, physical: 0.05 },
    explanation: {
      en: "An institution the social world maintains to upgrade the mental world. The computational world is now overtaking it. Biology (developmental windows) sets the constraints.",
      zh: "社会世界为了升级心智世界而维护的制度。计算世界正在追赶。生物世界（发育窗口）设下边界。",
    },
  },
  {
    match: ["bitcoin", "crypto", "blockchain", "区块链", "decentralized"],
    canonical: { en: "Cryptocurrency", zh: "加 密 货 币" },
    weights: { computational: 1, social: 0.95, mental: 0.45, biological: 0.05, physical: 0.35 },
    explanation: {
      en: "A computational ledger hosting a social function (money) without traditional institutions. Mental belief sustains its value; physical energy maintains its consensus.",
      zh: "计算世界托管的账本，承担社会功能（货币）而不依赖传统制度。心智世界的信念维系其价值；物理世界的能源维持其共识。",
    },
  },
  {
    match: ["fertility", "生育", "demographic", "demographics", "population", "人口"],
    canonical: { en: "Falling fertility", zh: "生 育 率 下 降" },
    weights: { social: 1, mental: 0.85, biological: 0.7, physical: 0.3, computational: 0.3 },
    explanation: {
      en: "Social-world incentives no longer reward reproduction; mental-world identity decouples from family; biological capacity declines later, not first.",
      zh: "社会世界的激励不再奖励生育；心智世界的身份与家庭脱钩；生物世界的生育能力是后果，而非先因。",
    },
  },
  {
    match: ["aging", "longevity", "death", "衰老", "长寿"],
    canonical: { en: "Aging / longevity", zh: "衰 老 · 长 寿" },
    weights: { biological: 1, computational: 0.7, mental: 0.6, social: 0.55, physical: 0.2 },
    explanation: {
      en: "A biological-world process now being rewritten by the computational world (drug discovery, gene editing). Social institutions and mental-world meaning will have to keep up.",
      zh: "生物世界的过程，如今正被计算世界改写（药物发现、基因编辑）。社会制度与心智意义将不得不跟上。",
    },
  },
  {
    match: ["obesity", "diabetes", "metabolic", "肥胖", "代谢"],
    canonical: { en: "Metabolic disease", zh: "代 谢 性 疾 病" },
    weights: { biological: 1, social: 0.85, computational: 0.55, mental: 0.45, physical: 0.2 },
    explanation: {
      en: "Biological machinery evolved for scarcity, dropped into a computational food-system optimized for revenue. The mental world endures the shame the system causes.",
      zh: "为稀缺演化而来的生物机制，被掷入一套以营收为目标的计算化食物系统。心智世界承担系统造成的羞耻。",
    },
  },
];

const FALLBACK: Classification = {
  weights: { physical: 0.3, biological: 0.4, mental: 0.6, social: 0.6, computational: 0.4 },
  primary: ["mental", "social"],
  canonical: { en: "Your problem", zh: "你 的 问 题" },
  explanation: {
    en: "Most human problems span all five worlds. Without more context, the safe bet is: a biological body holding a mental experience inside a social arrangement, increasingly mediated by computational systems, eventually pressing into the physical world.",
    zh: "大多数人类问题横跨五个世界。在缺乏更多语境时，最稳妥的猜测是：一具生物身体，承载心智体验，处于社会安排之中，越来越多地被计算系统中介，最终在物理世界中被表达。",
  },
};

function rank(weights: Partial<Record<WorldKey, number>>): WorldKey[] {
  return (Object.keys(weights) as WorldKey[])
    .sort((a, b) => (weights[b] ?? 0) - (weights[a] ?? 0))
    .filter((w) => (weights[w] ?? 0) > 0.55);
}

function complete(weights: Partial<Record<WorldKey, number>>): Record<WorldKey, number> {
  return {
    physical: weights.physical ?? 0,
    biological: weights.biological ?? 0,
    computational: weights.computational ?? 0,
    mental: weights.mental ?? 0,
    social: weights.social ?? 0,
  };
}

export function classify(input: string): Classification {
  const q = input.trim().toLowerCase();
  if (!q) return FALLBACK;
  for (const rule of RULES) {
    if (rule.match.some((kw) => q.includes(kw.toLowerCase()))) {
      return {
        weights: complete(rule.weights),
        primary: rank(rule.weights),
        canonical: rule.canonical,
        explanation: rule.explanation,
      };
    }
  }
  return FALLBACK;
}

export const SUGGESTIONS: { en: string; zh: string }[] = [
  { en: "anxiety", zh: "焦虑" },
  { en: "climate change", zh: "气候变化" },
  { en: "AI alignment", zh: "AI 对齐" },
  { en: "loneliness", zh: "孤独" },
  { en: "addiction", zh: "成瘾" },
  { en: "war", zh: "战争" },
  { en: "polarization", zh: "极化" },
  { en: "aging", zh: "衰老" },
  { en: "free will", zh: "自由意志" },
  { en: "pandemic", zh: "传染病大流行" },
];
