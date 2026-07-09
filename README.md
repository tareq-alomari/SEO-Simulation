<p align="center">
  <img src="public/screenshot.png" alt="SEO Simulation" width="720" />
</p>

<p align="center">
  <strong>Interactive Search Engine Simulation</strong><br />
  Watch how Google crawls, indexes, and ranks websites — in real time.
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#stages">9 Stages</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#project-structure">Structure</a> •
  <a href="#license">License</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" />
  <img src="https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwind-css" />
  <img src="https://img.shields.io/badge/Framer_Motion-11-ff69b4?style=flat-square&logo=framer" />
  <img src="https://img.shields.io/badge/AR%2FEN-Bilingual-22c55e?style=flat-square" />
</p>

---

An interactive educational web application that visualizes how search engines like Google work — from publishing a website to appearing in search results. **9 auto-advancing stages** with real-time canvas animations, bilingual Arabic/English support, and full SEO controls.

---

## Features

| | Feature | Description |
|---|---------|-------------|
| 🕸️ | **9-Stage Simulation** | Publish → Internet → Crawling → Graph → Indexing → Ranking → Search → Race → SERP |
| 🤖 | **Realistic Crawling** | robots.txt check, sitemap discovery, HTTP status codes (200/301/404/500), crawl budget metrics, live crawl log |
| 🔗 | **PageRank Visualization** | Link graph with animated "link juice" particles flowing between connected pages |
| 📊 | **Weighted Ranking** | 12 factors with real weights, live `Score = Σ(factor × weight)` formula display |
| 🔍 | **Google-Style SERP** | 10 results, Knowledge Panel, People Also Ask accordion, featured snippet, site links, star ratings |
| 🚀 | **Deployment Steps** | DNS Propagation → Web Server → SSL Certificate → CDN Distribution |
| ⌨️ | **Smart Search Bar** | Autocomplete dropdown, keyboard navigation, mic icon, suggestion chips |
| 🎛️ | **SEO Control Panel** | Toggle On-Page, Off-Page, and Technical SEO with live parameter updates |
| 📈 | **Live Statistics** | 12 metric cards — crawled, indexed, errors, warnings, SEO score, ranking score, health score, traffic, CTR, impressions |
| 🌙 | **Dark/Light Mode** | Theme toggle persisted in localStorage |
| 🌐 | **AR/EN RTL Support** | Full bilingual support with right-to-left layout |
| ✨ | **Canvas Animations** | Network background, crawl graph, internet packet visualization |
| 📱 | **Responsive** | Desktop, tablet, and mobile |

---

## Stages

```
┌─────────┐    ┌─────────┐    ┌───────────┐    ┌─────────┐
│ Publish │ →  │ Internet│ →  │ Crawling  │ →  │  Graph  │
│  12 pg  │    │ Network │    │ Googlebot │    │ PageRank│
└─────────┘    └─────────┘    └───────────┘    └─────────┘
     │              │               │                │
     ▼              ▼               ▼                ▼
┌─────────┐    ┌─────────┐    ┌───────────┐    ┌─────────┐
│ Indexing│ →  │ Ranking │ →  │  Search   │ →  │  Race   │
│  Index  │    │ Factors │    │   Query   │    │  Score  │
│  DB     │    │ Score=95│    │  Google   │    │  Battle │
└─────────┘    └─────────┘    └───────────┘    └─────────┘
     │              │               │                │
     ▼              ▼               ▼                ▼
                       ┌─────────┐
                       │   SERP  │
                       │  Google │
                       │ Results │
                       └─────────┘
```

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/tareq-alomari/SEO-Simulation.git
cd SEO-Simulation

# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:3000
```

---

## Build & Deploy

```bash
# Production build
npm run build

# Start production server
npm start

# Deploy to Vercel (one command)
npx vercel --prod
```

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 15 | React framework, App Router |
| [React](https://react.dev) | 18 | UI components |
| [TypeScript](https://typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling + dark mode |
| [Framer Motion](https://framer.com/motion) | 11 | Animations, transitions |
| [Lucide React](https://lucide.dev) | — | Icons |
| [Canvas API](https://developer.mozilla.org/docs/Web/API/Canvas_API) | — | Network + graph rendering |

---

## Project Structure

```
src/
├── app/                        # Pages & layout
│   ├── layout.tsx              # Root layout (Theme + Language providers)
│   ├── page.tsx                # Landing page (hero + stages)
│   └── simulation/
│       └── page.tsx            # Simulation page
├── components/
│   ├── landing/                # Landing page components
│   │   ├── HeroSection.tsx     # Hero with gradient text
│   │   ├── StagesSection.tsx   # 9 stage cards
│   │   └── NetworkBackground.tsx # Canvas particle network
│   ├── simulation/             # 9 simulation stage components
│   │   ├── SimulationContainer.tsx # Orchestrator + sidebar layout
│   │   ├── StagePublish.tsx    # Deployment steps (DNS → CDN)
│   │   ├── StageInternet.tsx   # Network packet animation
│   │   ├── StageCrawling.tsx   # Googlebot crawl + HTTP codes
│   │   ├── StageGraph.tsx      # Link graph + PageRank particles
│   │   ├── StageIndexing.tsx   # Index database + progress
│   │   ├── StageRanking.tsx    # Weighted factors + formula
│   │   ├── StageSearchQuery.tsx # Google-style search bar
│   │   ├── StageRace.tsx       # Animated ranking race
│   │   └── StageSERP.tsx       # Realistic Google results
│   ├── seo/
│   │   └── SEOPanel.tsx        # SEO control panel
│   ├── dashboard/
│   │   ├── Dashboard.tsx       # 12-parameter config
│   │   └── StatsCharts.tsx     # 12 metric cards
│   ├── providers/
│   │   ├── ThemeProvider.tsx    # Dark/light mode
│   │   └── LanguageProvider.tsx # Bilingual EN/AR
│   └── ui/
│       └── Navigation.tsx      # Top navigation bar
├── hooks/
│   └── useSimulation.ts        # Core simulation engine
└── lib/
    ├── types.ts                # TypeScript interfaces
    ├── simulationData.ts       # Default data, sample results
    └── utils.ts                # Utility functions
```

---

## Architecture

The application follows a **client-side single-page architecture** with React state management:

- **`useSimulation` hook** — central state machine managing all 9 stages, progress, pages, index data, ranking factors, search results, stats, and SEO config. Each stage auto-advances with realistic delays.
- **`SimulationContainer`** — orchestrates the UI layout, connecting the stage components with the SEO panel, dashboard, and stats sidebar.
- **Stage components** — each stage is an independent visual component receiving props from the hook. Canvas animations run via `requestAnimationFrame` with proper cleanup.
- **Providers** — `ThemeProvider` manages dark/light mode via Tailwind `class` strategy + localStorage. `LanguageProvider` provides translations + RTL direction.

---

## License

MIT — feel free to use, modify, and distribute.

<p align="center">
  <sub>Built by <a href="https://github.com/tareq-alomari">tareq-alomari</a></sub>
</p>
