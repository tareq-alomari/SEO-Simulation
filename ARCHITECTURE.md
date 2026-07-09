# Search Engine Simulation - Architecture

## Project Architecture

```
seo-simulation/
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── globals.css      # Global styles + design system
│   │   ├── layout.tsx       # Root layout (providers, nav)
│   │   ├── page.tsx         # Landing page
│   │   └── simulation/
│   │       └── page.tsx     # Simulation page
│   ├── components/
│   │   ├── providers/       # Context providers
│   │   │   ├── ThemeProvider.tsx    # Dark/light mode
│   │   │   └── LanguageProvider.tsx # RTL/AR support
│   │   ├── ui/              # Shared UI
│   │   │   └── Navigation.tsx
│   │   ├── landing/         # Landing page components
│   │   │   ├── HeroSection.tsx
│   │   │   ├── StagesSection.tsx
│   │   │   └── NetworkBackground.tsx
│   │   ├── simulation/      # Simulation stages
│   │   │   ├── SimulationContainer.tsx
│   │   │   ├── StagePublish.tsx
│   │   │   ├── StageInternet.tsx
│   │   │   ├── StageCrawling.tsx
│   │   │   ├── StageGraph.tsx
│   │   │   ├── StageIndexing.tsx
│   │   │   ├── StageRanking.tsx
│   │   │   ├── StageSearchQuery.tsx
│   │   │   ├── StageRace.tsx
│   │   │   └── StageSERP.tsx
│   │   ├── seo/
│   │   │   └── SEOPanel.tsx
│   │   └── dashboard/
│   │       ├── Dashboard.tsx
│   │       └── StatsCharts.tsx
│   ├── hooks/
│   │   └── useSimulation.ts # Main simulation engine
│   └── lib/
│       ├── types.ts          # TypeScript type definitions
│       ├── utils.ts          # Utility functions
│       └── simulationData.ts # Simulation constants/data
├── package.json
├── next.config.ts
├── tsconfig.json
└── tailwind.config.ts
```

## Data Flow

1. **useSimulation hook** manages all state for the simulation
2. **SimulationContainer** orchestrates stage transitions
3. Each **Stage component** receives relevant props from the hook
4. **SEOPanel** and **Dashboard** modify configuration that affects simulation outcomes
5. **StatsCharts** displays live statistics updated during simulation

## State Management

- `useSimulation` hook uses React useState + useRef for timers
- `ThemeProvider` manages dark/light mode with localStorage persistence
- `LanguageProvider` manages Arabic/English with RTL support

## Key Dependencies

- **Next.js 15** - App Router, SSR/SSG
- **React 18** - Components, hooks
- **Tailwind CSS 4** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Canvas API** - Network background, graph visualization

## Deployment

```bash
# Build
npm run build

# Start production server
npm start

# Deploy to Vercel
vercel --prod
```
