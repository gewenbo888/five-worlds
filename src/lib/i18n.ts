// Bilingual content. Everything user-facing lives here so language switching is one toggle.
// Five-Worlds framework: Physical · Biological · Mental · Computational · Social.

export type Lang = "en" | "zh";

export type WorldKey = "physical" | "biological" | "mental" | "computational" | "social";

export const WORLD_ORDER: WorldKey[] = ["physical", "biological", "mental", "computational", "social"];

export const WORLDS: Record<WorldKey, {
  number: string;
  name: { en: string; zh: string };
  oneLine: { en: string; zh: string };
  longDef: { en: string; zh: string };
  units: { en: string; zh: string };
  governedBy: { en: string; zh: string };
  characteristics: { en: string[]; zh: string[] };
  examples: { en: string[]; zh: string[] };
  quote: { en: string; zh: string };
  accent: string;
  accentDeep: string;
}> = {
  physical: {
    number: "01",
    name: { en: "The Physical World", zh: "物 理 世 界" },
    oneLine: {
      en: "The observer-independent substrate of matter, energy, and information.",
      zh: "独立于观察者的基底——物质、能量、信息。",
    },
    longDef: {
      en: "Stars and atoms and spacetime were already operating long before any mind perceived them. The physical world is the layer that does not require us — and yet, every other world rests on it.",
      zh: "群星、原子、时空在心智出现之前早已运转。物理世界不需要人，却是其他一切世界的基底。",
    },
    units: { en: "matter · energy · information", zh: "物质 · 能量 · 信息" },
    governedBy: { en: "the laws of physics", zh: "物理定律" },
    characteristics: {
      en: ["objective", "law-governed", "non-purposive", "material"],
      zh: ["客观", "受律", "无目的", "物质"],
    },
    examples: {
      en: ["stars", "atoms", "spacetime", "thermodynamics", "gravity", "photons"],
      zh: ["恒星", "原子", "时空", "热力学", "引力", "光子"],
    },
    quote: {
      en: "Before any mind: spacetime, expanding. The physical world is what continues to happen when no one is watching.",
      zh: "在任何心智之前：膨胀的时空。物理世界，是无人观看时仍在持续发生的事。",
    },
    accent: "#6ea8c8",
    accentDeep: "#345168",
  },
  biological: {
    number: "02",
    name: { en: "The Biological World", zh: "生 命 世 界" },
    oneLine: {
      en: "What emerges when chemistry begins to copy itself — and purpose enters the universe.",
      zh: "当化学开始自我复制——“目的”进入宇宙的那一刻。",
    },
    longDef: {
      en: "Before life there were no goals — only forces. With self-replication, the universe acquires its first directionality: survive, reproduce, persist. Genes, proteins, cells — the first machines that act as if they want something.",
      zh: "生命之前，宇宙中没有目标——只有作用力。自我复制出现的那一刻，宇宙获得了第一种方向性：生存、繁衍、延续。基因、蛋白质、细胞——是第一批仿佛“想要”什么的机器。",
    },
    units: { en: "genes · proteins · cells", zh: "基因 · 蛋白质 · 细胞" },
    governedBy: { en: "evolutionary logic", zh: "演化逻辑" },
    characteristics: {
      en: ["self-replicating", "purposive", "embodied", "Darwinian"],
      zh: ["自复制", "目的性", "具身", "达尔文式"],
    },
    examples: {
      en: ["DNA", "ribosomes", "metabolism", "ecosystems", "dinosaurs", "the body"],
      zh: ["DNA", "核糖体", "代谢", "生态系统", "恐龙", "人 体"],
    },
    quote: {
      en: "Tyrannosaurus rex ruled Earth before any mind imagined it. The biological world had already invented hunger, fear, and the urge to persist.",
      zh: "暴龙曾统治地球，远早于任何心智去想象它。生命世界早已发明了饥饿、恐惧与延续的冲动。",
    },
    accent: "#8fb872",
    accentDeep: "#3f5530",
  },
  mental: {
    number: "03",
    name: { en: "The Mental World", zh: "心 智 世 界" },
    oneLine: {
      en: "The internal subjective model built inside conscious beings.",
      zh: "意识者内部所构建的主观模型。",
    },
    longDef: {
      en: "You never touch the physical world directly. You touch a model of it — assembled from sensation, memory, language, fear, hope. The mental world is where reality becomes felt.",
      zh: "你从未直接接触物理世界。你接触的是它的内部模型——由感觉、记忆、语言、恐惧与希望编织而成。心智世界，是真实变得可感的地方。",
    },
    units: { en: "consciousness · will · personality · narrative", zh: "意识 · 意志 · 人格 · 叙事" },
    governedBy: { en: "the logic of meaning and experience", zh: "意义与体验的逻辑" },
    characteristics: {
      en: ["subjective", "narrative-driven", "symbolic", "meaning-generating"],
      zh: ["主观", "叙事的", "象征的", "意义生成"],
    },
    examples: {
      en: ["memory", "imagination", "identity", "dreams", "values", "language"],
      zh: ["记忆", "想象", "身份", "梦境", "价值观", "语言"],
    },
    quote: {
      en: "Humans do not experience the physical world. They experience their internal models of it.",
      zh: "人类并不体验物理世界本身——人类体验的是关于它的内部模型。",
    },
    accent: "#b48ad9",
    accentDeep: "#4f3a66",
  },
  computational: {
    number: "04",
    name: { en: "The Computational World", zh: "计 算 世 界" },
    oneLine: {
      en: "What appears when humans formalize their mental rules and hand them to machines.",
      zh: "当人将心智规则形式化并交付机器执行——计算世界出现。",
    },
    longDef: {
      en: "A machine does not understand what it computes. It executes rules at superhuman scale, with no inner life. Code is mental structure liberated from minds — and AGI is the latent autonomous agent of this world.",
      zh: "机器并不理解它所计算的——它只是以超越人类的尺度执行规则，没有内在生命。代码是心智结构脱离心智之后的产物——通用人工智能，则是这个世界潜在的自主行动者。",
    },
    units: { en: "data · algorithms · models", zh: "数据 · 算法 · 模型" },
    governedBy: { en: "formal computational logic", zh: "形式化的计算逻辑" },
    characteristics: {
      en: ["formal", "non-conscious", "scalable", "rule-executing"],
      zh: ["形式化", "非意识", "可扩展", "执行规则"],
    },
    examples: {
      en: ["software", "AI", "networks", "ledgers", "agents", "virtual worlds"],
      zh: ["软件", "人工智能", "网络", "账本", "代理人", "虚拟世界"],
    },
    quote: {
      en: "Computers do not understand meaning, yet they execute rules at superhuman scale.",
      zh: "计算机并不理解意义——但它们以远超人类的尺度执行规则。",
    },
    accent: "#5fbfa9",
    accentDeep: "#2c5650",
  },
  social: {
    number: "05",
    name: { en: "The Social World", zh: "社 会 世 界" },
    oneLine: {
      en: "What emerges between minds through coordination, institutions, and the propagation of narrative.",
      zh: "在心智之间，通过协调、制度与叙事传播所涌现出来的世界。",
    },
    longDef: {
      en: "A nation is not made of atoms. A corporation has no body. Money is paper agreements held inside a billion minds at once. The social world is built from game theory played at scale — and its currency is narrative that can survive any single mind.",
      zh: "民族并非原子构成。公司没有躯体。货币是一纸约定——同时被亿万颗心智握住。社会世界由大规模博弈搭建——其通行货币，是能在任何单一心智之外存活的叙事。",
    },
    units: { en: "relationships · institutions · power · propagating narrative", zh: "关系 · 制度 · 权力 · 传播中的叙事" },
    governedBy: { en: "game theory and coordination", zh: "博弈论与协调逻辑" },
    characteristics: {
      en: ["emergent", "intersubjective", "institution-driven", "behavior-shaping"],
      zh: ["涌现的", "主体间的", "由制度驱动", "塑造行为"],
    },
    examples: {
      en: ["governments", "money", "religion", "law", "culture", "markets"],
      zh: ["政府", "货币", "宗教", "法律", "文化", "市场"],
    },
    quote: {
      en: "A nation is not a physical object — yet it can shape the behavior of millions.",
      zh: "民族不是一个物理对象——却能塑造亿万人的行为。",
    },
    accent: "#d4a25a",
    accentDeep: "#705228",
  },
};

export const COPY = {
  brand: { en: "Five Worlds", zh: "五 世 界" },
  tagline: {
    en: "Human reality is not one world — it is a layered interaction between five.",
    zh: "人类的真实并非一个世界——而是五个世界的层叠交织。",
  },
  heroLede: {
    en: "Physical · Biological · Mental · Computational · Social. Each layer emerges from the one beneath it — and then turns around and rewrites the layer below. Understand the five, and reality stops being mysterious.",
    zh: "物理 · 生命 · 心智 · 计算 · 社会。每一层皆从其下层涌现——继而回头改写它所依靠的那一层。理解这五层，真实便不再神秘。",
  },
  heroEyebrow: { en: "A Theory of Reality", zh: "真 实 之 论" },
  scrollHint: { en: "Scroll — enter the five", zh: "向 下 滚 动 — 进 入 五 界" },
  nav: {
    physical: { en: "Physical", zh: "物理" },
    biological: { en: "Biological", zh: "生命" },
    mental: { en: "Mental", zh: "心智" },
    computational: { en: "Computational", zh: "计算" },
    social: { en: "Social", zh: "社会" },
    interactions: { en: "Interactions", zh: "交互" },
    timeline: { en: "Timeline", zh: "演化" },
    classifier: { en: "Classifier", zh: "归类" },
    lab: { en: "Lab", zh: "实验室" },
    forecast: { en: "Forecast", zh: "未来" },
  },
  section: {
    worldLabel: { en: "World", zh: "世 界" },
    characteristics: { en: "Characteristics", zh: "特 征" },
    examples: { en: "Examples", zh: "例 子" },
    units: { en: "Basic units", zh: "基 本 单 元" },
    governedBy: { en: "Governed by", zh: "受 何 支 配" },
    interactionsTitle: { en: "How the five worlds become one reality", zh: "五世界如何成为一个真实" },
    interactionsLede: {
      en: "No world acts alone. Each rests on, embeds, and reshapes the others. Drag a node to feel the topology of reality.",
      zh: "没有任何世界是孤立的。每一个都依托、嵌入并重塑其他。拖动节点，感受真实的拓扑。",
    },
    interactionsHover: { en: "Hover a flow", zh: "悬 停 一 条 连 线" },
    interactionsEmpty: {
      en: "Every arrow is a real channel. Education, addiction, war, and AI all run through these channels.",
      zh: "每一条箭头都是真实的通道。教育、成瘾、战争、AI——它们都通过这些通道运行。",
    },
    interactionsDragHint: { en: "Drag the nodes", zh: "拖 动 节 点" },
    timelineTitle: { en: "From Big Bang to AGI", zh: "从大爆炸到通用人工智能" },
    timelineLede: {
      en: "13.8 billion years compressed onto one line. Notice when each new world ignites — and how much faster every subsequent ignition arrives.",
      zh: "138 亿年压缩为一条线。注意每个新世界点燃的时刻——以及它们之间间隔的急剧缩短。",
    },
    timelineHover: { en: "Hover an event to expand.", zh: "悬 停 任 一 节 点 以 展 开 。" },
    timelineFromNow: { en: "from now", zh: "之 后" },
    timelineAgo: { en: "ago", zh: "前" },
    timelineBigBang: { en: "Big Bang", zh: "大 爆 炸" },
    timelineFuture: { en: "Future", zh: "未 来" },
    timelineAICiv: { en: "AI civilization", zh: "AI 文 明" },
    classifierTitle: { en: "What world does this problem belong to?", zh: "这是哪个世界的问题？" },
    classifierLede: {
      en: "Most modern problems cross worlds. That is why single-discipline solutions keep failing. Type any human problem.",
      zh: "现代问题大多跨越多个世界。这就是为什么单学科方案屡屡失败。键入任何人类问题试试。",
    },
    classifierPlaceholder: {
      en: "Type a problem — anxiety, war, AI alignment…",
      zh: "键入一个问题 — 焦虑、战争、AI 对齐…",
    },
    classifierSubmit: { en: "Classify", zh: "归 类" },
    classifierResultHeader: { en: "Result", zh: "判 定" },
    classifierExplanationHeader: { en: "How the worlds entangle", zh: "世 界 如 何 缠 绕" },
    labTitle: { en: "The Consciousness Lab", zh: "意 识 实 验 室" },
    labLede: {
      en: "Your mental world has structure. Five dimensions reveal a map of how you process memory, meaning, and uncertainty. Drag a slider; watch the shape change.",
      zh: "你的心智世界拥有结构。五个维度揭示你如何处理记忆、意义与不确定性。拖动滑块，观察形态变化。",
    },
    labArchetype: { en: "Your archetype", zh: "你 的 原 型" },
    forecastTitle: { en: "Civilizational forecast", zh: "文 明 预 测" },
    forecastLede: {
      en: "Set the levers. Watch what kind of civilization emerges by 2100. The five worlds compose every possible future.",
      zh: "调整每一根杠杆。看看到 2100 年会涌现出怎样的文明。五世界，组合出所有可能的未来。",
    },
    forecastHeader: { en: "Civilization at 2100", zh: "2100 年 的 文 明" },
    boundaryTitle: { en: "On the seam between the Mental and the Social", zh: "心 智 与 社 会 之 间 的 接 缝" },
    boundaryBody: {
      en: "Narrative lives in both worlds — and they are not the same object. A personal narrative is bound to one skull, is episodic, and dies with its host. A collective narrative is replicated across minds, gains an immune system against any single host's rejection, and can outlive every mind that ever held it. Same word, two ontologies. Most theories of mind and society talk past each other because they treat this as one thing.",
      zh: "“叙事”生活在两个世界——但它们并不是同一种东西。个人叙事束缚于单一颅骨、片段化、随宿主消亡。集体叙事在心智之间复制、获得抵御任一宿主拒斥的免疫机制，并能比每一个曾持有它的心智都活得更久。同一个词，两种本体。心智理论与社会理论彼此错过，往往就是因为把它们当作同一种东西。",
    },
    boundaryEyebrow: { en: "Boundary · the fuzziest seam", zh: "接 缝 · 最 模 糊 之 处" },
    footerCoda: {
      en: "Reality is not one thing. It is a conversation between five.",
      zh: "真实不是一个东西——它是五者之间的对话。",
    },
    footerNote: { en: "Part of the Psyverse · by Gewenbo · 2026", zh: "Psyverse 作 品 · 戈 文 波 · 2026" },
  },
};

export function t<T extends { en: string; zh: string }>(node: T, lang: Lang): string {
  return node[lang];
}
