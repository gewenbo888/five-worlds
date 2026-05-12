# Five Worlds · 五世界

> Human reality is not one world. It is a layered interaction between five — Physical, Biological, Mental, Computational, Social.

A bilingual (EN / 中文) interactive essay on how reality really works. Each world has its own basic units, governing logic, and visual identity. The site walks through all five, then shows the interactions between them, a 13.8-billion-year timeline, a heuristic problem classifier, a consciousness lab, and a civilizational forecast — all client-side, no backend.

## Links

- **Live:** [five-worlds.psyverse.fun](https://five-worlds.psyverse.fun)
- **GitHub:** [github.com/gewenbo888/five-worlds](https://github.com/gewenbo888/five-worlds)

## Stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind · Three.js (hero cosmos) · D3 (interaction force-graph) · Framer Motion · custom canvas effects per world.

## Architecture

```
src/
  app/
    layout.tsx     # Metadata, fonts, analytics tracker
    page.tsx       # Composes all sections inside <LangProvider>
    globals.css
    icon.svg
  components/
    LangContext.tsx        # EN/中文 toggle with localStorage persistence
    TopNav.tsx             # Anchor nav + lang toggle, pentagon glyph
    HeroCosmos.tsx         # Three.js star field + orbiting world-rings
    WorldSection.tsx       # One per world; each gets its own canvas effect
    Boundary.tsx           # The narrative-seam reflection (Mental ↔ Social)
    InteractionEngine.tsx  # D3 force graph of all 5 worlds, 12 flows
    CivilizationTimeline.tsx
    ProblemClassifier.tsx  # Heuristic rule-based, no LLM
    ConsciousnessLab.tsx   # 5-axis radar; archetype lookup
    Forecast.tsx           # Slider levers → 2100 scenario
    Footer.tsx
  lib/
    i18n.ts        # All copy lives here, EN + 中文 paired
    timeline.ts    # 18 timeline events with world tags
    problems.ts    # ~22 problem rules + suggestions
```

All user-facing copy is paired `{ en, zh }` and rendered through `t(node, lang)`. The toggle swaps content — it does not mix languages on one screen.

## About

Part of the [Psyverse](https://psyverse.fun) portfolio by [Gewenbo](https://psyverse.fun).
