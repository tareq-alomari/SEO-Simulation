# Architecture Diagram

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Client Browser                        │
│  ┌───────────────────────────────────────────────────┐  │
│  │              Next.js 15 Application                │  │
│  │  ┌──────────┐  ┌──────────┐  ┌────────────────┐  │  │
│  │  │ Landing   │  │Simulation│  │    Shared       │  │  │
│  │  │ Page      │  │  Page    │  │   Components    │  │  │
│  │  └────┬─────┘  └────┬─────┘  └───────┬────────┘  │  │
│  │       │              │                │           │  │
│  │  ┌────▼──────────────▼────────────────▼────────┐  │  │
│  │  │         React Context Layer                  │  │  │
│  │  │  ┌────────────┐  ┌────────────────────┐     │  │  │
│  │  │  │   Theme     │  │    Language         │     │  │  │
│  │  │  │  Provider   │  │    Provider         │     │  │  │
│  │  │  └────────────┘  └────────────────────┘     │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  │                                                   │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │     Simulation Engine (useSimulation)        │  │  │
│  │  │  ┌─────────┐ ┌──────────┐ ┌──────────────┐ │  │  │
│  │  │  │  Stage   │ │ Rankings │ │   Stats/Timer│ │  │  │
│  │  │  │  Manager │ │  Engine  │ │   Controller │ │  │  │
│  │  │  └─────────┘ └──────────┘ └──────────────┘ │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │              Animations Layer                      │  │
│  │  ┌──────────┐  ┌──────────┐  ┌────────────────┐  │  │
│  │  │  Framer   │  │  Canvas  │  │  CSS/Keyframes  │  │  │
│  │  │  Motion   │  │   API    │  │                 │  │  │
│  │  └──────────┘  └──────────┘  └────────────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## Component Tree

```
RootLayout
├── ThemeProvider
│   └── LanguageProvider
│       └── Navigation
│           ├── ThemeToggle (Sun/Moon)
│           └── LanguageToggle (EN/AR)
│
├── Landing Page (/)
│   ├── NetworkBackground (Canvas particles)
│   └── HeroSection
│       └── StagesSection (9 stage cards)
│
└── Simulation Page (/simulation)
    └── NetworkBackground
        └── SimulationContainer
            ├── StageIndicator (steps bar)
            ├── ActiveStage (dynamic render)
            │   ├── StagePublish
            │   ├── StageInternet
            │   ├── StageCrawling
            │   ├── StageGraph
            │   ├── StageIndexing
            │   ├── StageRanking
            │   ├── StageSearchQuery
            │   ├── StageRace
            │   └── StageSERP
            ├── StatsCharts
            ├── SEOPanel
            └── Dashboard
```

## Data Flow Diagram

```
User Action → Component Event → useSimulation Hook → State Update → Re-render
                                                                    ↓
                                                          Animation Trigger
                                                                    ↓
                                                        Visual Feedback
```

## State Management

- **Theme**: Context (useState + localStorage)
- **Language**: Context (useState)
- **Simulation**: Custom hook (useState + useRef for timers)
- **Each component** receives props only, no local state beyond UI interactions
